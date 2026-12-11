// Flat paper cut-outs drawn as SVG strings. Each takes a shade colour; bodies are white,
// details are ink. ink() swaps white and ink for an object that sits in front of the white word.
// The strings are static and built here, never from user input.
const W = "#fff", K = "#2b2340"

export const art = {
  compass: (s) => `<svg viewBox="0 0 300 470"><rect x="132" y="0" width="36" height="46" rx="12" fill="${K}"/><circle cx="150" cy="70" r="30" fill="${W}"/><circle cx="150" cy="70" r="11" fill="${s}"/><path d="M136 92 L52 430 L70 436 L160 98Z" fill="${W}"/><path d="M52 430 L44 466 L64 438Z" fill="${K}"/><path d="M164 92 L248 410 L230 416 L140 98Z" fill="${W}"/><rect x="222" y="402" width="30" height="40" rx="4" transform="rotate(-15 237 422)" fill="${s}"/><path d="M236 446 L246 470 L252 442Z" fill="${K}"/><path d="M95 265 Q150 300 205 262" stroke="${s}" stroke-width="10" fill="none" stroke-linecap="round"/></svg>`,
  setsq: (s) => `<svg viewBox="0 0 200 170"><path d="M10 160 L190 160 L10 10Z" fill="${W}"/><path d="M40 136 L130 136 L40 62Z" fill="${s}"/>${[...Array(8)].map((_, i) => `<rect x="${24 + i * 20}" y="150" width="3" height="${i % 2 ? 6 : 10}" fill="${K}"/>`).join("")}</svg>`,
  protractor: (s) => `<svg viewBox="0 0 220 120"><path d="M10 115 A100 100 0 0 1 210 115Z" fill="${W}"/><path d="M60 115 A50 50 0 0 1 160 115Z" fill="${s}"/>${[...Array(13)].map((_, i) => { const a = (Math.PI * i) / 12; return `<line x1="${(110 - 92 * Math.cos(a)).toFixed(1)}" y1="${(115 - 92 * Math.sin(a)).toFixed(1)}" x2="${(110 - 80 * Math.cos(a)).toFixed(1)}" y2="${(115 - 80 * Math.sin(a)).toFixed(1)}" stroke="${K}" stroke-width="3" stroke-linecap="round"/>` }).join("")}</svg>`,
  ruler: (s) => `<svg viewBox="0 0 260 60"><rect x="0" y="0" width="260" height="60" rx="8" fill="${W}"/>${[...Array(12)].map((_, i) => `<rect x="${14 + i * 20}" y="0" width="3" height="${i % 2 ? 16 : 26}" fill="${s}"/>`).join("")}</svg>`,
  pi: () => `<svg viewBox="0 0 160 140"><path d="M10 34 Q16 10 46 12 L150 12 L150 36 L112 36 L112 106 Q112 122 130 120 L140 118 L136 138 Q92 146 88 112 L88 36 L62 36 L50 132 L24 132 L38 36 Q22 38 22 50Z" fill="${W}"/></svg>`,
  magnet: (s) => `<svg viewBox="0 0 360 400"><path d="M20 20 L120 20 L120 200 A60 60 0 0 0 240 200 L240 20 L340 20 L340 200 A160 160 0 0 1 20 200Z" fill="${W}"/><rect x="20" y="20" width="100" height="70" fill="#d6463a"/><rect x="240" y="20" width="100" height="70" fill="${K}"/><text x="70" y="70" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="40" fill="${W}">N</text><text x="290" y="70" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="40" fill="${W}">S</text><path d="M60 300 A130 130 0 0 0 300 300" stroke="${s}" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`,
  lens: (s) => `<svg viewBox="0 0 90 220"><path d="M45 6 Q100 110 45 214 Q-10 110 45 6Z" fill="${W}"/><path d="M45 40 Q72 110 45 180" stroke="${s}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`,
  spring: (s) => `<svg viewBox="0 0 120 240"><path d="M60 0 L60 20 ${[...Array(7)].map((_, i) => `Q${i % 2 ? 0 : 120} ${36 + i * 28} 60 ${48 + i * 28}`).join(" ")} L60 240" stroke="${W}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="60" cy="226" r="20" fill="${s}"/></svg>`,
  ball: (s) => `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="${W}"/><circle cx="42" cy="40" r="16" fill="${s}" opacity=".55"/></svg>`,
  prism: (s) => `<svg viewBox="0 0 220 180"><path d="M110 10 L210 170 L10 170Z" fill="${W}"/><path d="M110 60 L160 140 L60 140Z" fill="${s}"/></svg>`,
  flask: (s) => `<svg viewBox="0 0 300 440"><rect x="104" y="0" width="92" height="28" rx="10" fill="${K}"/><path d="M118 28 L182 28 L182 150 L286 400 Q292 430 260 430 L40 430 Q8 430 14 400 L118 150Z" fill="${W}"/><path d="M76 280 L224 280 L270 398 Q272 414 254 414 L46 414 Q28 414 30 398Z" fill="${s}"/><circle cx="120" cy="340" r="14" fill="${W}" opacity=".7"/><circle cx="170" cy="370" r="9" fill="${W}" opacity=".7"/><circle cx="150" cy="312" r="6" fill="${W}" opacity=".7"/></svg>`,
  tube: (s) => `<svg viewBox="0 0 80 260"><rect x="0" y="0" width="80" height="22" rx="8" fill="${K}"/><path d="M10 22 L70 22 L70 220 A30 30 0 0 1 10 220Z" fill="${W}"/><path d="M10 140 L70 140 L70 220 A30 30 0 0 1 10 220Z" fill="${s}"/></svg>`,
  atom: (s) => `<svg viewBox="0 0 220 220"><g fill="none" stroke="${W}" stroke-width="9"><ellipse cx="110" cy="110" rx="100" ry="36"/><ellipse cx="110" cy="110" rx="100" ry="36" transform="rotate(60 110 110)"/><ellipse cx="110" cy="110" rx="100" ry="36" transform="rotate(-60 110 110)"/></g><circle cx="110" cy="110" r="20" fill="${s}"/><circle cx="210" cy="110" r="10" fill="${K}"/></svg>`,
  ring: (s) => `<svg viewBox="0 0 200 200"><path d="M100 10 L178 55 L178 145 L100 190 L22 145 L22 55Z" fill="none" stroke="${W}" stroke-width="14" stroke-linejoin="round"/><circle cx="100" cy="100" r="40" fill="none" stroke="${s}" stroke-width="10"/></svg>`,
  drop: (s) => `<svg viewBox="0 0 120 170"><path d="M60 0 Q120 90 112 115 A54 54 0 0 1 8 115 Q0 90 60 0Z" fill="${W}"/><path d="M36 112 A26 26 0 0 0 62 140" stroke="${s}" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`,
}

