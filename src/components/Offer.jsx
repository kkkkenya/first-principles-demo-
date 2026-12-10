import { useEffect, useRef, useState } from "react"
import { WaLink, WaIcon } from "./WaLink.jsx"
import { Marked } from "./Marked.jsx"
import { Tick } from "./Hero.jsx"
import { programmes, diagnostic, safety, about, faqs, finalCta, privacy, messages, brand } from "../content.js"

// Footnote marks for programmes that carry terms.
const marks = ["*", "†", "‡"]
const withNotes = programmes.items.filter((p) => p.terms)
const mark = (p) => marks[withNotes.indexOf(p)]

function PriceLines({ p }) {
  return (
    <ul className="space-y-1">
      {p.prices.map((pr) => (
        <li key={pr.label} className="flex justify-between gap-4">
          <span className="text-muted">{pr.label}</span>
          <span className="price">{pr.price}</span>
        </li>
      ))}
    </ul>
  )
}

export function Programmes() {
  return (
    <section id="programmes" className="chapter py-16 lg:py-24" aria-labelledby="prog-h">
      <p className="num" aria-hidden="true">7</p>
      <h2 id="prog-h" className="main">{programmes.heading}</h2>
      <p className="side note mt-4 lg:mt-3">{programmes.capacity}</p>

      <figure className="wide mt-10">
        <figcaption className="caption mb-3"><b>Table 7.1</b> Programmes, who they're for, and what they cost.</figcaption>

        {/* Wide screens: a real table. */}
        <table className="tbl hidden md:table">
          <thead>
            <tr><th className="w-[30%]">Programme</th><th>What it is</th><th className="w-[30%]">Price</th></tr>
          </thead>
          <tbody>
            {programmes.items.map((p) => (
              <tr key={p.id}>
                <td>
                  <p className="text-[1.1rem] font-bold">{p.name}{mark(p) && <sup className="text-pen">{mark(p)}</sup>}</p>
                  <p className="text-muted">{p.who}</p>
                  <WaLink message={messages[p.message]} where={`programme-${p.id}`} className="link mt-3 inline-block text-[0.95rem]">{p.cta}</WaLink>
                </td>
                <td className="font-serif text-[1.05rem] leading-relaxed">{p.body}</td>
                <td><PriceLines p={p} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Phones: the same rows, stacked. */}
        <div className="ui divide-y divide-rule border-y-2 border-ink md:hidden">
          {programmes.items.map((p) => (
            <div key={p.id} className="py-6">
              <p className="text-[1.15rem] font-bold">{p.name}{mark(p) && <sup className="text-pen">{mark(p)}</sup>}</p>
              <p className="text-muted">{p.who}</p>
              <p className="mt-3 font-serif text-[1.05rem] leading-relaxed">{p.body}</p>
              <div className="mt-4"><PriceLines p={p} /></div>
              <WaLink message={messages[p.message]} where={`programme-${p.id}-m`} className="link mt-4 inline-block">{p.cta}</WaLink>
            </div>
          ))}
        </div>

        <div className="ui mt-4 space-y-1.5 text-[0.88rem] text-muted">
          {withNotes.map((p) => <p key={p.id}><span className="text-pen">{mark(p)}</span> {p.name}: {p.terms}</p>)}
        </div>
      </figure>
      <p className="main mt-8 text-ink/85">{programmes.fit}</p>
    </section>
  )
}

export function Diagnostic() {
  return (
    <section className="chapter py-16 lg:py-24" aria-labelledby="diag-h">
      <p className="num" aria-hidden="true">8</p>
      <div className="main">
        <h2 id="diag-h">{diagnostic.heading}</h2>
        <p className="mt-5"><Marked text={diagnostic.body} /></p>
        <WaLink message={messages.diagnostic} where="diagnostic" className="btn mt-8">Book the free diagnostic</WaLink>
      </div>
      <figure className="main mt-12">
        <div className="graph relative rotate-[0.6deg] rounded-[3px] border border-graph p-6 shadow-[0_14px_30px_-18px_rgb(0_0_0/0.35)] sm:p-8">
          <p className="ui absolute right-5 top-4 rotate-[5deg] rounded-sm border-2 border-pen px-2 text-xs font-bold text-pen">Sample</p>
          <p className="ui font-bold">{diagnostic.sample.title}</p>
          <dl className="mt-5 space-y-4">
            {diagnostic.sample.rows.map((r) => (
              <div key={r.k} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                <dt className="ui text-sm font-semibold text-muted sm:pt-1">{r.k}</dt>
                <dd className="font-hand text-[1.15rem] leading-snug text-biro">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figcaption className="caption mt-3"><b>Figure 8.1</b> What a parent receives after the diagnostic.</figcaption>
      </figure>
    </section>
  )
}

export function Safety() {
  return (
    <section className="chapter py-16 lg:py-24" aria-labelledby="safe-h">
      <p className="num" aria-hidden="true">9</p>
      <div className="main">
        <h2 id="safe-h">{safety.heading}</h2>
        <ul className="mt-8 space-y-4">
          {safety.items.map((it) => (
            <li key={it} className="flex gap-4">
              <Tick className="mt-1 h-5 w-6 shrink-0" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Placeholder portrait until real photos arrive. */
function Portrait({ name }) {
  return (
    <div className="graph flex aspect-[4/5] w-full max-w-[12rem] items-end justify-center overflow-hidden rounded-[3px] border border-dashed border-muted/50">
      <svg viewBox="0 0 100 100" className="w-3/4" aria-hidden="true">
        <circle cx="50" cy="38" r="17" fill="#dfe2e8" />
        <path d="M14 100 C 16 72, 34 62, 50 62 C 66 62, 84 72, 86 100 Z" fill="#dfe2e8" />
      </svg>
      <span className="sr-only">Photo of {name} to come</span>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="chapter py-16 lg:py-24" aria-labelledby="about-h">
      <p className="num" aria-hidden="true">10</p>
      <div className="main">
        <h2 id="about-h">{about.heading}</h2>
        <p className="mt-4 text-ink/85">{about.lead}</p>
      </div>
      <figure className="wide mt-10">
        <ul className="grid gap-8 sm:grid-cols-3">
          {about.team.map((t, i) => (
            <li key={i}>
              <Portrait name={t.name} />
              <p className="mt-4 text-[1.2rem] font-medium">{t.name}</p>
              <p className="ui text-sm font-semibold text-pen">{t.subjects}</p>
              <p className="ui mt-1 text-[0.92rem] text-muted">{t.detail}</p>
            </li>
          ))}
        </ul>
        <figcaption className="caption mt-4"><b>Figure 10.1</b> The team. Photos to come.</figcaption>
      </figure>
      <p className="main mt-10"><Marked text={about.story} /></p>
    </section>
  )
}

export function Exercises() {
  return (
    <section id="exercises" className="chapter py-16 lg:py-24" aria-labelledby="ex-h">
      <p className="num" aria-hidden="true">11</p>
      <div className="main">
        <h2 id="ex-h">Exercises</h2>
        <p className="mt-4 text-ink/85">Questions parents ask, with answers.</p>
        <div className="mt-8 divide-y divide-rule border-y border-rule">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-5">
              <summary className="flex items-baseline gap-4">
                <span className="ui w-10 shrink-0 text-sm font-bold text-pen">11.{i + 1}</span>
                <span className="flex-1 text-[1.15rem]">{f.q}</span>
                <span className="ui text-sm text-muted group-open:hidden">Answer</span>
              </summary>
              <p className="mt-3 pl-14 text-ink/85"><em>Answer.</em> {f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Summary() {
  return (
    <section className="chapter pb-24 pt-8" aria-labelledby="final-h">
      <div className="main boxed !border-l-pen">
        <p className="ui text-sm font-bold text-pen">Summary</p>
        <h2 id="final-h" className="mt-2">{finalCta.heading}</h2>
        <p className="mt-4 text-ink/85">{finalCta.body}</p>
        <WaLink message={messages.diagnostic} where="final" className="btn mt-8">Book the free diagnostic</WaLink>
        <p className="mt-6">
          <WaLink message={messages.student} where="final-student" className="link font-medium">{finalCta.student}</WaLink>
        </p>
      </div>
    </section>
  )
}

export function Footer({ onPrivacy }) {
  return (
    <footer className="chapter ui">
      <div className="wide flex flex-col gap-3 border-t border-rule pb-28 pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:pb-10">
        <p className="font-bold text-ink">First Principles, Nairobi</p>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <a className="inline-block py-2 hover:text-ink" href={`mailto:${brand.email}`}>{brand.email}</a>
          <WaLink message={messages.diagnostic} where="footer" className="inline-block py-2 hover:text-ink">WhatsApp {brand.phoneDisplay}</WaLink>
          <button type="button" onClick={onPrivacy} className="py-2 text-left underline underline-offset-4 hover:text-ink">Privacy</button>
        </div>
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
    <dialog ref={ref} onClose={onClose} data-lenis-prevent aria-labelledby="privacy-h" className="m-auto max-h-[85svh] w-[min(40rem,calc(100%-2rem))] rounded-[4px] bg-paper p-0 text-ink">
      <div className="p-7 sm:p-9">
        <h2 id="privacy-h" className="!text-3xl">Privacy</h2>
        <div className="mt-5 space-y-3 text-[1.05rem]">
          {privacy.map((p) => <p key={p}>{p}</p>)}
          <p>Contact: {brand.email}</p>
        </div>
        <button type="button" onClick={onClose} className="btn mt-7">Close</button>
      </div>
    </dialog>
  )
}

/** On phones, a WhatsApp bar appears once the hero button has scrolled away. */
export function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 transition-[transform,opacity] duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`} inert={!show}>
      <WaLink message={messages.diagnostic} where="mobile-bar" icon={false} className="ui flex items-center justify-center gap-2 rounded-[4px] bg-ink px-4 py-3.5 font-bold text-white shadow-lg">
        <WaIcon /> Book a free diagnostic
      </WaLink>
    </div>
  )
}
