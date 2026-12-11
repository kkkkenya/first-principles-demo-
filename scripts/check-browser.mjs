// Loads the production build in Chromium (desktop, phone, reduced motion) and fails (exit 1)
// on anything a visitor would notice. Run after `vite build`.
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { preview } from "vite"
import { chromium } from "playwright-core"
import { hero, messages, subjectPages, subjects, diagnostic } from "../src/content.js"

// Any installed Playwright Chromium will do: newest full browser first, then the headless shell.
function findChromium() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH
  const root = path.join(os.homedir(), "AppData/Local/ms-playwright")
  if (!fs.existsSync(root)) return undefined
  const dirs = fs.readdirSync(root).sort().reverse()
  const tries = [
    ...dirs.filter((d) => /^chromium-\d+$/.test(d)).map((d) => path.join(root, d, "chrome-win64/chrome.exe")),
    ...dirs.filter((d) => /^chromium_headless_shell-\d+$/.test(d)).map((d) => path.join(root, d, "chrome-headless-shell-win64/chrome-headless-shell.exe")),
  ]
  return tries.find((p) => fs.existsSync(p))
}
const exe = findChromium()
const shots = process.env.SHOTS_DIR
const MAX_SCREENS = 7 // the whole page must fit in 7 screens of scrolling
const errors = []
const fail = (m) => errors.push(m)
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: "silent" })
const url = "http://localhost:4174/"
// A full chrome.exe can fail to spawn on this machine; fall back to the headless shell.
let browser
try { browser = await chromium.launch({ executablePath: exe }) }
catch {
  const root = path.join(os.homedir(), "AppData/Local/ms-playwright")
  const shell = fs.readdirSync(root).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse()
    .map((d) => path.join(root, d, "chrome-headless-shell-win64/chrome-headless-shell.exe")).find((p) => fs.existsSync(p))
  browser = await chromium.launch({ executablePath: shell })
}

async function open(name, opts, at = url) {
  const ctx = await browser.newContext(opts)
  const page = await ctx.newPage()
  const requests = []
  page.on("request", (r) => requests.push(r.url()))
  page.on("pageerror", (e) => fail(`${name}: page error ${e.message}`))
  page.on("console", (m) => m.type() === "error" && !/fonts\.g|ERR_CONNECTION/.test(m.text()) && fail(`${name}: console error ${m.text()}`))
  await page.goto(at, { waitUntil: "networkidle" })
  return { ctx, page, requests }
}

