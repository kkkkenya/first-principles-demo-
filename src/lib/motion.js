// Desktop-only motion: GSAP and Lenis load in their own chunk, so phones
// (native scroll) never download them.
export const desktopMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches

/** Lenis smooth scrolling, driven by the GSAP ticker. Returns a cleanup function. */
export async function startSmoothScroll() {
  const [{ gsap }, { default: Lenis }] = await Promise.all([import("gsap"), import("lenis")])
  await import("lenis/dist/lenis.css")
  const lenis = new Lenis({ anchors: true, allowNestedScroll: true })
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
