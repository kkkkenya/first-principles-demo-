import { WaLink } from "./WaLink.jsx"
import { Magnetic } from "./Fx.jsx"
import { hero, messages } from "../content.js"

/** A hand-drawn tick that draws itself in. */
export function Tick({ className = "h-8 w-10", d = "0s" }) {
  return (
    <svg className={className} viewBox="0 0 36 28" aria-hidden="true">
      <path className="draw" style={{ "--d": d }} pathLength="1" d="M3 15 L13 24 L33 3" fill="none" stroke="var(--color-tick)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Header() {
  return (
    <header className="chapter ui">
      <div className="wide flex items-center justify-between gap-6 border-b border-rule py-5 text-[0.95rem]">
        <a href="#top" className="text-[1.05rem] font-bold tracking-[-0.01em]">First Principles</a>
        <nav aria-label="Sections" className="hidden gap-7 text-muted md:flex">
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#programmes" className="hover:text-ink">Prices</a>
          <a href="#about" className="hover:text-ink">Team</a>
          <a href="#questions" className="hover:text-ink">Questions</a>
        </nav>
        <WaLink message={messages.diagnostic} where="nav" className="link inline-block py-1">Free diagnostic</WaLink>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <section className="chapter pb-10 pt-8 sm:pb-14 sm:pt-10 lg:pb-20 lg:pt-16" aria-labelledby="hero-h">
      <div className="wide max-w-[52rem]">
        <h1 id="hero-h" className="text-[2.4rem] font-normal leading-[1.04] tracking-[-0.025em] sm:text-6xl lg:text-[4.4rem]">
          {hero.headlineStart} <em className="italic">{hero.headlineEnd}</em>
        </h1>
        <p className="mt-5 max-w-[38rem] text-[1.1rem] text-ink/85 sm:text-[1.2rem]">{hero.sub}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Magnetic>
            <WaLink message={messages.diagnostic} className="btn" where="hero">{hero.cta}</WaLink>
          </Magnetic>
          <span className="ui text-sm text-muted">{hero.ctaNote}</span>
        </div>
        <p className="ui mt-8 max-w-[38rem] text-[0.95rem] font-medium">{hero.credential}</p>
        <p className="mt-3 max-w-[38rem] text-[0.95rem]">
          <WaLink message={messages.form3} where="hero-form3" className="link font-semibold">{hero.urgency}</WaLink>
        </p>
      </div>
    </section>
  )
}
