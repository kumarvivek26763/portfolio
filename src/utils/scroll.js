import { MOTION } from '../animations/config'
import { getLenis } from '../animations/smoothScroll'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function getHeaderOffset() {
  const header = document.querySelector('.site-header')
  return header?.offsetHeight ?? 72
}

export function scrollToTarget(target, options = {}) {
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return

  const offset = options.offset ?? -getHeaderOffset()
  const lenis = getLenis()

  if (lenis) {
    lenis.scrollTo(element, {
      offset,
      duration: options.duration ?? MOTION.duration.slow,
    })
    return
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}
