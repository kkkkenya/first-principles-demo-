import { WaLink } from "./WaLink.jsx"
import { Magnetic } from "./Fx.jsx"
import { M } from "./M.jsx"
import { PowersFigure } from "./Figures.jsx"
import { hero, messages } from "../content.js"

/** Writes "2^3" as 2 with a real superscript, in the surrounding font. */
function Sup({ text }) {
  return text.split(/\^(-?\d+)/).map((part, i) => (i % 2 ? <sup key={i}>{part.replace("-", "−")}</sup> : part))
}

/** A hand-drawn tick that draws itself in. */
export function Tick({ className = "h-8 w-10", d = "0s", onView = false }) {
  return (
    <svg className={className} viewBox="0 0 36 28" aria-hidden="true">
      <path className={onView ? "draw-on-view" : "draw"} style={{ "--d": d }} pathLength="1" d="M3 15 L13 24 L33 3" fill="none" stroke="var(--color-tick)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="chapter ui">
      <div className="wide flex items-center justify-between gap-6 border-b border-rule py-5 text-[0.95rem]">
        <a href="#top" className="text-[1.05rem] font-bold tracking-[-0.01em]">First Principles</a>
        <nav aria-label="Sections" className="hidden gap-7 text-muted md:flex">
          <a href="#method" className="hover:text-ink">Method</a>
          <a href="#programmes" className="hover:text-ink">Programmes</a>
          <a href="#about" className="hover:text-ink">About</a>
          <a href="#exercises" className="hover:text-ink">Questions</a>
        </nav>
        <WaLink message={messages.diagnostic} where="nav" className="link">Free diagnostic</WaLink>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="chapter pb-20 pt-12 lg:pb-28 lg:pt-20" aria-labelledby="hero-h">
      <p className="num !pt-3 text-[2.2rem] leading-none" aria-hidden="true">1</p>
      <div className="main">
        <h1 id="hero-h" className="text-[2.6rem] font-normal leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[4.6rem]">
          {hero.headlineStart} <em className="italic">{hero.headlineEnd}</em>
        </h1>
        <p className="mt-7 max-w-[36rem] text-[1.25rem] text-ink/85">{hero.sub}</p>

        <div className="fade-in mt-10 flex items-baseline justify-between gap-6 border-y border-rule py-5" style={{ "--d": ".3s" }}>
          <M k="hero" className="text-[1.55rem]" />
          <span className="ui text-base text-muted">(1.1)</span>
        </div>
        <p className="fade-in mt-4 max-w-[38rem] text-[1.06rem] text-ink/80" style={{ "--d": ".5s" }}>
          <em>Proof.</em> <Sup text={hero.proof} /> <span aria-label="end of proof">∎</span>
        </p>
        <PowersFigure className="mt-6 max-w-[20rem] lg:hidden" />
        <div className="mt-5 space-y-2 lg:hidden">
          {hero.notes.map((n) => <p key={n} className="note"><Sup text={n} /></p>)}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Magnetic>
            <WaLink message={messages.diagnostic} className="btn" where="hero">{hero.cta}</WaLink>
          </Magnetic>
          <span className="ui text-sm text-muted">{hero.ctaNote}</span>
        </div>
        <p className="ui mt-9 max-w-[36rem] text-[0.95rem] font-medium">{hero.credential}</p>
        <p className="mt-3 max-w-[36rem] text-[0.95rem]">
          <WaLink message={messages.form3} where="hero-form3" className="link font-semibold">{hero.urgency}</WaLink>
        </p>
      </div>
      <aside className="side hidden flex-col gap-10 lg:flex lg:pt-2" aria-label="Figure and margin notes">
        <PowersFigure className="max-w-[19rem]" />
        <p className="note write max-w-[15rem]" style={{ "--d": "1.1s" }}><Sup text={hero.notes[0]} /></p>
        <p className="note write max-w-[15rem]" style={{ "--d": "2.2s" }}><Sup text={hero.notes[1]} /></p>
      </aside>
    </section>
  )
}
