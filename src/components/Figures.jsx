// Textbook figures, drawn by hand in SVG: ink lines, light fills, red-pen annotations.
// One per subject: Maths (hero), Physics (method), Chemistry (ladder).
import { useId } from "react"

const ink = "var(--color-ink)"
const pen = "var(--color-pen)"
const muted = "var(--color-muted)"
const fill = "#eef0f4"
const serif = { fontFamily: "var(--font-serif)" }
const sans = { fontFamily: "var(--font-sans)" }
const hand = { fontFamily: "var(--font-hand)" }

/** "2", "3" -> 2 with a superscript 3, inside SVG text. */
function Pow({ x, y, base, exp, size = 15, color = ink }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fill={color} style={serif}>
      {base}
      <tspan dy={-size * 0.4} fontSize={size * 0.68}>{exp}</tspan>
    </text>
  )
}

function Arrowhead({ id, color }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill={color} />
    </marker>
  )
}

/** Figure 1.1: powers of 2 as a staircase. Each step down halves, so 2^0 = 1 and 2^-1 = 1/2. */
export function PowersFigure({ className = "" }) {
  const base = 168
  const unit = 14 // px per 1
  const bars = [
    { exp: "3", v: 8, label: "8" },
    { exp: "2", v: 4, label: "4" },
    { exp: "1", v: 2, label: "2" },
    { exp: "0", v: 1, label: "1", key: true },
    { exp: "−1", v: 0.5, label: "½", ghost: true },
  ]
  const x = (i) => 22 + i * 56
  const id = useId().replace(/:/g, "")
  return (
    <figure className={className}>
      <svg viewBox="0 0 300 196" className="w-full" role="img" aria-label="Bar chart: 2 cubed is 8, 2 squared is 4, 2 to the 1 is 2, 2 to the 0 is 1, 2 to the minus 1 is a half. Each bar is half the one before.">
        <defs><Arrowhead id={`${id}p`} color={pen} /></defs>
        <line x1="8" y1={base} x2="294" y2={base} stroke={ink} strokeWidth="1.2" />
        {bars.map((b, i) => {
          const h = b.v * unit
          return (
            <g key={b.exp}>
              <rect
                x={x(i)} y={base - h} width="34" height={h}
                fill={b.ghost ? "none" : b.key ? "rgb(179 38 30 / 0.12)" : fill}
                stroke={b.ghost ? muted : b.key ? pen : ink}
                strokeWidth={b.key ? 2 : 1.2}
                strokeDasharray={b.ghost ? "3 3" : undefined}
              />
              <text x={x(i) + 17} y={base - h - 6} textAnchor="middle" fontSize="14" fontWeight="600" fill={b.key ? pen : b.ghost ? muted : ink} style={sans}>{b.label}</text>
              <Pow x={x(i) + 17} y={base + 22} base="2" exp={b.exp} color={b.ghost ? muted : ink} />
            </g>
          )
        })}
        {bars.slice(0, -1).map((b, i) => {
          // red ÷2 arrow from the top of one bar to the next
          const x1 = x(i) + 30, y1 = base - b.v * unit - 22
          const x2 = x(i + 1) + 8, y2 = base - bars[i + 1].v * unit - 22
          return (
            <g key={`a${i}`}>
              <path d={`M${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 14} ${x2} ${y2}`} fill="none" stroke={pen} strokeWidth="1.4" markerEnd={`url(#${id}p)`} />
              <text x={(x1 + x2) / 2} y={Math.min(y1, y2) - 12} textAnchor="middle" fontSize="14" fill={pen} style={hand}>÷2</text>
            </g>
          )
        })}
      </svg>
      <figcaption className="caption mt-2"><b>Figure 1.1</b> Each step down halves the value. The pattern carries on past 2¹.</figcaption>
    </figure>
  )
}

function Trolley({ x, y, angle = 0, ghost = false }) {
  const s = ghost ? muted : ink
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-15" y="-17" width="30" height="11" rx="1.5" fill={ghost ? "none" : fill} stroke={s} strokeWidth="1.4" strokeDasharray={ghost ? "3 2" : undefined} />
      <circle cx="-8" cy="-3" r="3" fill="#fff" stroke={s} strokeWidth="1.4" />
      <circle cx="8" cy="-3" r="3" fill="#fff" stroke={s} strokeWidth="1.4" />
    </g>
  )
}

/** Two little energy bars: potential and kinetic. */
function EnergyBars({ x, base, ep, ek, label }) {
  const H = 34
  return (
    <g>
      <line x1={x - 4} y1={base} x2={x + 40} y2={base} stroke={ink} strokeWidth="1" />
      <rect x={x} y={base - H * ep} width="14" height={H * ep} fill={ep ? fill : "none"} stroke={ink} strokeWidth="1.1" />
      <rect x={x + 22} y={base - H * ek} width="14" height={H * ek} fill={ek ? "rgb(179 38 30 / 0.12)" : "none"} stroke={ek ? pen : ink} strokeWidth="1.1" />
      <text x={x + 7} y={base + 13} textAnchor="middle" fontSize="11" fill={muted} style={serif} fontStyle="italic">E<tspan dy="3" fontSize="8">p</tspan></text>
      <text x={x + 29} y={base + 13} textAnchor="middle" fontSize="11" fill={muted} style={serif} fontStyle="italic">E<tspan dy="3" fontSize="8">k</tspan></text>
      <text x={x + 16} y={base - H - 8} textAnchor="middle" fontSize="13" fill={pen} style={hand}>{label}</text>
    </g>
  )
}

