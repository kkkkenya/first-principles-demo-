import { useEffect, useRef, useState } from "react"
import { WaLink, WaIcon } from "./WaLink.jsx"
import { art, ink } from "../lib/art.js"
import { how, programmes, about, safety, faqs, diagnostic, privacy, messages, brand, subjects } from "../content.js"

const [maths, physics, chemistry] = subjects
const tone = (s) => ({ "--bg": s.bg, "--sh": s.shade })

/** A floating cut-out in a section corner. */
function Deco({ name, shade, style }) {
  return <span className="deco" style={style} aria-hidden="true"><span className="bob" dangerouslySetInnerHTML={{ __html: art[name](shade) }} /></span>
}

export function How() {
  return (
    <section id="how" className="sec" style={tone(maths)} aria-labelledby="how-h">
      <Deco name="setsq" shade={maths.shade} style={{ right: "6%", top: "12%", width: 150 }} />
      <div className="wrap">
        <p className="kick rv">{how.kicker}</p>
        <h2 id="how-h" className="rv">{how.heading}</h2>
        <ol className="steps">
          {how.steps.map((s, i) => (
            <li key={s.title} className="rv">
              <b aria-hidden="true">0{i + 1}</b>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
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
        <h2 id="prog-h" className="rv">{programmes.heading}</h2>
        <p className="cap rv">{programmes.capacity}</p>
        <ul className="cards">
          {programmes.items.map((p) => (
            <li key={p.id} className="card rv">
              <span className="card-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ink(art[p.art](physics.shade)) }} />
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

export function Team() {
  return (
    <section id="about" className="sec" style={tone(chemistry)} aria-labelledby="about-h">
      <Deco name="atom" shade={chemistry.shade} style={{ right: "5%", top: "14%", width: 130 }} />
      <div className="wrap">
        <p className="kick rv">{about.kicker}</p>
        <h2 id="about-h" className="rv">{about.heading}</h2>
        <ul className="team">
          {about.team.map((t, i) => (
            <li key={i} className={`rv${t.placeholder ? " ph" : ""}`}>
              <span className="av" aria-hidden="true">{t.placeholder ? "?" : t.name[0]}</span>
              <h3>{t.name}</h3>
              <p>{t.subjects}</p>
              <small>{t.detail}</small>
            </li>
          ))}
        </ul>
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
        <h2 id="q-h" className="rv">Before you book.</h2>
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

export function Final({ onPrivacy }) {
  return (
    <section className="sec final" style={tone(maths)} aria-labelledby="final-h">
      <p className="ghost" aria-hidden="true">{diagnostic.ghost}</p>
      <div className="wrap">
        <h2 id="final-h" className="rv">{diagnostic.heading}</h2>
        <p className="rv">{diagnostic.body}</p>
        <WaLink message={messages.diagnostic} where="final" icon={false} className="big rv"><WaIcon /> {diagnostic.cta}</WaLink>
        <WaLink message={messages.student} where="final-student" className="stu rv">{diagnostic.student}</WaLink>
        <footer className="foot">
          <span>First Principles, Nairobi</span>
          <span>Online, or at home {brand.area}</span>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <WaLink message={messages.diagnostic} where="footer" className="">WhatsApp {brand.phoneDisplay}</WaLink>
          <button type="button" onClick={onPrivacy}>Privacy</button>
        </footer>
      </div>
    </section>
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
export function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <div className={`mbar${show ? " on" : ""}`} inert={!show}>
      <WaLink message={messages.diagnostic} where="mobile-bar" icon={false}><WaIcon /> Book a free diagnostic</WaLink>
    </div>
  )
}
