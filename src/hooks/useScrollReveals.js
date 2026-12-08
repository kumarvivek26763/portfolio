import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../animations/gsap'
import { MOTION } from '../animations/config'
import { revealFadeUp, revealImage, revealStagger } from '../animations/reveals'

export function useScrollReveals(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current
    if (!scope) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal-group]', scope).forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]')
        if (items.length) {
          revealStagger(items, {
            trigger: group,
            start: group.dataset.revealStart ?? MOTION.revealStart,
          })
        }
      })

      gsap.utils.toArray('[data-reveal]:not([data-reveal-item])', scope).forEach((element) => {
        const preset = element.dataset.reveal
        const start = element.dataset.revealStart ?? MOTION.revealStart
        if (preset === 'image') {
          revealImage(element, { start })
        } else {
          revealFadeUp(element, { variant: preset, start })
        }
      })
    }, scope)

    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(frame)
      ctx.revert()
    }
  }, [scopeRef])
}
