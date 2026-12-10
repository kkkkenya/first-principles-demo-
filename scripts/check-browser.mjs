// Loads the production build in Chromium (desktop, phone, reduced motion) and fails (exit 1)
// on anything a visitor would notice. Run after `vite build`.
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { preview } from "vite"
import { chromium } from "playwright-core"
import { hero, messages } from "../src/content.js"

const exe =
  process.env.CHROMIUM_PATH ||
  path.join(os.homedir(), "AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe")
const shots = process.env.SHOTS_DIR
const MAX_SCREENS = 7 // the whole page must fit in 7 screens of scrolling
const errors = []
const fail = (m) => errors.push(m)
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: "silent" })
const url = "http://localhost:4174/"
const browser = await chromium.launch({ executablePath: fs.existsSync(exe) ? exe : undefined })

async function open(name, opts) {
  const ctx = await browser.newContext(opts)
  const page = await ctx.newPage()
  const requests = []
  page.on("request", (r) => requests.push(r.url()))
  page.on("pageerror", (e) => fail(`${name}: page error ${e.message}`))
  page.on("console", (m) => m.type() === "error" && !/fonts\.g|ERR_CONNECTION/.test(m.text()) && fail(`${name}: console error ${m.text()}`))
  await page.goto(url, { waitUntil: "networkidle" })
  return { ctx, page, requests }
}

/** Page length in screens; FAQ answers stay closed, as a visitor first sees them. */
async function screens(page) {
  return page.evaluate(() => document.documentElement.scrollHeight / innerHeight)
}

// ---------- Desktop ----------
{
  const { ctx, page, requests } = await open("desktop", { viewport: { width: 1280, height: 800 } })
  await wait(2500)
  const h1 = (await page.locator("h1").textContent()).replace(/\s+/g, " ").trim()
  if (h1 !== `${hero.headlineStart} ${hero.headlineEnd}`) fail(`desktop: h1 is "${h1}"`)
  const bg = await page.evaluate(() =>
    [document.body, document.documentElement].map((e) => getComputedStyle(e).backgroundColor).find((c) => c !== "rgba(0, 0, 0, 0)")
  )
  if (bg !== "rgb(255, 255, 255)") fail(`desktop: page is not white (${bg})`)
  const n = await screens(page)
  if (n > MAX_SCREENS) fail(`desktop: page is ${n.toFixed(1)} screens long (max ${MAX_SCREENS})`)
  // Bare minimum: no worked examples, figures or equations.
  const extras = await page.$$eval(".katex, figure, .note", (e) => e.length)
  if (extras) fail(`desktop: ${extras} example/figure elements still on the page`)
  for (const lib of ["Magnet", "lenis"]) if (!requests.some((r) => r.includes(lib))) fail(`desktop: ${lib} never loaded`)
  const finalColor = await page.$eval("#final-h", (e) => getComputedStyle(e).color)
  if (finalColor !== "rgb(27, 27, 27)") fail(`desktop: final heading colour ${finalColor} (should be ink)`)
  for (const id of ["how", "programmes", "about", "questions"])
    if (!(await page.$(`#${id}`))) fail(`desktop: nav target #${id} missing`)
  const progs = await page.$$eval("#programmes > ul > li", (r) => r.length)
  if (progs !== 3) fail(`desktop: ${progs} programmes shown (expected 3)`)

  const hrefs = await page.$$eval('a[href^="https://wa.me/"]', (as) => as.map((a) => a.href))
  const known = new Set(Object.values(messages))
  for (const h of hrefs) {
    const text = decodeURIComponent(new URL(h).searchParams.get("text") || "")
    if (!known.has(text)) fail(`desktop: WhatsApp link with unknown message: ${text.slice(0, 40)}`)
    if (!h.startsWith("https://wa.me/254745947704")) fail(`desktop: WhatsApp link to wrong number: ${h}`)
  }
  if (hrefs.length < 8) fail(`desktop: only ${hrefs.length} WhatsApp links`)

  // The safeguarding answer opens and shows every point.
  await page.getByText("How do sessions run?").click()
  const safe = await page.$$eval("details[open] li", (l) => l.length)
  if (safe < 7) fail(`desktop: safeguarding answer shows ${safe} points`)

  await page.getByRole("button", { name: "Privacy" }).click()
  if (!(await page.locator("dialog[open]").isVisible())) fail("desktop: privacy dialog did not open")
  await page.getByRole("button", { name: "Close" }).click()
  if (await page.locator("dialog[open]").count()) fail("desktop: privacy dialog did not close")

  if (shots) {
    await page.evaluate(() => document.querySelectorAll("details[open]").forEach((d) => (d.open = false)))
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: path.join(shots, "desktop-full.png"), fullPage: true })
  }
  await ctx.close()
}

// ---------- Phone ----------
{
  const { ctx, page, requests } = await open("phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await wait(2000)
  const ph1 = (await page.locator("h1").textContent()).replace(/\s+/g, " ").trim()
  if (ph1 !== `${hero.headlineStart} ${hero.headlineEnd}`) fail(`phone: h1 is "${ph1}"`)
  const n = await screens(page)
  if (n > MAX_SCREENS) fail(`phone: page is ${n.toFixed(1)} screens long (max ${MAX_SCREENS})`)
  // .page clips horizontal overflow, so scrollWidth can't see it: measure every element.
  const clipped = await page.$$eval(".page *", (els) =>
    els
      .filter((e) => !(e instanceof SVGElement) && e.getClientRects().length && getComputedStyle(e).position !== "fixed")
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
      .map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]}`)
  )
  if (clipped.length) fail(`phone: cut off at the right edge: ${[...new Set(clipped)].slice(0, 6).join(", ")}`)
  for (const lib of ["lenis", "gsap", "Magnet"])
    if (requests.some((r) => r.includes(lib))) fail(`phone: downloaded ${lib}, which is desktop-only`)
  await page.evaluate(() => scrollTo(0, 1400))
  await wait(600)
  const bar = await page.$eval("div.fixed a", (a) => {
    const r = a.getBoundingClientRect()
    return Number(getComputedStyle(a.parentElement).opacity) > 0.9 && r.bottom <= innerHeight
  })
  if (!bar) fail("phone: WhatsApp bar not showing after scrolling")
  const tooSmall = await page.$$eval("a, button, summary", (els) =>
    els
      .filter((e) => e.offsetParent && !e.closest("p"))
      .filter((e) => e.getBoundingClientRect().height < 24)
      .map((e) => e.textContent.trim().slice(0, 30))
  )
  if (tooSmall.length) fail(`phone: tap targets under 24px: ${tooSmall.join(" | ")}`)
  if (shots) {
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: path.join(shots, "phone-full.png"), fullPage: true })
  }
  await ctx.close()
}

// ---------- Reduced motion: nothing animates, nothing heavy loads ----------
{
  const { ctx, page, requests } = await open("reduced", { viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" })
  await wait(500)
  if (requests.some((r) => /lenis|Magnet/.test(r))) fail("reduced motion: smooth scroll or magnet loaded")
  const moving = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)
  if (moving) fail(`reduced motion: ${moving} animations still running`)
  await ctx.close()
}

await browser.close()
await server.close()
if (errors.length) {
  console.error("BROWSER CHECK FAILED\n- " + errors.join("\n- "))
  process.exit(1)
}
console.log(`browser check: ok (desktop, phone, reduced motion; page within ${MAX_SCREENS} screens)`)
