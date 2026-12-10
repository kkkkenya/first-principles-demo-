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
  page.on("console", (m) => m.type() === "error" && !/fonts\.g/.test(m.text()) && fail(`${name}: console error ${m.text()}`))
  await page.goto(url, { waitUntil: "networkidle" })
  return { ctx, page, requests }
}

// ---------- Desktop ----------
{
  const { ctx, page, requests } = await open("desktop", { viewport: { width: 1280, height: 800 } })
  await wait(6000)
  const h1 = (await page.locator("h1").textContent()).replace(/\s+/g, " ").trim()
  if (h1 !== `${hero.headlineStart} ${hero.headlineEnd}`) fail(`desktop: h1 is "${h1}"`)
  const bg = await page.evaluate(() => [document.body, document.documentElement].map((e) => getComputedStyle(e).backgroundColor).find((c) => c !== "rgba(0, 0, 0, 0)"))
  if (bg !== "rgb(255, 255, 255)") fail(`desktop: page is not white paper (${bg})`)
  for (const fx of ["Magnet"]) if (!requests.some((r) => r.includes(fx))) fail(`desktop: ${fx} effect never loaded`)
  const math = await page.$$eval(".katex", (k) => ({ n: k.length, mathml: k.filter((e) => e.querySelector("math")).length }))
  if (math.n < 2) fail(`desktop: only ${math.n} typeset equations`)
  if (math.mathml < math.n) fail("desktop: some equations have no MathML for screen readers")
  const brokenMath = await page.$$eval(".katex-error", (e) => e.length)
  if (brokenMath) fail(`desktop: ${brokenMath} equations failed to typeset`)
  const notes = await page.$$eval(".write", (els) =>
    els.filter((e) => /100%/.test(getComputedStyle(e).clipPath) || e.getBoundingClientRect().width === 0).length
  )
  if (notes) fail(`desktop: ${notes} margin notes still hidden after 6 s`)
  const noteColor = await page.$eval(".note", (e) => getComputedStyle(e).color)
  if (noteColor !== "rgb(179, 38, 30)") fail(`desktop: margin notes are ${noteColor} (should be red pen)`)
  const marks = await page.$$eval("mark.hl", (m) => m.length)
  if (marks < 4) fail(`desktop: only ${marks} highlighter marks`)
  const finalColor = await page.$eval("#final-h", (e) => getComputedStyle(e).color)
  if (finalColor !== "rgb(27, 27, 27)") fail(`desktop: final heading colour ${finalColor} (should be ink)`)
  for (const id of ["method", "programmes", "about", "exercises"])
    if (!(await page.$(`#${id}`))) fail(`desktop: nav target #${id} missing`)
  // Three textbook figures (Maths, Physics, Chemistry) must be visible, each with its caption.
  const figs = await page.$$eval("figure svg[role=img]", (els) =>
    els.filter((e) => e.getBoundingClientRect().width > 150).map((e) => e.closest("figure").querySelector("figcaption b")?.textContent)
  )
  for (const f of ["Figure 1.1", "Figure 3.1", "Figure 4.1", "Figure 5.1"]) if (!figs.includes(f)) fail(`desktop: ${f} not visible`)
  if (shots) {
    let n = 0
    for (const el of await page.$$("figure:has(svg[role=img])"))
      if ((await el.boundingBox())?.width > 150) await el.screenshot({ path: path.join(shots, `figure-${++n}.png`) })
  }
  const rows = await page.$$eval("table.tbl tbody tr", (r) => r.length)
  if (rows !== 3) fail(`desktop: programme table has ${rows} rows`)

  const hrefs = await page.$$eval('a[href^="https://wa.me/"]', (as) => as.map((a) => a.href))
  const known = new Set(Object.values(messages))
  for (const h of hrefs) {
    const text = decodeURIComponent(new URL(h).searchParams.get("text") || "")
    if (!known.has(text)) fail(`desktop: WhatsApp link with unknown message: ${text.slice(0, 40)}`)
    if (!h.startsWith("https://wa.me/254745947704")) fail(`desktop: WhatsApp link to wrong number: ${h}`)
  }
  if (hrefs.length < 8) fail(`desktop: only ${hrefs.length} WhatsApp links`)

  if (!requests.some((r) => /ScrollTrigger/.test(r))) fail("desktop: ScrollTrigger never loaded")
  // Pinned ladder: scroll into it and part-way through; later rungs must have appeared.
  const top = await page.$eval("#ladder-h", (e) => e.closest("section").getBoundingClientRect().top + scrollY)
  await page.mouse.move(640, 400)
  for (let y = 0; y < top + 1500; y += 400) {
    await page.mouse.wheel(0, 400)
    await wait(60)
  }
  await wait(1500)
  const lastRung = await page.$eval(".rung:last-child", (e) => Number(getComputedStyle(e).opacity))
  if (lastRung < 0.9) fail(`desktop: last ladder rung opacity ${lastRung} after scrolling through`)
  if (shots) await page.screenshot({ path: path.join(shots, "desktop-ladder.png") })

  await page.getByRole("button", { name: "Privacy" }).click()
  if (!(await page.locator("dialog[open]").isVisible())) fail("desktop: privacy dialog did not open")
  await page.getByRole("button", { name: "Close" }).click()
  if (await page.locator("dialog[open]").count()) fail("desktop: privacy dialog did not close")

  if (shots) {
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: path.join(shots, "desktop-full.png"), fullPage: true })
  }
  await ctx.close()
}

