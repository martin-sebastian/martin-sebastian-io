const THEME_KEY = 'theme'
const OVERLAY_KEY = 'overlay'

export const OVERLAYS = {
  geometric: '/backgrounds/gdj-hallway.svg',
  spiral: '/backgrounds/gdj-corridor.svg',
}

/** Saved theme, or dark when nothing is stored. */
export function readTheme() {
  return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
}

/** Paint the theme class and remember the choice. */
export function applyTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  localStorage.setItem(THEME_KEY, theme)
}

/** Saved overlay, or the geometric drawing when nothing is stored. */
export function readOverlay() {
  return localStorage.getItem(OVERLAY_KEY) === 'spiral' ? 'spiral' : 'geometric'
}

/** Remember which SVG sits behind the page. */
export function saveOverlay(overlay) {
  localStorage.setItem(OVERLAY_KEY, overlay)
}
