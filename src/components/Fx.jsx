// Desktop-only React Bits effect. It loads in its own chunk, only when desktopMotion() is
// true, so phones never download it. It renders the plain button until then.
import { lazy, Suspense, useState } from "react"
import { desktopMotion } from "../lib/motion.js"

const Magnet = lazy(() => import("./Magnet.jsx"))

/** The main call to action leans slightly toward the cursor. */
export function Magnetic({ children }) {
  const [on] = useState(desktopMotion)
  if (!on) return children
  return (
    <Suspense fallback={children}>
      <Magnet padding={60} magnetStrength={5} maxOffset={10} wrapperClassName="inline-block">
        {children}
      </Magnet>
    </Suspense>
  )
}