/** Card text lines (the glyphs, not padded boxes) that a perched instrument sits on. */
function artOverlaps(page) {
  return page.$$eval(".card", (cards) => cards.flatMap((c) => {
    const art = c.querySelector(".card-art, .stuck-art")
    if (!art) return []
    const a = art.getBoundingClientRect()
    return [...c.querySelectorAll(".who, h3, p")].filter((t) => {
      const range = document.createRange()
      range.selectNodeContents(t)
      return [...range.getClientRects()].some((r) => r.left < a.right - 4 && r.right > a.left + 4 && r.top < a.bottom - 4 && r.bottom > a.top + 4)
    }).map((t) => t.textContent.trim().slice(0, 24))
  }))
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
  if (bg !== "rgb(199, 182, 230)") fail(`desktop: page background is ${bg} (should be the Maths lilac)`)
  const n = await screens(page)
  if (n > MAX_SCREENS) fail(`desktop: page is ${n.toFixed(1)} screens long (max ${MAX_SCREENS})`)
  // Bare minimum: no worked examples, figures or equations.
  const extras = await page.$$eval(".katex, figure, .note", (e) => e.length)
  if (extras) fail(`desktop: ${extras} example/figure elements still on the page`)
  for (const lib of ["Magnet", "lenis"]) if (!requests.some((r) => r.includes(lib))) fail(`desktop: ${lib} never loaded`)
  const finalColor = await page.$eval("#final-h", (e) => getComputedStyle(e).color)
  if (finalColor !== "rgb(255, 255, 255)") fail(`desktop: final heading colour ${finalColor} (should be white)`)
  // Every section heading must have actually revealed (GSAP sets opacity 0 until it scrolls in).
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 500) {
    await page.mouse.wheel(0, 500)
    await wait(120)
  }
  await wait(1200)
  const hidden = await page.$$eval(".rv", (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 0.95).length)
  if (hidden) fail(`desktop: ${hidden} elements never revealed after scrolling`)
  // The subject slider moves on: Next shows Physics, and the tab follows.
  await page.evaluate(() => scrollTo(0, 0))
  await wait(400)
  // The first click pauses autoplay (and may land mid-transition); the second is measured.
  await page.getByRole("button", { name: "Next subject" }).click()
  await wait(1400)
  const before = await page.$eval('.hero [role="tab"][aria-selected="true"]', (t) => t.textContent)
  await page.getByRole("button", { name: "Next subject" }).click()
  await wait(1400)
  const after = await page.$eval('.hero [role="tab"][aria-selected="true"]', (t) => t.textContent)
  const order = subjects.map((x) => x.name)
  if (after !== order[(order.indexOf(before) + 1) % order.length]) fail(`desktop: Next went from ${before} to ${after}`)
  const shown = await page.$$eval(".slide.cur", (s) => s.map((x) => x.getAttribute("aria-label")))
  if (shown.length !== 1 || shown[0] !== after) fail(`desktop: visible slide ${shown} does not match tab ${after}`)
  for (const id of ["how", "programmes", "about", "questions"])
    if (!(await page.$(`#${id}`))) fail(`desktop: nav target #${id} missing`)
  const progs = await page.$$eval("#programmes .cards > li", (r) => r.length)
  // Narrow laptops and tablets squeeze the three cards most, so check those widths too.
  {
    const shown = () => page.$$eval(".tutor-card", (cs) => cs.filter((c) => getComputedStyle(c).visibility === "visible").map((c) => c.querySelector("h3").textContent))
    const first = await shown()
    if (first.length !== 1) fail(`desktop: ${first.length} tutor cards visible at once (should be 1)`)
    const showing = () => page.$$eval(".tutor-card", (cs) => cs.findIndex((c) => c.classList.contains("on")))
    const nT = await page.$$eval(".tutor-card", (cs) => cs.length)
    await page.locator("#about").scrollIntoViewIfNeeded()
    await page.mouse.move(5, 5) // pointer off the carousel, so it plays
    const t0 = await showing()
    await wait(5200)
    const t1 = await showing()
    if (nT > 1 && t1 !== (t0 + 1) % nT) fail(`desktop: tutors did not move on by themselves (${t0} -> ${t1})`)
    await page.locator(".tutor-pick button").nth(1).click()
    await wait(900)
    if ((await showing()) !== 1) fail(`desktop: clicking the second tutor showed card ${await showing()}`)
    // Next from the last tutor loops back to the first.
    await page.locator(".tutor-pick button").nth(nT - 1).click()
    await page.getByRole("button", { name: "Next tutor" }).click()
    if ((await showing()) !== 0) fail("desktop: tutors don't loop from the last back to the first")
    if (!(await page.$(".goal"))) fail("desktop: the four steps have no end goal")
  }
  for (const w of [860, 960, 1060, 1280]) {
    await page.setViewportSize({ width: w, height: 800 })
    await wait(150)
    const overlaps = await artOverlaps(page)
    if (overlaps.length) fail(`desktop @${w}: card art overlaps text: ${overlaps.join(" | ")}`)
  }
  await page.setViewportSize({ width: 1280, height: 800 })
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
      // The hero stage clips its own oversized artwork on purpose.
      .filter((e) => !(e instanceof SVGElement) && !e.closest(".stage") && e.getClientRects().length && getComputedStyle(e).position !== "fixed")
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
      .map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]}`)
  )
  if (clipped.length) fail(`phone: cut off at the right edge: ${[...new Set(clipped)].slice(0, 6).join(", ")}`)
  // Phone motion: after scrolling through, every heading word and sticker has landed.
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 400) { await page.evaluate((v) => scrollTo(0, v), y); await wait(150) }
  await wait(1800)
  const unlanded = await page.evaluate(() => {
    if (!document.documentElement.classList.contains("rv-on")) return ["phone motion never started"]
    const bad = []
    for (const w of document.querySelectorAll(".split .wd > span")) if (!["none", "0px"].includes(getComputedStyle(w).translate)) bad.push("word")
    for (const p of document.querySelectorAll(".pop")) if (!["1", "none"].includes(getComputedStyle(p).scale)) bad.push("sticker")
    return bad
  })
  if (unlanded.length) fail(`phone: ${unlanded.length} animated pieces never landed (${[...new Set(unlanded)].join(", ")})`)
  for (const lib of ["lenis", "gsap", "Magnet"])
    if (requests.some((r) => r.includes(lib))) fail(`phone: downloaded ${lib}, which is desktop-only`)
  await page.evaluate(() => scrollTo(0, 1400))
  await wait(600)
  const bar = await page.$eval(".mbar a", (a) => {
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
  const pOver = await artOverlaps(page)
  if (pOver.length) fail(`phone: card art overlaps text: ${pOver.join(" | ")}`)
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

// ---------- Subject pages ----------
const known = new Set(Object.values(messages))
for (const [name, sp] of Object.entries(subjectPages)) {
  const at = `${url}${sp.slug}/`
  for (const [tag, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
    const label = `${sp.slug} ${tag}`
    const { ctx, page, requests } = await open(label, opts, at)
    await wait(1500)
    const h1 = (await page.locator("h1").textContent()).trim()
    if (h1 !== sp.title) fail(`${label}: h1 is "${h1}"`)
    const n = await screens(page)
    if (n > MAX_SCREENS) fail(`${label}: page is ${n.toFixed(1)} screens long (max ${MAX_SCREENS})`)
    const h2 = await page.$eval("#topics-h", (h) => h.innerText.replace(/\s+/g, " ").trim())
    if (h2 !== `${name}, topic by topic.`) fail(`${label}: heading reads "${h2}" (word spaces lost?)`)
    const sOver = await artOverlaps(page)
    if (sOver.length) fail(`${label}: card art overlaps text: ${sOver.join(" | ")}`)
    const chips = await page.$$eval(".chip", (c) => c.length)
    const want = Object.values(sp.topics).flat().length
    if (chips !== want) fail(`${label}: ${chips} topics shown, expected ${want}`)
    for (const h of await page.$$eval('a[href^="https://wa.me/"]', (as) => as.map((a) => a.href))) {
      const text = decodeURIComponent(new URL(h).searchParams.get("text") || "")
      if (!known.has(text)) fail(`${label}: WhatsApp link with unknown message: ${text.slice(0, 40)}`)
    }
    if (!(await page.$(`a[href^="https://wa.me/"][href*="${encodeURIComponent(name)}"]`))) fail(`${label}: no ${name}-specific booking link`)
    if (tag === "phone") {
      for (const lib of ["lenis", "gsap", "Magnet"]) if (requests.some((r) => r.includes(lib))) fail(`${label}: downloaded ${lib}`)
      const clipped = await page.$$eval(".page *", (els) =>
        els.filter((e) => !(e instanceof SVGElement) && !e.closest(".stage, .ribbon") && e.getClientRects().length && getComputedStyle(e).position !== "fixed")
          .filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]}`))
      if (clipped.length) fail(`${label}: cut off at the right edge: ${[...new Set(clipped)].slice(0, 6).join(", ")}`)
    } else {
      for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 500) { await page.mouse.wheel(0, 500); await wait(120) }
      await wait(1500)
      const hidden = await page.$$eval(".rv, .chip, .pop", (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 0.95 || getComputedStyle(e).transform === "matrix(0, 0, 0, 0, 0, 0)").length)
      if (hidden) fail(`${label}: ${hidden} elements never revealed after scrolling`)
    }
    if (tag === "desktop") {
      // Bubbles in a flask or tube must only ever rise (their scale once pulled them down).
      const sinking = await page.$$eval(".bub", (bs) => bs.filter((b) => {
        const an = b.getAnimations()[0]
        if (!an) return false
        const { duration: d, delay } = an.effect.getTiming() // delays are negative offsets
        an.pause(); an.currentTime = d * 0.2 + delay
        const y1 = b.getBoundingClientRect().top
        an.currentTime = d * 0.95 + delay
        const y2 = b.getBoundingClientRect().top
        an.play()
        return y2 >= y1
      }).length)
      if (sinking) fail(`${label}: ${sinking} bubbles move down instead of up`)
    }
    if (shots) await page.screenshot({ path: path.join(shots, `${sp.slug}-${tag}.png`), fullPage: true })
    await ctx.close()
  }
}
// ---------- /book/: how the diagnostic works ----------
for (const [tag, opts] of [["desktop", { viewport: { width: 1280, height: 800 } }], ["phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
  const label = `book ${tag}`
  const { ctx, page, requests } = await open(label, opts, `${url}book/`)
  await wait(1500)
  const h1 = (await page.locator("h1").innerText()).replace(/\s+/g, " ").trim()
  if (h1 !== diagnostic.pageTitle) fail(`${label}: h1 is "${h1}"`)
  const n = await screens(page)
  if (n > MAX_SCREENS) fail(`${label}: page is ${n.toFixed(1)} screens long (max ${MAX_SCREENS})`)
  if ((await page.$$eval(".book-steps > li", (l) => l.length)) !== diagnostic.steps.length) fail(`${label}: booking steps missing`)
  const bubble = await page.$eval(".bubble", (b) => b.textContent)
  if (bubble !== messages.diagnostic) fail(`${label}: chat preview doesn't match the message the button sends`)
  for (const h of await page.$$eval('a[href^="https://wa.me/"]', (as) => as.map((a) => a.href))) {
    const text = decodeURIComponent(new URL(h).searchParams.get("text") || "")
    if (!known.has(text)) fail(`${label}: WhatsApp link with unknown message: ${text.slice(0, 40)}`)
  }
  if ((await page.$$eval(".subject-tiles a", (a) => a.length)) !== subjects.length) fail(`${label}: subject tiles missing`)
  if (tag === "phone") {
    for (const lib of ["lenis", "gsap", "Magnet"]) if (requests.some((r) => r.includes(lib))) fail(`${label}: downloaded ${lib}`)
    const clipped = await page.$$eval(".page *", (els) =>
      els.filter((e) => !(e instanceof SVGElement) && e.getClientRects().length && getComputedStyle(e).position !== "fixed")
        .filter((e) => e.getBoundingClientRect().right > innerWidth + 1).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]}`))
    if (clipped.length) fail(`${label}: cut off at the right edge: ${[...new Set(clipped)].slice(0, 6).join(", ")}`)
  } else {
    for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 500) { await page.mouse.wheel(0, 500); await wait(120) }
    await wait(1500)
    const hidden = await page.$$eval(".rv, .pop", (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 0.95 || getComputedStyle(e).transform === "matrix(0, 0, 0, 0, 0, 0)").length)
    if (hidden) fail(`${label}: ${hidden} elements never revealed after scrolling`)
  }
  if (shots) await page.screenshot({ path: path.join(shots, `book-${tag}.png`), fullPage: true })
  await ctx.close()
}
// The home booking section links to /book/.
{
  const { ctx, page } = await open("more", { viewport: { width: 1280, height: 800 } })
  await page.locator(".more").scrollIntoViewIfNeeded()
  await page.locator(".more").click()
  await page.waitForURL(/\/book\/$/, { timeout: 5000 }).catch(() => fail(`more: did not reach /book/ (at ${page.url()})`))
  await ctx.close()
}
// Explore link on the home page leads to the subject page.
{
  const { ctx, page } = await open("explore", { viewport: { width: 1280, height: 800 } })
  await page.locator(".explore").click()
  await page.waitForURL(/\/maths\/$/, { timeout: 5000 }).catch(() => fail(`explore: did not reach /maths/ (at ${page.url()})`))
  await ctx.close()
}

await browser.close()
await server.close()
if (errors.length) {
  console.error("BROWSER CHECK FAILED\n- " + errors.join("\n- "))
  process.exit(1)
}
console.log(`browser check: ok (desktop, phone, reduced motion; page within ${MAX_SCREENS} screens)`)
