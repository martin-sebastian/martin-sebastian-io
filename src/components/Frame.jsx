import { useState } from 'react'
import DepthBackground from './DepthBackground.jsx'
import ThemeBar from './ThemeBar.jsx'
import { readOverlay, readTheme } from '../lib/theme.js'

/** Solid theme color, one SVG overlay, and the controls that switch them. */
export default function Frame({ children }) {
  const [theme, setTheme] = useState(readTheme)
  const [overlay, setOverlay] = useState(readOverlay)

  return (
    <div className="relative min-h-svh bg-background text-foreground">
      <DepthBackground overlay={overlay} />
      <ThemeBar theme={theme} overlay={overlay} onTheme={setTheme} onOverlay={setOverlay} />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
