// Desktop-only motion: ScrollTrigger, Lenis and the headline reveal load in their own chunk,
// so phones (native scroll, no pinned sections) never download them.
export const desktopMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 900px) and (min-height: 700px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches

let loading
export function loadScrollTrigger() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger)
    return { gsap, ScrollTrigger }
  })
  return loading
}

export async function startSmoothScroll() {
  const [{ gsap, ScrollTrigger }, { default: Lenis }] = await Promise.all([loadScrollTrigger(), import("lenis")])
  await import("lenis/dist/lenis.css")
  const lenis = new Lenis({ anchors: true, allowNestedScroll: true })
  lenis.on("scroll", ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  const refresh = () => ScrollTrigger.refresh()
  document.fonts?.ready.then(refresh)
  document.fonts?.addEventListener("loadingdone", refresh)
  return () => {
    document.fonts?.removeEventListener("loadingdone", refresh)
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
