import { Fragment, useEffect, useRef, useState } from "react"
import { WaLink, WaIcon } from "./WaLink.jsx"
import { art, ink, stepArt } from "../lib/art.js"
import { wipeTo } from "../lib/wipe.js"
import { how, programmes, about, safety, faqs, diagnostic, footer, privacy, messages, brand, subjects, subjectPages } from "../content.js"

const [maths, physics, chemistry] = subjects
const tone = (s) => ({ "--bg": s.bg, "--sh": s.shade })

/** A heading split into words so desktop motion can lift them one by one. Reads as plain text. */
export function Words({ text }) {
  // The space sits between the masks: inside an inline-block it would be trimmed away.
  return text.split(" ").map((w, i, all) => (
    <Fragment key={i}><span className="wd"><span style={{ "--w": i }}>{w}</span></span>{i < all.length - 1 ? " " : ""}</Fragment>
  ))
}

/** A floating cut-out in a section corner. */
function Deco({ name, shade, style }) {
  return <span className="deco" style={style} aria-hidden="true"><span className="bob" dangerouslySetInnerHTML={{ __html: art[name](shade) }} /></span>
}

// The pencil's route behind the four cards (scaled to fit; drawn by GSAP on desktop).
const TRAIL = "M-20 120 C 120 -10, 230 40, 300 140 S 470 330, 610 250 S 780 10, 900 120 S 1080 330, 1220 210"

