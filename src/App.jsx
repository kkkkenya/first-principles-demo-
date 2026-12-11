import { useEffect, useState } from "react"
import { desktopMotion, startDesktopMotion, startLightReveals } from "./lib/motion.js"
import { Hero } from "./components/Hero.jsx"
import { How, Programmes, Team, Questions, Final, PrivacyDialog, MobileBar } from "./components/Sections.jsx"

/** Desktop with a mouse: Lenis + GSAP ScrollTrigger. Phones and reduced motion: light reveals. */
function useMotion() {
  useEffect(() => {
    if (!desktopMotion()) return startLightReveals()
    let stop
    let cancelled = false
    startDesktopMotion().then((s) => (cancelled ? s() : (stop = s)))
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])
}

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  useMotion()

  return (
    <div className="page">
      <Hero />
      <main>
        <How />
        <Programmes />
        <Team />
        <Questions />
        <Final onPrivacy={() => setPrivacyOpen(true)} />
      </main>
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <MobileBar />
    </div>
  )
}
