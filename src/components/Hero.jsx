import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { WaLink } from "./WaLink.jsx"
import { Magnetic } from "./Fx.jsx"
import { art, ratio, ink, scenes } from "../lib/art.js"
import { hero, subjects, messages, subjectPages } from "../content.js"
import { desktopMotion } from "../lib/motion.js"
import { wipeTo } from "../lib/wipe.js"

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
const px = (n) => `calc(${n} * var(--u))`

/** One drawing, absolutely placed on the 1440 × 900 frame. */
export function Piece({ name, x, y, w, r = 0, shade, front = false, bob = 0 }) {
  const svg = front ? ink(art[name](shade)) : art[name](shade)
  const style = { left: px(x), top: px(y), width: px(w), height: px(w * ratio[name]) }
  if (front) return <div className="piece" style={style} dangerouslySetInnerHTML={{ __html: svg }} />
  // Durations and delays are spread by index so no two pieces bob in step (and renders stay pure).
  const inner = { "--r": `${r}deg`, "--d": `${(3.2 + ((bob * 0.61) % 1.8)).toFixed(2)}s`, "--dl": `-${((bob * 1.37) % 4).toFixed(2)}s` }
  return <div className="piece" style={style}><div className="bob" style={inner} dangerouslySetInnerHTML={{ __html: svg }} /></div>
}

export function Slide({ s, i }) {
  const sc = scenes[s.name]
  const [hn, hx, hy, hw] = sc.hero
  const layer = (l) => sc.pieces.filter((p) => p[5] === l).map(([n, x, y, w, r], k) => <Piece key={k} name={n} x={x} y={y} w={w} r={r} shade={s.shade} bob={i * 7 + k} />)
  return (
    <section className={i === 0 ? "slide cur" : "slide"} style={{ background: s.bg }} aria-roledescription="slide" aria-label={s.name} data-i={i}>
      <div className="frame">
        <div className="layer" data-k=".40"><p className="word" aria-hidden="true">{s.name}</p></div>
        <div className="layer" data-k=".30" aria-hidden="true">
          <i className="shadow" style={{ left: px(hx + hw / 2 - 170), top: px(700), width: px(340), height: px(30) }} />
          <i className="shadow" style={{ left: px(270), top: px(640), width: px(170), height: px(22) }} />
          <i className="shadow" style={{ left: px(1240), top: px(630), width: px(160), height: px(22) }} />
        </div>
        <div className="layer" data-k=".15" aria-hidden="true"><Piece name={hn} x={hx} y={hy} w={hw} shade={s.shade} front /></div>
        <div className="layer" data-k=".55" aria-hidden="true">{layer("f")}</div>
        <div className="layer corner" data-k=".75" aria-hidden="true">{layer("c")}</div>
      </div>
    </section>
  )
}

// The panel wipe's measured rhythm: slow start, a rush through the middle, a long soft settle.
const T = [0, 0.031, 0.134, 0.206, 0.278, 0.34, 0.412, 0.485, 0.546, 0.583, 0.62, 0.69, 0.79, 0.85, 0.93, 1]
const C = [0, 0.006, 0.012, 0.023, 0.047, 0.07, 0.105, 0.158, 0.246, 0.55, 0.825, 0.9, 0.94, 0.956, 0.975, 1]
function cover(t) {
  if (t >= 1) return 1
  let i = 0
  while (T[i + 1] < t) i++
  const k = (t - T[i]) / (T[i + 1] - T[i])
  return C[i] + (C[i + 1] - C[i]) * (3 * k * k - 2 * k * k * k)
}