/** Figure 4.1: the trolley on the ramp, with energy moving from potential to kinetic. */
export function RampFigure({ className = "" }) {
  const g = 140 // ground line
  const angle = (Math.atan2(100, 220) * 180) / Math.PI
  const id = useId().replace(/:/g, "")
  return (
    <figure className={className}>
      <svg viewBox="0 0 400 204" className="w-full" role="img" aria-label="A trolley at the top of a smooth ramp 1.8 metres high rolls to the bottom. At the top all its energy is potential; at the bottom it is all kinetic, and its speed is unknown.">
        <defs><Arrowhead id={`${id}p`} color={pen} /><Arrowhead id={`${id}i`} color={muted} /></defs>
        <g transform="translate(0 28)">
        {/* ramp and ground */}
        <path d={`M80 40 L300 ${g}`} stroke={ink} strokeWidth="1.6" fill="none" />
        <line x1="40" y1={g} x2="396" y2={g} stroke={ink} strokeWidth="1.6" />
        {Array.from({ length: 18 }, (_, i) => <line key={i} x1={48 + i * 20} y1={g} x2={40 + i * 20} y2={g + 8} stroke={muted} strokeWidth="0.8" />)}
        {/* height */}
        <line x1="80" y1="44" x2="80" y2={g - 4} stroke={muted} strokeWidth="1" strokeDasharray="3 3" markerStart={`url(#${id}i)`} markerEnd={`url(#${id}i)`} />
        <text x="72" y="96" textAnchor="end" fontSize="14" fill={ink} style={serif}>1.8 m</text>
        <Trolley x={102} y={50} angle={angle} />
        <Trolley x={352} y={g} ghost />
        <line x1="372" y1={g - 12} x2="394" y2={g - 12} stroke={pen} strokeWidth="1.6" markerEnd={`url(#${id}p)`} />
        <text x="378" y={g - 22} textAnchor="middle" fontSize="14" fill={pen} style={hand}>v = ?</text>
        <EnergyBars x={146} base={30} ep={1} ek={0} label="top" />
        <EnergyBars x={300} base={98} ep={0} ek={1} label="bottom" />
        </g>
      </svg>
      <figcaption className="caption mt-2"><b>Figure 4.1</b> No friction, so all the energy at the top arrives at the bottom. Mass appears on both sides and cancels.</figcaption>
    </figure>
  )
}

// Fixed particle positions so the figure is identical on every load.
const particles = [
  [28, 70, 0.5], [62, 64, 2.4], [96, 74, 4.1], [40, 98, 1.2], [78, 96, 3.3], [108, 104, 5.4],
  [30, 126, 2.0], [64, 122, 4.7], [102, 130, 0.2], [50, 82, 5.9], [88, 112, 1.7],
]

function Beaker({ x, title, temp, speed, dissolved, marker }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M14 34 L14 148 Q14 156 22 156 L118 156 Q126 156 126 148 L126 34" fill="none" stroke={ink} strokeWidth="1.6" />
      <path d="M8 34 L14 34 M126 34 L132 34" stroke={ink} strokeWidth="1.6" />
      <line x1="16" y1="52" x2="124" y2="52" stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <rect x="16" y="52" width="108" height="102" fill="rgb(29 63 148 / 0.04)" />
      {particles.map(([px, py, a], i) => (
        <g key={i}>
          <circle cx={px} cy={py} r="3" fill={ink} />
          <line x1={px + Math.cos(a) * 4} y1={py + Math.sin(a) * 4} x2={px + Math.cos(a) * (4 + speed)} y2={py + Math.sin(a) * (4 + speed)} stroke={ink} strokeWidth="1.1" markerEnd={`url(#${marker})`} />
        </g>
      ))}
      {/* sugar crystal, and the sugar that has left it */}
      <rect x="62" y="140" width="16" height="12" fill="#fff" stroke={pen} strokeWidth="1.4" />
      {Array.from({ length: dissolved }, (_, i) => (
        <rect key={i} x={50 + (i * 23) % 46} y={128 - (i * 17) % 50} width="4" height="4" fill="none" stroke={pen} strokeWidth="1.2" />
      ))}
      <text x="70" y="20" textAnchor="middle" fontSize="13" fontWeight="600" fill={ink} style={sans}>{title}</text>
      <text x="70" y="174" textAnchor="middle" fontSize="13" fill={muted} style={sans}>{temp}</text>
    </g>
  )
}

/** Figure 5.1: sugar in cold and hot tea. Same particles, different speeds. */
export function ParticlesFigure({ className = "" }) {
  const id = useId().replace(/:/g, "") + "s"
  return (
    <figure className={className}>
      <svg viewBox="0 0 300 180" className="w-full" role="img" aria-label="Two cups of tea with a sugar crystal at the bottom. In cold tea the particles move slowly and little sugar has dissolved. In hot tea the particles move fast and much more sugar has dissolved.">
        <defs>
          <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill={ink} />
          </marker>
        </defs>
        <Beaker x={0} title="Cold tea" temp="20 °C" speed={8} dissolved={1} marker={id} />
        <Beaker x={156} title="Hot tea" temp="80 °C" speed={18} dissolved={6} marker={id} />
      </svg>
      <figcaption className="caption mt-2"><b>Figure 5.1</b> Same sugar, same tea. Hotter particles move faster, so they hit the crystal harder and more often.</figcaption>
    </figure>
  )
}
