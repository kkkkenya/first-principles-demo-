import { lithium } from "../content.js"
import { Marked } from "./Marked.jsx"

const ink = "var(--color-ink)"
const pen = "var(--color-pen)"
const muted = "var(--color-muted)"
const fill = "#eef0f4"
const sans = { fontFamily: "var(--font-sans)" }

/** (a) Group 1 atoms: shells drawn, the one outer electron in red, relative atomic mass below. */
function Atoms() {
  const atoms = [
    { s: "Li", x: 24, shells: 2, mass: 7 },
    { s: "Na", x: 84, shells: 3, mass: 23 },
    { s: "K", x: 160, shells: 4, mass: 39 },
  ]
  return (
    <svg viewBox="0 0 200 128" className="w-full" aria-hidden="true">
      {atoms.map((a) => {
        const outer = 6 + a.shells * 7
        return (
          <g key={a.s}>
            {Array.from({ length: a.shells }, (_, i) => (
              <circle key={i} cx={a.x} cy="56" r={6 + (i + 1) * 7} fill="none" stroke={i === a.shells - 1 ? ink : muted} strokeWidth={i === a.shells - 1 ? 1.2 : 0.7} />
            ))}
            <text x={a.x} y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink} style={sans}>{a.s}</text>
            <circle cx={a.x + outer * 0.71} cy={56 - outer * 0.71} r="3.6" fill={pen} />
            <text x={a.x} y="120" textAnchor="middle" fontSize="11" fill={muted} style={sans}>mass {a.mass}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** (b) Charge stored per gram, in mAh/g: 1 electron per atom divided by the atom's mass. */
function ChargeBars() {
  const bars = [
    { s: "Li", v: 3861 },
    { s: "Na", v: 1166 },
    { s: "K", v: 685 },
  ]
  const base = 100
  const max = 78
  return (
    <svg viewBox="0 0 200 128" className="w-full" role="img" aria-label="Charge stored per gram: lithium 3,861 milliamp-hours, sodium 1,166, potassium 685.">
      <line x1="16" y1={base} x2="190" y2={base} stroke={ink} strokeWidth="1.2" />
      {bars.map((b, i) => {
        const h = (b.v / 3861) * max
        const x = 30 + i * 56
        const li = i === 0
        return (
          <g key={b.s}>
            <rect x={x} y={base - h} width="34" height={h} fill={li ? "rgb(179 38 30 / 0.12)" : fill} stroke={li ? pen : ink} strokeWidth={li ? 2 : 1.2} />
            <text x={x + 17} y={base - h - 6} textAnchor="middle" fontSize="12" fontWeight="600" fill={li ? pen : ink} style={sans}>{b.v.toLocaleString("en")}</text>
            <text x={x + 17} y={base + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill={ink} style={sans}>{b.s}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** (c) A phone with its lithium battery. */
function Phone() {
  return (
    <svg viewBox="0 0 200 128" className="w-full" aria-hidden="true">
      <rect x="70" y="4" width="60" height="112" rx="10" fill="#fff" stroke={ink} strokeWidth="1.6" />
      <rect x="76" y="14" width="48" height="92" rx="3" fill={fill} stroke={muted} strokeWidth="0.8" />
      <line x1="92" y1="9" x2="108" y2="9" stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
      <rect x="84" y="38" width="32" height="50" rx="3" fill="#fff" stroke={pen} strokeWidth="1.6" />
      <rect x="94" y="34" width="12" height="4" rx="1" fill={pen} />
      <rect x="88" y="56" width="24" height="28" fill="rgb(179 38 30 / 0.15)" />
      <text x="100" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill={pen} style={sans}>Li</text>
    </svg>
  )
}

const panels = [Atoms, ChargeBars, Phone]

export function Lithium() {
  return (
    <section id="basics" className="chapter py-16 lg:py-24" aria-labelledby="li-h">
      <p className="num" aria-hidden="true">3</p>
      <div className="main">
        <h2 id="li-h">{lithium.heading}</h2>
        <p className="mt-4 text-ink/85">{lithium.lead}</p>
      </div>
      <figure className="wide mt-10">
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {lithium.steps.map((step, i) => {
            const Art = panels[i]
            return (
              <li key={step.label} className="relative">
                <div className="mx-auto max-w-[16rem]"><Art /></div>
                <p className="ui mt-4 text-sm font-bold text-pen">({"abc"[i]}) {step.label}</p>
                <p className="mt-1 text-[1.05rem] leading-relaxed text-ink/85">{step.body}</p>
                {i < 2 && (
                  <span className="ui absolute -right-6 top-[22%] hidden text-2xl text-pen md:block" aria-hidden="true">→</span>
                )}
              </li>
            )
          })}
        </ol>
        <figcaption className="caption mt-6"><b>Figure 3.1</b> From a KCSE Chemistry topic to the battery in your phone. Bars show charge stored per gram of metal, in mAh.</figcaption>
      </figure>
      <p className="main mt-10 text-[1.3rem] leading-snug"><Marked text={lithium.close} /></p>
    </section>
  )
}
