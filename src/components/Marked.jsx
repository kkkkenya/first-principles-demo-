/** Renders copy from content.js, turning ==phrase== into a highlighter mark. */
export function Marked({ text }) {
  return text.split(/(==[^=]+==)/g).map((part, i) =>
    part.startsWith("==") ? (
      <mark key={i} className="hl">{part.slice(2, -2)}</mark>
    ) : (
      part
    )
  )
}

export const plain = (text) => text.replace(/==/g, "")
