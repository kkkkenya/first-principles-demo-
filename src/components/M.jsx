import math from "../math.gen.js"

/** A typeset equation from content.js `tex`, by key. */
export function M({ k, className = "" }) {
  return <span className={`math ${className}`} dangerouslySetInnerHTML={{ __html: math[k] }} />
}
