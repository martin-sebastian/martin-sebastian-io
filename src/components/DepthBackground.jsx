import { useEffect, useRef } from 'react'
import { OVERLAYS } from '../lib/theme.js'

/** Pixel shift at the edge of the viewport. */
const PARALLAX = 28

/** Move the selected SVG slightly with the pointer. */
export default function DepthBackground({ overlay }) {
  const layer = useRef(null)
  /** Spiral center sits on the top-left corner, so only its lower-right quarter shows. */
  const spiral = overlay === 'spiral'

  useEffect(() => {
    const node = layer.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!node || reduce.matches) return

    let frame = 0
    let x = 0
    let y = 0

    /** Keep the anchor, then add the pointer offset. */
    function paint() {
      frame = 0
      node.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
    }

    /** Queue one paint per frame from the pointer position. */
    function onMove(event) {
      x = (event.clientX / window.innerWidth - 0.5) * PARALLAX
      y = (event.clientY / window.innerHeight - 0.5) * PARALLAX
      if (!frame) frame = requestAnimationFrame(paint)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <img
        ref={layer}
        src={OVERLAYS[overlay]}
        alt=""
        style={{ transform: 'translate(-50%, -50%)' }}
        className={
          spiral
            ? 'absolute top-0 left-0 h-[160vmax] w-[160vmax] max-w-none object-contain opacity-5 mix-blend-multiply dark:opacity-5 dark:mix-blend-screen dark:invert'
            : 'absolute top-1/2 left-1/2 h-[120%] w-[120%] max-w-none object-cover opacity-5 mix-blend-multiply dark:opacity-5 dark:mix-blend-screen dark:invert'
        }
      />
    </div>
  )
}
