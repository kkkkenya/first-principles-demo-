# First Principles

Website for First Principles: one-to-one Maths, Physics and Chemistry tutoring in Nairobi and online, for Form 3–4 (KCSE 2027) and the Grade 10–11 STEM pathway, plus an Engineering & Science Bridge for students who have just finished KCSE.

## Change the words or prices

Every word, price and WhatsApp message is in `src/content.js`. Change it there and the page follows. If you change a price, also update `priceRange` in `index.html`. The content check fails if they disagree.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # content rules, production build, size budget, browser checks
```

`npm test` runs three checks and fails loudly:

- `scripts/check-content.mjs`: banned unverified claims, a WhatsApp message for every button, a length stated beside every price, in-person never cheaper per hour than online, the safeguarding points present.
- `scripts/check-build.mjs`: a phone downloads at most 100 KB of JavaScript (gzipped); the photo and the service-worker cleanup are in the build.
- `scripts/check-browser.mjs`: loads the build in Chromium four ways: a desktop, a phone, a short laptop screen, and with reduced motion turned on. It checks the equations are typeset (with MathML for screen readers), the red-pen margin notes finish writing, the pinned "why" ladder plays, desktop-only code stays off phones, nothing is wider than a phone screen, tap targets are at least 24 px, and every WhatsApp link points at the right number and message. Set `SHOTS_DIR` to save screenshots.

## How it's built

React 19, Vite and Tailwind CSS v4. Motion runs on desktop only: GSAP with ScrollTrigger for the pinned ladder, Lenis for smooth scrolling (driven by the GSAP ticker) and the React Bits `Magnet` on the main button. These load in separate chunks, so phones keep native scrolling and never download them. The page is set like a textbook chapter: numbered sections, equations typeset with KaTeX at build time (`scripts/build-math.mjs` writes `src/math.gen.js`, so no KaTeX JavaScript ships), and margin notes and ticks drawn with CSS keyframes. Everything respects reduced motion.

`public/sw.js` removes the service worker the old site installed, so returning visitors see the live page.

## Deploy

`npm run build` writes static files to `dist/` (relative paths, so it works on any host). The Vercel production target builds from `main`, and `.github/workflows/pages.yml` also publishes to GitHub Pages once Pages is turned on in the repo settings.
