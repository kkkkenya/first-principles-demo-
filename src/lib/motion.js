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

  const ease = "expo.out"
  // Headings rise word by word out of a mask.
  const words = gsap.utils.toArray(".rv.split").map((h) =>
    gsap.from(h.querySelectorAll(".wd > span"), { yPercent: 115, rotate: 4, duration: 1, ease, stagger: 0.06, scrollTrigger: { trigger: h, start: "top 90%", once: true } })
  )
  // Big step numbers slide up through their own line.
  const nums = gsap.utils.toArray(".mask > span").map((n, i) =>
    gsap.from(n, { yPercent: 100, duration: 0.9, ease, delay: (i % 4) * 0.08, scrollTrigger: { trigger: n.parentElement, start: "top 92%", once: true } })
  )
  // Paper instruments and avatars pop onto their cards like stickers.
  const pops = ScrollTrigger.batch(".pop", {
    start: "top 92%",
    once: true,
    onEnter: (b) => gsap.fromTo(b, { scale: 0, rotate: -28 }, { scale: 1, rotate: 0, duration: 0.9, ease: "back.out(2.2)", stagger: 0.1, delay: 0.2 }),
  })
  gsap.set(".pop", { scale: 0 })
  // Topic chips drop in one after another.
  const chips = ScrollTrigger.batch(".chip", {
    start: "top 94%",
    once: true,
    onEnter: (b) => gsap.fromTo(b, { y: 24, opacity: 0, rotate: () => gsap.utils.random(-8, 8) }, { y: 0, opacity: 1, rotate: 0, duration: 0.7, ease: "back.out(1.8)", stagger: 0.035 }),
  })
  gsap.set(".chip", { opacity: 0 })
  // The giant ghost word slides sideways as you scroll past it.
  const ghosts = gsap.utils.toArray("[data-drift]").map((g) =>
    gsap.fromTo(g, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: g.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
  )

  // How it works: a pencil draws the trail through the four cards as the section scrolls by.
  let trail
  const ink = document.querySelector(".trail-ink"), pencil = document.querySelector(".pencil")
  if (ink && pencil) {
    const { MotionPathPlugin } = await import("gsap/MotionPathPlugin")
    gsap.registerPlugin(MotionPathPlugin)
    trail = gsap.timeline({ scrollTrigger: { trigger: ".trail", start: "top 80%", end: "bottom 45%", scrub: 0.8 } })
      .fromTo(ink, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none" }, 0)
      .fromTo(pencil, { opacity: 1 }, { opacity: 1, ease: "none", motionPath: { path: ink, align: ink, alignOrigin: [0, 0.5], autoRotate: 180 } }, 0)
  }

  // Reveals: each group rises in, staggered, once (split headings animate their words instead).
  // Tutors: one at a time, the circle pops and its note slides out to the side.
  let team
  const tutors = gsap.utils.toArray(".tutor")
  if (tutors.length) {
    gsap.set(tutors, { opacity: 0, x: -60 })
    team = gsap.timeline({ scrollTrigger: { trigger: ".team", start: "top 80%", once: true } })
    tutors.forEach((t, i) => {
      const at = i * 0.55
      team.to(t, { opacity: 1, x: 0, duration: 0.7, ease: "expo.out" }, at)
        .fromTo(t.querySelector(".av"), { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: 0.8, ease: "back.out(2)" }, at)
        .fromTo(t.querySelector(".tutor-note"), { clipPath: "inset(0 100% 0 0 round 18px)", x: -30 }, { clipPath: "inset(0 0% 0 0 round 18px)", x: 0, duration: 0.8, ease: "power3.out", clearProps: "clipPath" }, at + 0.25)
    })
  }

  const els = gsap.utils.toArray(".rv:not(.split):not(.tutor)")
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
    pops.forEach((t) => t.kill())
    chips.forEach((t) => t.kill())
    trail?.scrollTrigger?.kill()
    team?.scrollTrigger?.kill()
    ;[...words, ...nums, ...ghosts].forEach((t) => t.scrollTrigger?.kill())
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
