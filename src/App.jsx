import { useEffect, useState } from "react"
import { desktopMotion, startSmoothScroll } from "./lib/motion.js"
import { Header, Hero } from "./components/Hero.jsx"
import { TwoWays, Method, Ladder, DeriveDrill } from "./components/Method.jsx"
import { Lithium } from "./components/Lithium.jsx"
import { Programmes, Diagnostic, Safety, About, Exercises, Summary, Footer, PrivacyDialog, MobileBar } from "./components/Offer.jsx"

/** Smooth scroll on desktop with a mouse or trackpad. Phones keep native touch scrolling. */
function useSmoothScroll() {
  useEffect(() => {
    if (!desktopMotion()) return
    let stop
    let cancelled = false
    startSmoothScroll().then((s) => (cancelled ? s() : (stop = s)))
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])
}

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  useSmoothScroll()

  return (
    <div id="top" className="page overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <TwoWays />
        <Lithium />
        <Method />
        <Ladder />
        <DeriveDrill />
        <Programmes />
        <Diagnostic />
        <Safety />
        <About />
        <Exercises />
        <Summary />
      </main>
      <Footer onPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <MobileBar />
    </div>
  )
}