export function How() {
  return (
    <section id="how" className="sec how" style={tone(maths)} aria-labelledby="how-h">
      <Deco name="setsq" shade={maths.shade} style={{ right: "6%", top: "10%", width: 150 }} />
      <div className="wrap">
        <p className="kick rv">{how.kicker}</p>
        <h2 id="how-h" className="rv split"><Words text={how.heading} /></h2>
        <div className="trail">
          <svg className="trail-path" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
            <path className="trail-dash" d={TRAIL} />
            <path className="trail-ink" d={TRAIL} pathLength="1" />
          </svg>
          <span className="pencil" aria-hidden="true">
            <svg viewBox="0 0 80 20"><path d="M0 10 L14 3 H70 Q78 3 78 10 Q78 17 70 17 H14Z" fill="#fff" /><path d="M0 10 L14 3 V17Z" fill="#f3d9a4" /><path d="M0 10 L5 7.6 V12.4Z" fill="#2b2340" /><rect x="62" y="3" width="8" height="14" fill="#d6463a" /></svg>
          </span>
          <ol className="steps">
            {how.steps.map((st, i) => (
              <li key={st.title} className="card step rv">
                <span className="step-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: stepArt[i](maths.shade) }} />
                <b aria-hidden="true" className="mask"><span>0{i + 1}</span></b>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="goal rv">
          <svg className="flag" viewBox="0 0 40 48" aria-hidden="true"><line x1="6" y1="4" x2="6" y2="46" stroke="#2b2340" strokeWidth="4" strokeLinecap="round" /><path className="an flap" d="M8 6 H34 L27 15 L34 24 H8Z" fill={maths.shade} /></svg>
          <span><b>{how.goalLabel}</b> {how.goal}</span>
        </p>
      </div>
    </section>
  )
}

export function Programmes() {
  return (
    <section id="programmes" className="sec" style={tone(physics)} aria-labelledby="prog-h">
      <Deco name="ball" shade={physics.shade} style={{ right: "8%", top: "9%", width: 90 }} />
      <div className="wrap">
        <p className="kick rv">{programmes.kicker}</p>
        <h2 id="prog-h" className="rv split"><Words text={programmes.heading} /></h2>
        <p className="cap rv">{programmes.capacity}</p>
        <ul className="cards">
          {programmes.items.map((p) => (
            <li key={p.id} className="card rv">
              <span className="card-art pop" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ink(art[p.art](physics.shade)) }} />
              <p className="who">{p.who}</p>
              <h3>{p.name}</h3>
              <p>{p.body}</p>
              <ul className="prices">
                {p.prices.map((pr) => (
                  <li key={pr.label}><span>{pr.label}</span><b>{pr.price}</b></li>
                ))}
              </ul>
              {p.terms && <p className="terms">{p.terms}</p>}
              <WaLink message={messages[p.message]} where={`programme-${p.id}`} className="go">{p.cta} →</WaLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const TUTOR_MS = 4200 // time on each tutor before the carousel moves on

function Avatar({ t, className = "av" }) {
  return (
    <span className={className}>
      {t.photo ? <img src={`${import.meta.env.BASE_URL}tutors/${t.photo}`} alt="" loading="lazy" /> : <span className="av-letter">{t.placeholder ? "?" : t.name[0]}</span>}
    </span>
  )
}

/** Tutors loop one at a time, like the subjects: any number of them, straight from content.js. */
export function Team() {
  const team = about.team
  const n = team.length
  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [dir, setDir] = useState(1)
  const [hold, setHold] = useState(false) // pointer over the carousel
  const [tick, setTick] = useState(0) // restarts the timer after any move
  const [seen, setSeen] = useState(false)
  const root = useRef(null)
  const pick = useRef(null)

  const go = (to, d) => {
    const next = ((to % n) + n) % n
    if (next === cur) return
    setPrev(cur); setDir(d); setCur(next); setTick((k) => k + 1)
  }
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])
  const auto = n > 1 && seen && !hold && !matchMedia("(prefers-reduced-motion: reduce)").matches
  useEffect(() => {
    if (!auto) return
    const id = setTimeout(() => go(cur + 1, 1), TUTOR_MS)
    return () => clearTimeout(id)
  }, [auto, cur, tick])
  // keep the current avatar in view when the list is longer than the screen
  useEffect(() => {
    const strip = pick.current, b = strip?.children[cur]
    if (b) strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" })
  }, [cur])

  return (
    <section id="about" ref={root} className="sec" style={tone(chemistry)} aria-labelledby="about-h">
      <Deco name="atom" shade={chemistry.shade} style={{ right: "5%", top: "14%", width: 130 }} />
      <div className="wrap">
        <p className="kick rv">{about.kicker}</p>
        <h2 id="about-h" className="rv split"><Words text={about.heading} /></h2>
        <div className="tutors rv" style={{ "--dir": dir }} aria-roledescription="carousel" aria-label="Tutors"
          onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(cur + 1, 1); if (e.key === "ArrowLeft") go(cur - 1, -1) }}>
          {/* All cards share one grid cell, so the section keeps the tallest card's height and never jumps. */}
          <div className="tutor-stack" aria-live={auto ? "off" : "polite"}>
            {team.map((t, i) => (
              <article key={i} id={`tutor-card-${i}`} role="tabpanel" aria-labelledby={`tutor-tab-${i}`} aria-hidden={i !== cur}
                className={`tutor-card${i === cur ? " on" : i === prev ? " out" : ""}${t.placeholder ? " ph" : ""}`}>
                <span className="avwrap" aria-hidden="true">
                  <svg className="av-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" /></svg>
                  <Avatar t={t} />
                </span>
                <div className="tutor-note">
                  <h3>{t.name}</h3>
                  <p className="tutor-subj">{t.subjects}</p>
                  <p className="tutor-bio">{t.bio}</p>
                  <small>{t.detail}</small>
                </div>
              </article>
            ))}
          </div>
          {n > 1 && (
            <div className="tutor-nav">
              <button type="button" className="tnav" aria-label="Previous tutor" onClick={() => go(cur - 1, -1)}>←</button>
              <div className="tutor-pick" role="tablist" aria-label="Choose a tutor" ref={pick}>
                {team.map((t, i) => (
                  <button key={i} type="button" role="tab" id={`tutor-tab-${i}`} aria-selected={i === cur} aria-controls={`tutor-card-${i}`}
                    aria-label={t.placeholder ? `Tutor ${i + 1}, to be confirmed` : t.name}
                    className={`${i === cur ? "here" : ""}${t.placeholder ? " ph" : ""}`} onClick={() => go(i, i > cur ? 1 : -1)}>
                    <Avatar t={t} className="mini" />
                    {i === cur && auto && <i className="pick-bar" key={`${cur}-${tick}`} aria-hidden="true" />}
                  </button>
                ))}
              </div>
              <span className="tutor-count" aria-hidden="true">{cur + 1} / {n}</span>
              <button type="button" className="tnav" aria-label="Next tutor" onClick={() => go(cur + 1, 1)}>→</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function Questions() {
  const items = [
    { q: safety.heading, a: <ul className="ticks">{safety.items.map((it) => <li key={it}>{it}</li>)}</ul> },
    ...faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> })),
  ]
  return (
    <section id="questions" className="sec" style={tone(physics)} aria-labelledby="q-h">
      <div className="wrap narrow">
        <p className="kick rv">Questions</p>
        <h2 id="q-h" className="rv split"><Words text="Before you book." /></h2>
        <div className="faq rv">
          {items.map((f) => (
            <details key={f.q}>
              <summary><span>{f.q}</span><i aria-hidden="true">+</i></summary>
              <div className="ans">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The three booking steps beside the WhatsApp message they'll send. Used on /book/. */
export function BookSteps() {
  return (
    <div className="book-grid">
      <ol className="book-steps">
        {diagnostic.steps.map((s, i) => (
          <li key={s.title} className="rv">
            <b className="book-n" aria-hidden="true">{i + 1}</b>
            <div><h3>{s.title}</h3><p>{s.body}</p></div>
          </li>
        ))}
      </ol>
      <div className="chat rv">
        <div className="chat-head" aria-hidden="true"><span className="chat-av">G</span>{diagnostic.chatName}</div>
        <p className="chat-label">{diagnostic.chatLabel}</p>
        <p className="bubble">{messages.diagnostic}</p>
        <WaLink message={messages.diagnostic} where="book-page" icon={false} className="big"><WaIcon /> {diagnostic.cta}</WaLink>
      </div>
    </div>
  )
}

export function Facts() {
  return (
    <ul className="facts rv" aria-label="The diagnostic at a glance">
      {diagnostic.facts.map((f) => <li key={f}>{f}</li>)}
    </ul>
  )
}

export function Final({ onPrivacy }) {
  return (
    <section id="book" className="sec final" style={tone(maths)} aria-labelledby="final-h">
      <p className="ghost" data-drift aria-hidden="true">{diagnostic.ghost}</p>
      <div className="wrap">
        <h2 id="final-h" className="rv split"><Words text={diagnostic.heading} /></h2>
        <p className="final-lede rv">{diagnostic.body}</p>
        <WaLink message={messages.diagnostic} where="final" icon={false} className="big rv"><WaIcon /> {diagnostic.cta}</WaLink>
        <a className="more rv" href="./book/" onClick={(e) => wipeTo(e, "./book/", maths.bg)}>{diagnostic.more} <span aria-hidden="true">→</span></a>
        <WaLink message={messages.student} where="final-student" className="stu rv">{diagnostic.student}</WaLink>
        <Footer onPrivacy={onPrivacy} />
      </div>
    </section>
  )
}

/** Footer shared by every page. `base` is the path back to the site root. */
export function Footer({ onPrivacy, base = "./" }) {
  return (
    <footer className="foot">
      <div className="foot-brand">
        <a className="foot-logo" href={base}>{brand.name}</a>
        <p>{footer.blurb}</p>
        <p>Online, or at home {brand.area}.</p>
      </div>
      <nav className="foot-col" aria-label="Subjects">
        <h3>Subjects</h3>
        {subjects.map((s) => {
          const href = `${base}${subjectPages[s.name].slug}/`
          return <a key={s.name} href={href} onClick={(e) => wipeTo(e, href, s.bg)}><i style={{ background: s.bg }} aria-hidden="true" />{s.name}</a>
        })}
      </nav>
      <div className="foot-col">
        <h3>Contact</h3>
        <WaLink message={messages.diagnostic} where="footer" className="">WhatsApp {brand.phoneDisplay}</WaLink>
        <a href={`mailto:${brand.email}`}>{brand.email}</a>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} {brand.name}, Nairobi</span>
        <button type="button" onClick={onPrivacy}>Privacy</button>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }) }}>{footer.top} ↑</a>
      </div>
    </footer>
  )
}

export function PrivacyDialog({ open, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} onClose={onClose} data-lenis-prevent aria-labelledby="privacy-h" className="privacy">
      <h2 id="privacy-h">Privacy</h2>
      {privacy.map((p) => <p key={p}>{p}</p>)}
      <p>Contact: {brand.email}</p>
      <button type="button" onClick={onClose} className="big">Close</button>
    </dialog>
  )
}

/** On phones, a WhatsApp bar appears once the hero has scrolled away. */
export function MobileBar({ message = messages.diagnostic }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <div className={`mbar${show ? " on" : ""}`} inert={!show}>
      <WaLink message={message} where="mobile-bar" icon={false}><WaIcon /> Book a free diagnostic</WaLink>
    </div>
  )
}
