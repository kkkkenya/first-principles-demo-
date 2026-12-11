import { useEffect } from "react"
import { desktopMotion, startDesktopMotion, startLightReveals } from "./motion.js"

/** Desktop with a mouse: Lenis + GSAP ScrollTrigger. Phones and reduced motion: light reveals. */
export function useMotion() {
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
