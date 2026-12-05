import { useEffect, useRef } from "react"
import { desktopMotion, loadScrollTrigger } from "../lib/motion.js"
import { twoWays, method, ladder, deriveDrill } from "../content.js"
import { Marked } from "./Marked.jsx"
import { M } from "./M.jsx"

/** A red-pen line through a phrase, drawn as it scrolls into view. */
function Strike() {
  return (
    <svg className="pointer-events-none absolute -left-1 top-[55%] h-3 w-[calc(100%+0.5rem)]" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path className="draw-on-view" pathLength="1" d="M1 6 C 30 3, 60 8, 99 4" stroke="var(--color-pen)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
    </svg>
  )
}

/** Five-bar tally in red pen: "practised until fast". */
function Tally() {
  return (
    <svg className="h-5 w-9 shrink-0" viewBox="0 0 36 20" aria-hidden="true">
      {[4, 10, 16, 22].map((x) => <path key={x} d={`M${x} 2 L${x} 18`} stroke="var(--color-pen)" strokeWidth="2" strokeLinecap="round" />)}
      <path d="M1 15 L26 5" stroke="var(--color-pen)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function TwoWays() {
  return (
    <section className="chapter py-16 lg:py-24" aria-labelledby="two-ways">
      <p className="num" aria-hidden="true">2</p>
      <h2 id="two-ways" className="main max-w-[36rem]">{twoWays.heading}</h2>
      <div className="wide mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h3 className="text-muted"><span className="relative">{twoWays.copier.name}<Strike /></span></h3>
          <p className="mt-3 text-ink/80">{twoWays.copier.body}</p>
        </div>
        <div>
          <h3>{twoWays.rebuilder.name}</h3>
          <p className="mt-3">{twoWays.rebuilder.body}</p>
        </div>
      </div>
      <p className="main mt-10 text-[1.3rem] leading-snug"><Marked text={twoWays.close} /></p>
    </section>
  )
}

export function Method() {
  return (
    <section id="method" className="py-16 lg:py-24" aria-labelledby="method-h">
      <div className="chapter">
        <p className="num" aria-hidden="true">3</p>
        <div className="main">
          <h2 id="method-h">{method.heading}</h2>
          <p className="mt-4 text-ink/85">{method.lead}</p>
          <div className="boxed mt-10">
            <p className="ui text-sm font-bold">Example 3.1</p>
            <p className="mt-1 text-[1.2rem] italic leading-snug">{method.question}</p>
          </div>
        </div>
      </div>
      <ol className="mt-6">
        {method.steps.map((s, i) => (
          <li key={s.title} className="chapter border-t border-rule py-8 first:border-t-0 lg:border-t-0 lg:py-7">
            <p className="num !text-ink/40" aria-hidden="true">({"abcd"[i]})</p>
            <div className="main">
              <h3>{s.title}</h3>
              <p className="mt-2 text-ink/85">{s.body}</p>
              {s.tex && (
                <div className="mt-4 flex items-baseline justify-between gap-6 overflow-x-auto">
                  <M k={s.tex} />
                  <span className="ui text-sm text-muted">(3.{i})</span>
                </div>
              )}
            </div>
            <p className="side note mt-4 lg:mt-1.5 lg:max-w-[17rem]">{s.work}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Ladder() {
  const root = useRef(null)

  // Desktop only: pin the section and reveal one "why" per stretch of scroll.
  // Phones and reduced motion get the full ladder as a plain list.
  useEffect(() => {
    if (!desktopMotion()) return
    let ctx
    let cancelled = false
    loadScrollTrigger().then(({ gsap }) => {
      if (cancelled) return
      ctx = gsap.context(() => {
        const rungs = gsap.utils.toArray(".rung")
        gsap.set(rungs.slice(1), { autoAlpha: 0, y: 20 })
        gsap.set(".bedrock", { autoAlpha: 0, y: 12 })
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=1500", pin: true, scrub: 0.6 },
        })
        rungs.slice(1).forEach((r) => tl.to(r, { autoAlpha: 1, y: 0, duration: 1 }).to({}, { duration: 0.4 }))
        tl.to(".bedrock", { autoAlpha: 1, y: 0, duration: 1 }).to({}, { duration: 0.6 })
      }, root)
    })
    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [])

  return (
    <section ref={root} className="flex min-h-svh items-center bg-paper py-16" aria-labelledby="ladder-h">
      <div className="chapter w-full">
        <p className="num" aria-hidden="true">4</p>
        <div className="main">
          <h2 id="ladder-h">{ladder.heading}</h2>
          <p className="mt-4 text-ink/85">{ladder.lead}</p>
          <ol className="mt-10 space-y-3">
            {ladder.rungs.map((r, i) => (
              <li key={r} className="rung text-[1.2rem] italic leading-snug" style={{ paddingLeft: `min(${i * 2.5}rem, ${i * 6}vw)` }}>
                {r}
              </li>
            ))}
          </ol>
          <div className="bedrock boxed mt-10">
            <p className="ui text-sm font-bold">Definition 4.1</p>
            <p className="mt-1 text-[1.2rem] leading-snug"><Marked text={ladder.bedrock} /></p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function DeriveDrill() {
  return (
    <section id="derive-drill" className="chapter py-16 lg:py-24" aria-labelledby="dd-h">
      <p className="num" aria-hidden="true">5</p>
      <div className="main">
        <h2 id="dd-h">{deriveDrill.heading}</h2>
        <p className="mt-4 text-ink/85">{deriveDrill.lead}</p>
      </div>
      <div className="wide mt-12 grid gap-12 md:grid-cols-2 md:gap-14">
        <div>
          <h3>{deriveDrill.derive.name}</h3>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {deriveDrill.derive.items.map((it) => (
              <li key={it.name} className="flex items-baseline justify-between gap-4 py-3">
                <span>{it.name}</span>
                <M k={it.tex} className="shrink-0 text-ink/80" />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{deriveDrill.drill.name}</h3>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {deriveDrill.drill.items.map((it) => (
              <li key={it} className="flex items-center justify-between gap-4 py-3">
                <span>{it}</span>
                <Tally />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="main mt-12 text-[1.3rem] leading-snug"><Marked text={deriveDrill.close} /></p>
    </section>
  )
}
