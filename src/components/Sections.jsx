import { Fragment, useEffect, useRef, useState } from "react"
import { WaLink, WaIcon } from "./WaLink.jsx"
import { art, ink, stepArt } from "../lib/art.js"
import { wipeTo } from "../lib/wipe.js"
import { how, programmes, about, safety, faqs, diagnostic, privacy, messages, brand, subjects, subjectPages } from "../content.js"

const [maths, physics, chemistry] = subjects
const tone = (s) => ({ "--bg": s.bg, "--sh": s.shade })

/** A heading split into words so desktop motion can lift them one by one. Reads as plain text. */
export function Words({ text }) {
  // The space sits between the masks: inside an inline-block it would be trimmed away.
  return text.split(" ").map((w, i, all) => (
    <Fragment key={i}><span className="wd"><span>{w}</span></span>{i < all.length - 1 ? " " : ""}</Fragment>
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

export function Team() {
  return (
    <section id="about" className="sec" style={tone(chemistry)} aria-labelledby="about-h">
      <Deco name="atom" shade={chemistry.shade} style={{ right: "5%", top: "14%", width: 130 }} />
      <div className="wrap">
        <p className="kick rv">{about.kicker}</p>
        <h2 id="about-h" className="rv split"><Words text={about.heading} /></h2>
        <ul className="team">
          {about.team.map((t, i) => (
            <li key={i} className={`rv${t.placeholder ? " ph" : ""}`}>
              <span className="avwrap pop" aria-hidden="true">
                <svg className="av-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" /></svg>
                <span className="av"><span className="av-letter">{t.placeholder ? "?" : t.name[0]}</span></span>
                {!t.placeholder && (
                  // The subjects this tutor teaches circle them, staying upright as they go.
                  <span className="av-orbit">
                    {["compass", "magnet", "flask"].map((n, k) => (
                      <span key={n} className="av-sat" style={{ "--a": `${k * 120}deg` }}>
                        <span dangerouslySetInnerHTML={{ __html: ink(art[n](chemistry.shade)) }} />
                      </span>
                    ))}
                  </span>
                )}
              </span>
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

export function Final({ onPrivacy }) {
  return (
    <section className="sec final" style={tone(maths)} aria-labelledby="final-h">
      <p className="ghost" data-drift aria-hidden="true">{diagnostic.ghost}</p>
      <div className="wrap">
        <h2 id="final-h" className="rv split"><Words text={diagnostic.heading} /></h2>
        <p className="rv">{diagnostic.body}</p>
        <WaLink message={messages.diagnostic} where="final" icon={false} className="big rv"><WaIcon /> {diagnostic.cta}</WaLink>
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
      <nav className="foot-subjects" aria-label="Subjects">
        {subjects.map((s) => {
          const href = `${base}${subjectPages[s.name].slug}/`
          return <a key={s.name} href={href} onClick={(e) => wipeTo(e, href, s.bg)}>{s.name}</a>
        })}
      </nav>
      <span>First Principles, Nairobi</span>
      <span>Online, or at home {brand.area}</span>
      <a href={`mailto:${brand.email}`}>{brand.email}</a>
      <WaLink message={messages.diagnostic} where="footer" className="">WhatsApp {brand.phoneDisplay}</WaLink>
      <button type="button" onClick={onPrivacy}>Privacy</button>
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
