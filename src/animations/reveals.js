import { gsap, ScrollTrigger } from './gsap'
import { MOTION } from './config'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const PRESETS = {
  'fade-up': { x: 0, y: 32, scale: 1 },
  'slide-left': { x: 48, y: 0, scale: 1 },
  'slide-right': { x: -48, y: 0, scale: 1 },
  scale: { x: 0, y: 0, scale: 0.96 },
}

export function revealFadeUp(targets, options = {}) {
  if (!targets || prefersReducedMotion()) return null

  const { trigger, variant = 'fade-up', delay = 0, start = MOTION.revealStart } = options
  const from = PRESETS[variant] ?? PRESETS['fade-up']

  return gsap.fromTo(
    targets,
    { ...from, autoAlpha: 0 },
    {
      x: 0,
      y: 0,
      scale: 1,
      autoAlpha: 1,
      duration: MOTION.duration.reveal,
      ease: MOTION.easeOut,
      delay,
      scrollTrigger: {
        trigger: trigger ?? targets,
        start,
        once: true,
      },
    }
  )
}

export function revealStagger(targets, options = {}) {
  if (!targets || prefersReducedMotion()) return null

  const {
    trigger,
    stagger = MOTION.stagger.item,
    start = MOTION.revealStart,
  } = options

  return gsap.fromTo(
    targets,
    { y: 36, autoAlpha: 0, filter: 'blur(6px)' },
    {
      y: 0,
      autoAlpha: 1,
      filter: 'blur(0px)',
      duration: MOTION.duration.reveal,
      ease: MOTION.easeOut,
      stagger,
      scrollTrigger: {
        trigger: trigger ?? targets,
        start,
        once: true,
      },
    }
  )
}

export function revealText(element, options = {}) {
  if (!element || element.dataset.motionSplit === 'true') return null
  if (prefersReducedMotion()) return null

  const {
    start = MOTION.revealStart,
    stagger = MOTION.stagger.word,
  } = options

  const text = (element.textContent || '').trim()
  if (!text) return null

  element.setAttribute('aria-label', text)
  element.textContent = ''

  const words = text.split(/\s+/).map((word) => {
    const mask = document.createElement('span')
    const inner = document.createElement('span')

    mask.className = 'motion-word-mask'
    mask.setAttribute('aria-hidden', 'true')
    inner.className = 'motion-word'
    inner.textContent = word

    mask.appendChild(inner)
    element.appendChild(mask)
    element.appendChild(document.createTextNode(' '))
    return inner
  })

  element.dataset.motionSplit = 'true'

  return gsap.fromTo(
    words,
    { yPercent: 110, autoAlpha: 0 },
    {
      yPercent: 0,
      autoAlpha: 1,
      duration: MOTION.duration.reveal,
      ease: MOTION.easeOut,
      stagger,
      scrollTrigger: {
        trigger: element,
        start,
        once: true,
      },
    }
  )
}

export function revealImage(targets, options = {}) {
  const elements = targets instanceof Element ? [targets] : Array.from(targets ?? [])
  if (!elements.length || prefersReducedMotion()) return null

  const { trigger, start = MOTION.revealStart } = options
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: trigger ?? elements[0],
      start,
      once: true,
    },
  })

  elements.forEach((figure) => {
    const image = figure.querySelector('img')

    timeline.fromTo(
      figure,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: MOTION.duration.slow,
        ease: MOTION.easeOut,
      },
      0
    )

    if (image) {
      timeline.fromTo(
        image,
        { scale: 1.08, autoAlpha: 0.75 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: MOTION.duration.slow,
          ease: MOTION.easeOut,
        },
        0
      )
    }
  })

  return timeline
}

export function projectTransition(targets, options = {}) {
  if (!targets || prefersReducedMotion()) return null

  const { trigger, start = MOTION.revealStart } = options

  return gsap.fromTo(
    targets,
    { y: 24, scale: 0.97, autoAlpha: 0 },
    {
      y: 0,
      scale: 1,
      autoAlpha: 1,
      duration: MOTION.duration.reveal,
      ease: MOTION.easeOut,
      scrollTrigger: {
        trigger: trigger ?? targets,
        start,
        once: true,
      },
    }
  )
}

export function createScrollProgress(element, trigger = document.documentElement) {
  if (!element) return null

  return ScrollTrigger.create({
    trigger,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      element.style.transform = `scaleX(${self.progress})`
    },
  })
}
