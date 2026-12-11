// Page-to-page transition: a panel in the destination's colour sweeps across, then the browser
// navigates. The next page opens on that same colour, so the change looks like one movement.
// Plain links still work without JS; reduced motion skips the sweep.

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches

export function wipeTo(e, href, color) {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced()) return
  e.preventDefault()
  const panel = document.createElement("div")
  panel.className = "wipe"
  panel.style.background = color
  document.body.appendChild(panel)
  panel
    .animate([{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 520, easing: "cubic-bezier(.7,0,.25,1)", fill: "forwards" })
    .finished.then(() => (location.href = href))
}

// Coming back with the browser's back button can restore the page with the panel still on it.
if (typeof window !== "undefined")
  addEventListener("pageshow", (e) => e.persisted && document.querySelectorAll(".wipe").forEach((w) => w.remove()))
