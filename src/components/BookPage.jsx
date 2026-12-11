import { useState } from "react"
import { WaLink } from "./WaLink.jsx"
import { Words, BookSteps, Facts, Footer, PrivacyDialog, MobileBar } from "./Sections.jsx"
import { art, ink } from "../lib/art.js"
import { wipeTo } from "../lib/wipe.js"
import { useMotion } from "../lib/useMotion.js"
import { subjects, subjectPages, diagnostic, messages } from "../content.js"

const [maths] = subjects
const icon = { Maths: "compass", Physics: "magnet", Chemistry: "flask", Biology: "microscope" }

/** /book/: how the free diagnostic works, the message to send, and a way into each subject. */
export default function BookPage() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  useMotion()

  return (
    <div className="page book-page">
      <header id="top" className="book-top" style={{ background: maths.bg }}>
        <a className="logo" href="../" onClick={(e) => wipeTo(e, "../", maths.bg)}>First Principles</a>
        <a className="book-back" href="../" onClick={(e) => wipeTo(e, "../", maths.bg)}><span aria-hidden="true">←</span> Home</a>
      </header>
      <main>
        <section id="book" className="sec final book-main" style={{ "--bg": maths.bg, "--sh": maths.shade }} aria-labelledby="final-h">
          <div className="wrap">
            <h1 id="final-h" className="rv split"><Words text={diagnostic.pageTitle} /></h1>
            <p className="final-lede rv">{diagnostic.pageLede} {diagnostic.body}</p>
            <Facts />
            <BookSteps />
            <WaLink message={messages.student} where="book-student" className="stu rv">{diagnostic.student}</WaLink>
          </div>
        </section>

        <section className="sec book-subjects" style={{ "--bg": maths.shade }} aria-labelledby="bs-h">
          <div className="wrap">
            <h2 id="bs-h" className="rv split"><Words text={diagnostic.subjectsHeading} /></h2>
            <ul className="subject-tiles">
              {subjects.map((s) => {
                const href = `../${subjectPages[s.name].slug}/`
                return (
                  <li key={s.name} className="rv">
                    <a href={href} style={{ background: s.bg, "--sh": s.shade }} onClick={(e) => wipeTo(e, href, s.bg)}>
                      <span className="tile-art pop" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ink(art[icon[s.name]](s.shade)) }} />
                      <b>{s.name} <span aria-hidden="true">→</span></b>
                      <small>{s.line}</small>
                    </a>
                  </li>
                )
              })}
            </ul>
            <Footer onPrivacy={() => setPrivacyOpen(true)} base="../" />
          </div>
        </section>
      </main>
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <MobileBar />
    </div>
  )
}
