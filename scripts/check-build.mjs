// Fails (exit 1) if the production build is missing pieces or too heavy for budget phones.
import fs from "node:fs"
import path from "node:path"
import zlib from "node:zlib"

const errors = []
const dist = "dist"
const files = fs.readdirSync(path.join(dist, "assets"))
const js = files.filter((f) => f.endsWith(".js"))
const gz = js.reduce((n, f) => n + zlib.gzipSync(fs.readFileSync(path.join(dist, "assets", f))).length, 0)
// What a phone downloads: the entry chunk plus anything it imports up front.
const html0 = fs.readFileSync(path.join(dist, "index.html"), "utf8")
const initial = [...html0.matchAll(/(?:src|href)="\.\/assets\/([^"]+\.js)"/g)].map((m) => m[1])
const initialGz = initial.reduce((n, f) => n + zlib.gzipSync(fs.readFileSync(path.join(dist, "assets", f))).length, 0)
const BUDGET = 100 * 1024
if (initialGz > BUDGET) errors.push(`initial JS is ${(initialGz / 1024).toFixed(1)} KB gzipped, budget ${BUDGET / 1024} KB`)
for (const f of ["index.html", "sw.js", "favicon.svg"])
  if (!fs.existsSync(path.join(dist, f))) errors.push(`missing in build: ${f}`)
const html = fs.readFileSync(path.join(dist, "index.html"), "utf8")
if (html.includes("/src/")) errors.push("index.html still points at /src")
if (!html.includes("./assets/")) errors.push("assets not referenced with relative paths")
const bundle = js.map((f) => fs.readFileSync(path.join(dist, "assets", f), "utf8")).join("")
if (bundle.includes("gregory.png")) errors.push("bundle references the 1.8 MB gregory.png")
// The founder's photo was taken off the site on request: it must not come back by accident.
if (/gregory\.(webp|png|jpe?g)/.test(bundle + fs.readFileSync(path.join(dist, "index.html"), "utf8")))
  errors.push("the site references Gregory's photo, which was removed on request")
if (fs.readdirSync(dist).some((f) => /^gregory\./.test(f))) errors.push("dist contains Gregory's photo")
if (/markers:\s*!0|markers:\s*true/.test(bundle)) errors.push("ScrollTrigger markers left on")

for (const slug of ["maths", "physics", "chemistry", "biology", "book"]) {
  const f = path.join(dist, slug, "index.html")
  if (!fs.existsSync(f)) errors.push(`missing subject page: ${slug}/index.html`)
  else if (!fs.readFileSync(f, "utf8").includes("../assets/")) errors.push(`${slug}/index.html does not load ../assets/`)
}
if (errors.length) { console.error("BUILD CHECK FAILED\n- " + errors.join("\n- ")); process.exit(1) }
console.log(`build check: ok (phone JS ${(initialGz / 1024).toFixed(1)} KB of ${BUDGET / 1024} KB budget; desktop total ${(gz / 1024).toFixed(1)} KB)`)
