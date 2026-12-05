/** Counts WhatsApp button taps with Plausible (cookie-free, no personal data), only when
 * VITE_PLAUSIBLE_DOMAIN is set at build time. Otherwise nothing is recorded anywhere. */
export function trackEvent(name, detail = {}) {
  if (typeof window !== "undefined" && typeof window.plausible === "function") {
    window.plausible(name, { props: detail })
  }
}
/** Loads Plausible (cookie-free analytics) only when a domain is configured. */
export function initAnalytics() {
  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
  if (!domain || typeof document === "undefined") return
  if (document.querySelector('script[data-plausible]')) return
  const s = document.createElement("script")
  s.setAttribute("data-plausible", "")
  s.defer = true
  s.setAttribute("data-domain", domain)
  s.src = "https://plausible.io/js/script.js"
  document.head.appendChild(s)
}
