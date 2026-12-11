// Fails (exit 1) if the copy breaks a rule we agreed on.
import fs from "node:fs"
import * as c from "../src/content.js"

const errors = []
const fail = (m) => errors.push(m)
const all = JSON.stringify(c) + fs.readFileSync("index.html", "utf8")

// 1. Claims we can't source are gone for good.
for (const banned of ["64%", "99.3", "$99", "no resit", "No resit", "B and above", "Form 2", "Einstein", "Musk", "Bezos", "Kahawa", "Ruiru"])
  if (all.includes(banned)) fail(`banned claim/term present: ${banned}`)

// 2. The excuse line is only ever Gregory's own story, never aimed at the reader.
if (/rather have the excuse than the answer/i.test(all)) fail("reader-facing 'excuse' line is back")

// 3. Every WhatsApp message exists, is used, and every programme points at one.
for (const [k, v] of Object.entries(c.messages)) if (!v || v.length < 20) fail(`message ${k} empty`)
for (const p of c.programmes.items) if (!c.messages[p.message]) fail(`programme ${p.id} has no message`)
if (!c.wa("x").startsWith("https://wa.me/254745947704?text=")) fail("WhatsApp link format wrong")

// 4. Every price states its length or scope, and in-person is not cheaper per hour than online.
for (const p of c.programmes.items)
  for (const pr of p.prices) if (!/\d|programme|plan|booked/i.test(pr.label)) fail(`price without length: ${p.id} ${pr.label}`)
const kes = (s) => Number(s.replace(/[^\d]/g, ""))
const kcse = c.programmes.items.find((p) => p.id === "kcse")
const online = kes(kcse.prices.find((p) => /Online, 60/.test(p.label)).price)
const inPerson = kes(kcse.prices.find((p) => /In person, 2 hours/.test(p.label)).price)
if (inPerson / 2 < online) fail(`in-person per hour (${inPerson / 2}) is below online (${online})`)

// 5. JSON-LD price range covers every price on the page.
const ld = JSON.parse(fs.readFileSync("index.html", "utf8").match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
const [lo, hi] = ld.priceRange.replace(/KES\s*/g, "").split("–").map(kes)
for (const p of c.programmes.items) for (const pr of p.prices) {
  const v = kes(pr.price)
  if (v < lo || v > hi) fail(`price ${v} outside JSON-LD range ${ld.priceRange}`)
}

// 6. The hero's first ending is the one everyone without motion sees; it must read as a sentence.
// A mangled non-breaking-space escape shows up on the page as "00a0". It must never ship.
if (/00a0/i.test(JSON.stringify(Object.entries(c).filter(([k]) => k !== "tex"))))
  fail("copy contains a broken escape (00a0)")
if (!c.hero.headlineEnd || !/\.$/.test(c.hero.headlineEnd)) fail("hero.headlineEnd missing or not a full stop")
for (const v of JSON.stringify(c).match(/==[^=]*==/g) || []) if (v.length < 6) fail(`empty highlight ${v}`)

// 7. Safeguarding block covers the points the review asked for.
for (const must of ["under 18", "shared room", "Good Conduct", "24 hours", "M-Pesa"])
  if (!c.safety.items.some((s) => s.includes(must))) fail(`safety block missing: ${must}`)

// 8. Tutors: any number, each with the fields the card shows; photos must exist.
if (!c.about.team.length) fail("no tutors listed")
for (const [i, t] of c.about.team.entries()) {
  for (const k of ["name", "subjects", "bio", "detail"]) if (!t[k]) fail(`tutor ${i + 1} has no ${k}`)
  if (t.photo && !fs.existsSync(`public/tutors/${t.photo}`)) fail(`tutor ${t.name}: photo public/tutors/${t.photo} not found`)
}
if (/\b(Two|Three|Four|Five) tutors\b/.test(c.about.heading)) fail("tutor heading counts tutors; it must not, so tutors can be added freely")

if (errors.length) { console.error("CONTENT CHECK FAILED\n- " + errors.join("\n- ")); process.exit(1) }
// Placeholders are allowed for now, but say so every run so they don't ship unnoticed.
const placeholders = c.about.team.filter((t) => t.placeholder).length
if (placeholders) console.warn(`content check: WARNING ${placeholders} team member(s) are still placeholders`)
console.log("content check: ok (10 rules)")