// ---------- Phone ----------
{
  const { ctx, page, requests } = await open("phone", {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  await wait(5500)
  const ph1 = (await page.locator("h1").textContent()).replace(/\s+/g, " ").trim()
  if (ph1 !== `${hero.headlineStart} ${hero.headlineEnd}`) fail(`phone: h1 is "${ph1}"`)
  // .page clips horizontal overflow, so scrollWidth can't see it: measure every element.
  const clipped = await page.$$eval(".page *", (els) =>
    els
      .filter((e) => !(e instanceof SVGElement) && e.getClientRects().length && getComputedStyle(e).position !== "fixed")
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
      // Content inside a container that clips on purpose (e.g. a wide equation) is fine,
      // as long as that container itself fits the screen.
      .filter((e) => {
        for (let a = e.parentElement; a && !a.classList.contains("page"); a = a.parentElement)
          if (/hidden|clip/.test(getComputedStyle(a).overflowX)) return a.getBoundingClientRect().right > innerWidth + 1
        return true
      })
      .map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]}`)
  )
  const phoneFigs = await page.$$eval("figure svg[role=img]", (els) => els.filter((e) => e.getBoundingClientRect().width > 150).length)
  if (phoneFigs !== 4) fail(`phone: ${phoneFigs} figures visible (expected 4)`)
  if (clipped.length) fail(`phone: cut off at the right edge: ${[...new Set(clipped)].slice(0, 6).join(", ")}`)
  for (const lib of ["ScrollTrigger", "lenis", "gsap-", "Magnet"])
    if (requests.some((r) => r.includes(lib))) fail(`phone: downloaded ${lib}, which is desktop-only`)
  const rungs = await page.$$eval(".rung", (els) => els.map((e) => Number(getComputedStyle(e).opacity)))
  if (rungs.some((o) => o < 1)) fail("phone: ladder rungs hidden on phone")
  const bedrock = await page.$eval(".bedrock", (e) => Number(getComputedStyle(e).opacity))
  if (bedrock < 1) fail("phone: ladder bedrock hidden on phone")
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

// ---------- Short laptop screen: the ladder must not reveal below the fold ----------
{
  const { ctx, page, requests } = await open("short", { viewport: { width: 1280, height: 650 } })
  await wait(1500)
  if (requests.some((r) => r.includes("ScrollTrigger"))) fail("short screen: pinned ladder enabled on a 650px-tall screen")
  const opac = await page.$$eval(".rung, .bedrock", (els) => els.map((e) => Number(getComputedStyle(e).opacity)))
  if (opac.some((o) => o < 1)) fail("short screen: ladder not fully shown")
  await ctx.close()
}

// ---------- Reduced motion ----------
{
  const { ctx, page } = await open("reduced", { viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" })
  await wait(300)
  const hiddenNotes = await page.$$eval(".write", (els) => els.filter((e) => /100%/.test(getComputedStyle(e).clipPath)).length)
  if (hiddenNotes) fail(`reduced motion: ${hiddenNotes} margin notes not shown immediately`)
  const lastRung = await page.$eval(".rung:last-child", (e) => Number(getComputedStyle(e).opacity))
  if (lastRung < 1) fail("reduced motion: ladder hidden")
  await ctx.close()
}

await browser.close()
await server.close()
if (errors.length) {
  console.error("BROWSER CHECK FAILED\n- " + errors.join("\n- "))
  process.exit(1)
}
console.log("browser check: ok (desktop, phone, short screen, reduced motion)")