/** Height / width of each drawing. */
export const ratio = { compass: 470 / 300, setsq: 170 / 200, protractor: 120 / 220, ruler: 60 / 260, pi: 140 / 160, magnet: 400 / 360, lens: 220 / 90, spring: 2, ball: 1, prism: 180 / 220, flask: 440 / 300, tube: 260 / 80, atom: 1, ring: 1, drop: 170 / 120 }

/** The same drawing with white and ink swapped, for objects in front of the white word. */
export const ink = (svg) => svg.replace(/#fff/g, "§").replace(/#2b2340/g, "#fff").replace(/§/g, "#2b2340")

// Hero composition per subject, on a 1440 × 900 frame: [drawing, x, y, width, rotation, layer].
// Layer "f" floats sharp; "c" sits blurred in a corner.
export const scenes = {
  Maths: { hero: ["compass", 560, 120, 300], pieces: [["setsq", 360, 160, 170, -12, "f"], ["protractor", 940, 230, 190, 10, "f"], ["pi", 290, 470, 130, 8, "f"], ["ruler", 1180, 470, 210, -25, "f"], ["setsq", 960, 590, 140, 24, "f"], ["protractor", -30, 620, 280, 18, "c"], ["pi", 1280, 40, 190, -10, "c"]] },
  Physics: { hero: ["magnet", 540, 150, 360], pieces: [["lens", 400, 140, 80, -14, "f"], ["ball", 970, 230, 110, 0, "f"], ["spring", 300, 450, 110, -10, "f"], ["prism", 1200, 470, 170, 12, "f"], ["lens", 980, 560, 80, 30, "f"], ["ball", -20, 620, 250, 0, "c"], ["prism", 1270, 30, 210, -15, "c"]] },
  Chemistry: { hero: ["flask", 570, 125, 300], pieces: [["atom", 360, 150, 160, 0, "f"], ["tube", 980, 200, 80, 18, "f"], ["ring", 290, 470, 140, -8, "f"], ["drop", 1220, 450, 110, 10, "f"], ["atom", 960, 580, 140, 30, "f"], ["ring", -20, 610, 250, 0, "c"], ["drop", 1290, 30, 170, -14, "c"]] },
}
