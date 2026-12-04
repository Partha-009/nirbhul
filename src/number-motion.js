// Compare only displayed strings. The calculator remains the sole source of values.
const motion = window.matchMedia('screen and (prefers-reduced-motion: no-preference)')
const active = new WeakMap()

function amount(text) {
  return Number(text
    .replace(/[০-৯]/g, digit => digit.charCodeAt(0) - 0x09e6)
    .replace(/−/g, '-')
    .replace(/[৳,\s]/g, ''))
}

// Capture the current figures before React handles the edit, then animate the
// changed glyph runs once the new values are in the DOM. No duplicated accessible text.
document.addEventListener('input', event => {
  if (!motion.matches || !event.target.matches?.('.calc-in input')) return
  const figures = Array.from(event.target.closest('.calc').querySelectorAll('.calc-out b'))
  const before = figures.map(figure => figure.textContent)
  requestAnimationFrame(() => {
    if (!motion.matches) return
    figures.forEach((figure, index) => {
      const after = figure.textContent
      if (!figure.isConnected || !figure.animate || before[index] === after) return
      const offset = amount(after) < amount(before[index]) ? '-0.24em' : '0.24em'
      active.get(figure)?.cancel()
      active.set(figure, figure.animate([
        { transform: `translateY(${offset})`, opacity: 0.75 },
        { transform: 'translateY(0)', opacity: 1 }
      ], { duration: 210, easing: 'cubic-bezier(.2,.8,.25,1)' }))
    })
  })
}, true)
