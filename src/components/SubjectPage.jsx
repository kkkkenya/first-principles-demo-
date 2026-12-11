import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Slide, fitStage, useParallax } from "./Hero.jsx"
import { WaLink, WaIcon } from "./WaLink.jsx"
import { Magnetic } from "./Fx.jsx"
import { Words, Footer, PrivacyDialog, MobileBar } from "./Sections.jsx"
import { art, ink } from "../lib/art.js"
import { wipeTo } from "../lib/wipe.js"
import { useMotion } from "../lib/useMotion.js"
import { subjects, subjectPages, messages, hero } from "../content.js"

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches
const stuckArt = { Maths: ["setsq", "protractor", "pi"], Physics: ["lens", "spring", "prism"], Chemistry: ["atom", "tube", "drop"], Biology: ["dna", "leaf", "cell"] }

function SubjectHero({ s, page }) {
  const root = useRef(null)
  useParallax(root)
  useLayoutEffect(() => {
    const fit = () => fitStage(root.current)
    fit()
    addEventListener("resize", fit)
    return () => removeEventListener("resize", fit)
  }, [])
  useEffect(() => {
    const el = root.current
    let cancelled = false
    ;(document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return
      fitStage(el)
      if (reduced()) return
      // The page arrives on the colour the wipe left behind; the cut-outs slide in from the right.
      const fw = el.clientWidth, ease = "cubic-bezier(0.22,0.8,0.3,1)"
      el.querySelectorAll(".layer").forEach((l) =>
        l.animate([{ transform: `translateX(${+l.dataset.k * fw}px)` }, { transform: "none" }], { duration: 1000, easing: ease })
      )
      el.querySelectorAll(".rise").forEach((r, i) =>
        r.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 900, delay: 300 + i * 80, easing: ease, fill: "backwards" })
      )
    })
    return () => (cancelled = true)
  }, [])

  return (
    <header id="top" ref={root} className="hero sub-hero" style={{ background: s.bg }}>
      <div className="stage">
        <Slide s={s} i={0} />
      </div>
      <div className="hero-ui">
        <div className="head">
          <a className="logo rise" href="../" onClick={(e) => wipeTo(e, "../", subjects[0].bg)}>First Principles</a>
          <nav className="tabs rise" aria-label="Subjects">
            {subjects.map((o) => {
              const href = `../${subjectPages[o.name].slug}/`
              return o.name === s.name
                ? <a key={o.name} href={href} aria-current="page" className="here">{o.name}</a>
                : <a key={o.name} href={href} onClick={(e) => wipeTo(e, href, o.bg)}>{o.name}</a>
            })}
          </nav>
          <nav className="acct rise" aria-label="Sections">
            <a href="#topics">Topics</a>
            <a href="../#programmes">Prices</a>
            <a href="#book">Book</a>
          </nav>
        </div>
        <div className="intro rise">
          <h1 id="hero-h">{page.title}</h1>
          <p>{s.line}</p>
        </div>
        <p className="hero-price rise"><b>{hero.price}</b>{hero.priceNote}</p>
        <div className="book rise">
          <Magnetic>
            <WaLink message={messages[page.slug]} where={`${page.slug}-hero`} icon={false} className="book-link">BOOK A FREE {s.name.toUpperCase()} DIAGNOSTIC</WaLink>
          </Magnetic>
        </div>
      </div>
    </header>
  )
}

/** Two bands of topic names drifting in opposite directions, like paper strips. */
function Ribbon({ s, topics }) {
  const all = Object.values(topics).flat()
  const half = Math.ceil(all.length / 2)
  const row = (list, cls) => (
    <div className={`ribbon-row ${cls}`}>
      {[0, 1].map((k) => (
        <span key={k} aria-hidden={k === 1 || undefined}>
          {list.map((t) => <i key={t}>{t}</i>)}
        </span>
      ))}
    </div>
  )
  return (
    <div className="ribbon" style={{ "--sh": s.shade }} aria-hidden="true">
      {row(all.slice(0, half), "l")}
      {row(all.slice(half), "r")}
    </div>
  )
}

export default function SubjectPage({ name }) {
  const s = subjects.find((x) => x.name === name)
  const page = subjectPages[name]
  const next = subjects[(subjects.indexOf(s) + 1) % subjects.length]
  const nextHref = `../${subjectPages[next.name].slug}/`
  const [privacyOpen, setPrivacyOpen] = useState(false)
  useMotion()

  return (
    <div className="page" style={{ "--bg": s.bg, "--sh": s.shade }}>
      <SubjectHero s={s} page={page} />
      <main>
        <Ribbon s={s} topics={page.topics} />

        <section id="topics" className="sec" aria-labelledby="topics-h">
          <div className="wrap">
            <p className="kick rv">What we cover</p>
            <h2 id="topics-h" className="rv split"><Words text={`${name}, topic by topic.`} /></h2>
            <p className="lede rv">{page.intro}</p>
            <div className="forms">
              {Object.entries(page.topics).map(([form, list]) => (
                <div key={form} className="rv">
                  <h3>{form}</h3>
                  <ul className="chips">
                    {list.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="cap-note rv">Grade 10–11: we follow your school's scheme of work, topic by topic.</p>
          </div>
        </section>

        <section className="sec shade" aria-labelledby="stuck-h">
          <div className="wrap">
            <p className="kick rv">Where marks go</p>
            <h2 id="stuck-h" className="rv split"><Words text="Where students usually get stuck." /></h2>
            <ul className="stuck">
              {page.stuck.map((it, i) => (
                <li key={it.title} className="card rv">
                  <span className="stuck-art pop" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ink(art[stuckArt[name][i]](s.shade)) }} />
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="book" className="sec final" aria-labelledby="final-h">
          <p className="ghost" data-drift aria-hidden="true">{name}</p>
          <div className="wrap">
            <h2 id="final-h" className="rv split"><Words text={`Start with a free ${name} diagnostic.`} /></h2>
            <p className="rv">Thirty minutes with a tutor, then a short written note on what's solid and where the reasoning breaks. Lessons from {hero.price} an hour online.</p>
            <WaLink message={messages[page.slug]} where={`${page.slug}-final`} icon={false} className="big rv"><WaIcon /> Book on WhatsApp</WaLink>
            <a className="next-subject rv" href={nextHref} style={{ "--nb": next.bg }} onClick={(e) => wipeTo(e, nextHref, next.bg)}>
              <small>Next subject</small>
              <b>{next.name} <span aria-hidden="true">→</span></b>
            </a>
            <Footer onPrivacy={() => setPrivacyOpen(true)} base="../" />
          </div>
        </section>
      </main>
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <MobileBar message={messages[page.slug]} />
    </div>
  )
}
