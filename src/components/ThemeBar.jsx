import { Button } from '@/components/ui/button'
import { applyTheme, saveOverlay } from '../lib/theme.js'

/** Switch the solid page color and which SVG sits behind the glass. */
export default function ThemeBar({ theme, overlay, onTheme, onOverlay }) {
  /** Flip between dark and light and keep the choice. */
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    onTheme(next)
  }

  /** Show one of the two SVG overlays. */
  function choose(next) {
    saveOverlay(next)
    onOverlay(next)
  }

  return (
    <div className="fixed top-4 right-4 z-20 flex gap-2">
      <Button
        type="button"
        variant={overlay === 'geometric' ? 'default' : 'outline'}
        onClick={() => choose('geometric')}
      >
        Geometric
      </Button>
      <Button
        type="button"
        variant={overlay === 'spiral' ? 'default' : 'outline'}
        onClick={() => choose('spiral')}
      >
        Spiral
      </Button>
      <Button type="button" variant="outline" onClick={toggleTheme}>
        {theme === 'dark' ? 'Light' : 'Dark'}
      </Button>
    </div>
  )
}
