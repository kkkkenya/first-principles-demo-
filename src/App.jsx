import { useState } from "react"
import { useMotion } from "./lib/useMotion.js"
import { Hero } from "./components/Hero.jsx"
import { How, Programmes, Team, Questions, Final, PrivacyDialog, MobileBar } from "./components/Sections.jsx"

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