export function fitStage(el) {
  if (!el) return
  const vw = el.clientWidth, vh = el.clientHeight
  const mobile = vw <= 820 || vh > vw
  const u = mobile ? Math.min(vw / 640, (vh - 230) / 620) : Math.min(vw / 1440, vh / 900)
  el.style.setProperty("--u", u + "px")
  el.style.setProperty("--fy", mobile ? "8px" : "0px")
  el.style.setProperty("--n", mobile ? "1px" : Math.max(0.6, Math.min(1.3, Math.min(vw / 1440, vh / 900))) + "px")
  // Every word is centred on the same cap line; long words shrink and tighten to fit.
  const visible = mobile ? Math.min(1440, vw / u) * 0.92 : 1330
  const g = document.createElement("canvas").getContext("2d")
  g.font = "700 100px Poppins"
  el.querySelectorAll(".word").forEach((w) => {
    const m = g.measureText(w.textContent)
    const ink100 = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
    let F = 430, ls = "0.005em"
    if ((ink100 * F) / 100 > visible) { ls = "-0.035em"; F = Math.min(430, ((mobile ? visible : 1400) / ink100) * 100) }
    w.style.fontSize = px(F)
    w.style.letterSpacing = ls
    w.style.top = px(403.5 + (0.698 * F) / 2 - 0.85 * F)
  })
}

/** Desktop only: the layers of the visible slide lean toward the cursor, deeper layers more. */
export function useParallax(root) {
  useEffect(() => {
    const el = root.current
    if (!el || !desktopMotion()) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const move = (e) => {
      const r = el.getBoundingClientRect()
      tx = (e.clientX - r.left) / r.width - 0.5
      ty = (e.clientY - r.top) / r.height - 0.5
      if (!raf) raf = requestAnimationFrame(step)
    }
    const step = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.querySelectorAll(".slide.cur .layer").forEach((l) => {
        const k = +l.dataset.k
        l.style.translate = `${(-x * k * 60).toFixed(1)}px ${(-y * k * 36).toFixed(1)}px`
      })
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0
    }
    el.addEventListener("pointermove", move)
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf) }
  }, [])
}

