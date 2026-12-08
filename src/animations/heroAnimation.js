import { useLayoutEffect } from 'react'
import { MOTION } from './config'
import { gsap } from './gsap'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function createHeroTimeline(scope) {
  if (!scope || prefersReducedMotion()) return null

  const q = gsap.utils.selector(scope)
  const label = q('[data-hero="label"]')
  const lines = q('[data-hero-line]')
  const description = q('[data-hero="description"]')
  const actions = q('[data-hero="actions"]')
  const visual = q('[data-hero="visual"]')
  const image = q('.hero-visual__image')
  const stack = q('[data-hero="stack"]')
  const socials = q('[data-hero="socials"]')
  const meta = q('[data-hero="meta"]')

  const timeline = gsap.timeline({ defaults: { ease: MOTION.easeOut } })

  timeline
    .fromTo(
      label,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.5 }
    )
    .fromTo(
      lines,
      { yPercent: 110, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.11 },
      '-=0.12'
    )
    .fromTo(
      description,
      { y: 20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: MOTION.duration.reveal },
      '-=0.5'
    )
    .fromTo(
      actions,
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: MOTION.duration.base },
      '-=0.55'
    )
    .fromTo(
      visual,
      { clipPath: 'inset(0 0 100% 0)', autoAlpha: 1 },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: MOTION.duration.slow,
        ease: MOTION.ease,
      },
      '-=1.1'
    )

  if (image.length) {
    timeline.fromTo(
      image,
      { scale: 1.06 },
      { scale: 1, duration: MOTION.duration.slow, ease: MOTION.ease },
      '<'
    )
  }

  timeline.fromTo(
    [...stack, ...socials, ...meta],
    { y: 12, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: MOTION.duration.base,
      stagger: MOTION.stagger.item,
    },
    '-=0.7'
  )

  return timeline
}

export function useHeroAnimation(scopeRef) {
  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope) return undefined

    const ctx = gsap.context(() => {
      createHeroTimeline(scope)
    }, scope)

    return () => ctx.revert()
  }, [scopeRef])
}
