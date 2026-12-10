import { useEffect, useRef, useState } from "react"
import { WaLink, WaIcon } from "./WaLink.jsx"
import { Tick } from "./Hero.jsx"
import { programmes, diagnostic, safety, about, faqs, privacy, messages, brand } from "../content.js"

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
    <section id="programmes" className="chapter py-9 sm:py-12 lg:py-16" aria-labelledby="prog-h">
      <div className="wide flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 id="prog-h">{programmes.heading}</h2>
        <p className="ui text-sm font-semibold text-pen">{programmes.capacity}</p>
      </div>
      <ul className="ui wide mt-8 grid gap-6 md:grid-cols-3">
        {programmes.items.map((p) => (
          <li key={p.id} className="flex flex-col border-t-2 border-ink pt-4">
            <p className="text-[1.1rem] font-bold">{p.name}</p>
            <p className="text-sm text-muted">{p.who}</p>
            <p className="mt-2 font-serif text-[1.02rem] leading-snug text-ink/85">{p.body}</p>
            <div className="mt-3 text-[0.95rem]"><PriceLines p={p} /></div>
            {p.terms && <p className="mt-2 text-[0.8rem] leading-snug text-muted">{p.terms}</p>}
            <WaLink message={messages[p.message]} where={`programme-${p.id}`} className="link mt-3 self-start py-1 text-[0.95rem]">{p.cta}</WaLink>
          </li>
        ))}
      </ul>
      <p className="wide mt-6 text-[1rem] text-ink/75">{programmes.fit}</p>
    </section>
  )
}

/** Placeholder avatar until real photos arrive. */
function Avatar({ name }) {
  return (
    <div className="graph flex h-16 w-16 shrink-0 items-end justify-center overflow-hidden rounded-full border border-dashed border-muted/50">
      <svg viewBox="0 0 100 100" className="w-3/4" aria-hidden="true">
        <circle cx="50" cy="40" r="18" fill="#dfe2e8" />
        <path d="M12 100 C 14 72, 34 64, 50 64 C 66 64, 86 72, 88 100 Z" fill="#dfe2e8" />
      </svg>
      <span className="sr-only">Photo of {name} to come</span>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="chapter py-9 sm:py-12 lg:py-16" aria-labelledby="about-h">
      <div className="wide">
        <h2 id="about-h">{about.heading}</h2>
        <p className="mt-3 text-ink/85">{about.lead}</p>
      </div>
      <ul className="wide mt-8 grid gap-6 sm:grid-cols-3">
        {about.team.map((t, i) => (
          <li key={i} className="flex items-center gap-4">
            <Avatar name={t.name} />
            <div className="ui">
              <p className="font-serif text-[1.15rem] font-medium">{t.name}</p>
              <p className="text-sm font-semibold text-pen">{t.subjects}</p>
              <p className="text-[0.85rem] text-muted">{t.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="wide mt-8 max-w-[44rem] text-ink/85">{about.story}</p>
    </section>
  )
}

export function Questions() {
  const items = [
    {
      q: safety.heading,
      a: (
        <ul className="space-y-2">
          {safety.items.map((it) => (
            <li key={it} className="flex gap-3">
              <Tick className="mt-1 h-4 w-5 shrink-0" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      ),
    },
    ...faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> })),
  ]
  return (
    <section id="questions" className="chapter py-9 sm:py-12 lg:py-16" aria-labelledby="q-h">
      <h2 id="q-h" className="wide">Questions</h2>
      <div className="wide mt-6 divide-y divide-rule border-y border-rule">
        {items.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex items-baseline justify-between gap-4 py-1">
              <span className="text-[1.12rem]">{f.q}</span>
              <span className="ui text-xl leading-none text-pen transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <div className="mt-3 max-w-[44rem] text-ink/85">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Diagnostic() {
  return (
    <section className="chapter pb-16 pt-8 lg:pb-20" aria-labelledby="final-h">
      <div className="wide grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,24rem)]">
        <div className="boxed !border-l-pen">
          <h2 id="final-h">{diagnostic.heading}</h2>
          <p className="mt-3 max-w-[40rem] text-ink/85">{diagnostic.body}</p>
          <WaLink message={messages.diagnostic} where="final" className="btn mt-6">Book the free diagnostic</WaLink>
          <p className="mt-5">
            <WaLink message={messages.student} where="final-student" className="link ui text-[0.95rem] font-medium">{diagnostic.student}</WaLink>
          </p>
        </div>
        <div className="graph relative rotate-[0.6deg] rounded-[3px] border border-graph p-5 shadow-[0_14px_30px_-18px_rgb(0_0_0/0.35)]" aria-label="Sample diagnostic note">
          <p className="ui absolute right-4 top-3 rotate-[5deg] rounded-sm border-2 border-pen px-2 text-xs font-bold text-pen">Sample</p>
          <p className="ui font-bold">{diagnostic.sample.title}</p>
          <dl className="mt-3 space-y-2">
            {diagnostic.sample.rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[4.5rem_1fr] gap-3">
                <dt className="ui pt-0.5 text-sm font-semibold text-muted">{r.k}</dt>
                <dd className="font-hand text-[1.05rem] leading-snug text-biro">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function Footer({ onPrivacy }) {
  return (
    <footer className="chapter ui">
      <div className="wide flex flex-col gap-3 border-t border-rule pb-28 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:pb-8">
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