export function Hero() {
  const root = useRef(null)
  const tabsRef = useRef(null)
  const line = useRef(null)
  const cur = useRef(0)
  const busy = useRef(false)
  const lastPoke = useRef(-1e9)
  const [active, setActive] = useState(0)

  const frameW = () => 1440 * parseFloat(getComputedStyle(root.current).getPropertyValue("--u"))
  const slides = () => [...root.current.querySelectorAll(".slide")]

  function placeLine(i) {
    const b = tabsRef.current?.querySelectorAll("button")[i]
    if (!b || !line.current) return
    line.current.style.width = b.offsetWidth + "px"
    line.current.style.transform = `translateX(${b.offsetLeft}px)`
  }

  function layout() {
    fitStage(root.current)
    placeLine(cur.current)
  }

  function go(next, dir) {
    if (busy.current || next === cur.current) return
    const all = slides(), A = all[cur.current], B = all[next]
    cur.current = next
    setActive(next)
    placeLine(next)
    if (reduced()) {
      A.classList.remove("cur")
      B.classList.add("cur")
      return
    }
    busy.current = true
    B.style.visibility = "visible"
    B.style.zIndex = 1
    A.style.zIndex = 2
    const fw = frameW()
    const La = [...A.querySelectorAll(".layer")], Lb = [...B.querySelectorAll(".layer")]
    const t0 = performance.now()
    const step = (now) => {
      const t = (now - t0) / 970, c = cover(Math.min(1, t))
      if (t <= 1) {
        A.style.clipPath = dir > 0 ? `inset(0 ${c * 100}% 0 0)` : `inset(0 0 0 ${c * 100}%)`
        La.forEach((l) => (l.style.transform = `translateX(${-dir * c * 0.14 * fw}px)`))
      } else A.style.visibility = "hidden"
      let k = Math.min(1, Math.max(0, (t - 0.5) / 0.42))
      k = 1 - (1 - k) * (1 - k)
      Lb.forEach((l) => (l.style.transform = `translateX(${dir * (1 - k) * +l.dataset.k * fw}px)`))
      if (t < 1 || k < 1) requestAnimationFrame(step)
      else {
        A.classList.remove("cur")
        A.style.clipPath = A.style.visibility = A.style.zIndex = ""
        La.forEach((l) => (l.style.transform = ""))
        B.classList.add("cur")
        B.style.visibility = B.style.zIndex = ""
        busy.current = false
      }
    }
    requestAnimationFrame(step)
  }
  const n = subjects.length
  const next = () => go((cur.current + 1) % n, 1)
  const prev = () => go((cur.current + n - 1) % n, -1)
  const poke = () => (lastPoke.current = performance.now())

  useLayoutEffect(() => {
    layout()
    const onResize = () => layout()
    addEventListener("resize", onResize)
    return () => removeEventListener("resize", onResize)
  }, [])

  useEffect(() => {
    const el = root.current
    let visible = true, sx = 0, sy = 0, cancelled = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    const timer = setInterval(() => {
      if (visible && !document.hidden && performance.now() - lastPoke.current > 6000) next()
    }, 3400)
    const onKey = (e) => {
      if (!visible || e.target.closest?.("input,textarea,dialog")) return
      if (e.key === "ArrowRight") { poke(); next() }
      if (e.key === "ArrowLeft") { poke(); prev() }
    }
    const down = (e) => { sx = e.clientX; sy = e.clientY }
    const up = (e) => {
      const dx = e.clientX - sx, dy = e.clientY - sy
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { poke(); dx < 0 ? next() : prev() }
    }
    addEventListener("keydown", onKey)
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointerup", up)
    // Re-measure once Poppins has loaded, then play the opening.
    ;(document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return
      layout()
      if (reduced()) return
      const fw = frameW(), ease = "cubic-bezier(0.22,0.8,0.3,1)"
      el.querySelectorAll(".slide.cur .layer").forEach((l) =>
        l.animate([{ transform: `translateX(${+l.dataset.k * fw}px)` }, { transform: "none" }], { duration: 900, easing: ease })
      )
      el.querySelectorAll(".rise").forEach((r, i) =>
        r.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 1000, delay: 250 + i * 80, easing: ease, fill: "backwards" })
      )
    })
    return () => {
      cancelled = true
      io.disconnect()
      clearInterval(timer)
      removeEventListener("keydown", onKey)
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointerup", up)
    }
  }, [])

  useParallax(root)
  const s = subjects[active]
  const page = subjectPages[s.name]
  return (
    <header id="top" ref={root} className="hero" style={{ background: s.bg }} aria-roledescription="carousel" aria-label="Subjects">
      <div className="stage">
        {subjects.map((sub, i) => (
          <Slide key={sub.name} s={sub} i={i} />
        ))}
      </div>
      <div className="hero-ui">
        <div className="head">
          <a className="logo rise" href="#top">First Principles</a>
          <div className="tabs rise" ref={tabsRef} role="tablist" aria-label="Subjects">
            {subjects.map((sub, i) => (
              <button key={sub.name} role="tab" aria-selected={i === active} onClick={() => { poke(); go(i, i > cur.current ? 1 : -1) }}>
                {sub.name}
              </button>
            ))}
            <span className="uline" ref={line} aria-hidden="true" />
          </div>
          <nav className="acct rise" aria-label="Sections">
            <a href="#programmes">Prices</a>
            <a href="#about">Team</a>
            <a href="#questions">Questions</a>
          </nav>
        </div>
        <div className="intro rise">
          <h1 id="hero-h">{hero.headlineStart} {hero.headlineEnd}</h1>
          <p aria-live="polite">{s.line}</p>
          <a className="explore" href={`./${page.slug}/`} onClick={(e) => wipeTo(e, `./${page.slug}/`, s.bg)}>
            Explore {s.name} topics <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="hero-price rise"><b>{hero.price}</b>{hero.priceNote}</p>
        <button className="arrow prev rise" aria-label="Previous subject" onClick={() => { poke(); prev() }}>
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M24 14H4 M12 6l-8 8 8 8" /></svg>
        </button>
        <div className="book rise">
          <Magnetic>
            <WaLink message={messages.diagnostic} where="hero" icon={false} className="book-link">{hero.cta.toUpperCase()}</WaLink>
          </Magnetic>
        </div>
        <button className="arrow next rise" aria-label="Next subject" onClick={() => { poke(); next() }}>
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14h20 M16 6l8 8-8 8" /></svg>
        </button>
      </div>
    </header>
  )
}
