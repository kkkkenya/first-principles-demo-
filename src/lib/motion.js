// Desktop-only motion: GSAP, ScrollTrigger and Lenis load in their own chunks, so phones
// (native scroll, budget data) never download them. Phones get the same reveals from a
// tiny IntersectionObserver instead.
export const desktopMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Lenis smooth scrolling driven by the GSAP ticker, plus ScrollTrigger reveals. Returns cleanup. */
export async function startDesktopMotion() {
  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")])
  await import("lenis/dist/lenis.css")
  gsap.registerPlugin(ScrollTrigger)
  const lenis = new Lenis({ anchors: true, allowNestedScroll: true })
  lenis.on("scroll", ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // Reveals: each group rises in, staggered, once.
  const els = gsap.utils.toArray(".rv")
  gsap.set(els, { opacity: 0, y: 34 })
  const triggers = ScrollTrigger.batch(els, {
    start: "top 88%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.09, overwrite: true }),
  })
  // Corner cut-outs drift a little against the scroll.
  const drift = gsap.utils.toArray(".deco").map((d) =>
    gsap.to(d, { yPercent: -40, ease: "none", scrollTrigger: { trigger: d.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
  )
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => {
    triggers.forEach((t) => t.kill())
    drift.forEach((t) => t.scrollTrigger?.kill())
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}

/** Phones and reduced motion: show .rv elements as they come into view (or at once). */
export function startLightReveals() {
  const els = document.querySelectorAll(".rv")
  if (reduced() || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("on"))
    return () => {}
  }
  document.documentElement.classList.add("rv-on") // hide only once we know the observer will show them
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target) } }),
    { threshold: 0.12 }
  )
  els.forEach((el) => {
    const sib = [...el.parentElement.children].filter((c) => c.classList.contains("rv"))
    el.style.transitionDelay = sib.indexOf(el) * 80 + "ms"
    io.observe(el)
  })
  return () => io.disconnect()
}
