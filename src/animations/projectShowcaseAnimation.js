import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MOTION } from './config'
import { gsap, ScrollTrigger } from './gsap'
import { getLenis } from './smoothScroll'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  )

  useEffect(() => {
    const media = window.matchMedia(query)
    const sync = () => setMatches(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [query])

  return matches
}

export function useProjectShowcase(scopeRef, count, setActiveIndex) {
  const triggerRef = useRef(null)
  const navigationTokenRef = useRef(0)
  const navigatingRef = useRef(false)
  const activeRef = useRef(0)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const pinEnabled = isDesktop && !reduced && count >= 2

  const commitIndex = useCallback(
    (index) => {
      const next = Math.max(0, Math.min(count - 1, index))
      if (activeRef.current === next) return
      activeRef.current = next
      setActiveIndex(next)
    },
    [count, setActiveIndex]
  )

  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope || count < 2) return undefined

    const slides = gsap.utils.toArray('[data-project-slide]', scope)
    if (slides.length !== count) return undefined

    if (!pinEnabled) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (navigatingRef.current) return
          const visible = entries.find((entry) => entry.isIntersecting)
          if (!visible) return
          const index = slides.indexOf(visible.target)
          if (index >= 0) commitIndex(index)
        },
        { rootMargin: '-12% 0px -78% 0px', threshold: 0 }
      )

      slides.forEach((slide) => observer.observe(slide))
      return () => observer.disconnect()
    }

    const ctx = gsap.context(() => {
      gsap.set(slides[0], { autoAlpha: 1, zIndex: 2 })
      gsap.set(slides.slice(1), { autoAlpha: 0, zIndex: 1 })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: () => `+=${window.innerHeight * (count - 1) * 1.05}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: MOTION.scrub,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (navigatingRef.current) return
            const next = Math.min(
              count - 1,
              Math.round(self.progress * (count - 1))
            )
            commitIndex(next)
          },
        },
      })

      triggerRef.current = timeline.scrollTrigger

      slides.forEach((slide, index) => {
        if (index === 0) return

        const title = slide.querySelector('[data-project-title]')
        const tech = slide.querySelector('[data-project-tech]')
        const image = slide.querySelector('[data-project-image]')
        const at = index - 1

        timeline
          .to(
            slides[index - 1],
            { autoAlpha: 0, yPercent: -6, scale: 0.985, duration: 0.5 },
            at
          )
          .fromTo(
            slide,
            { autoAlpha: 0, yPercent: 8, scale: 1.015 },
            { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.5 },
            at
          )

        if (title) {
          timeline.fromTo(
            title,
            { y: 36, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.45 },
            at + 0.05
          )
        }

        if (tech) {
          timeline.fromTo(
            tech,
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.35 },
            at + 0.12
          )
        }

        if (image) {
          timeline.fromTo(
            image,
            { scale: 1.06 },
            { scale: 1, duration: 0.8 },
            at
          )
        }
      })
    }, scope)

    const refresh = () => ScrollTrigger.refresh()
    const images = [...scope.querySelectorAll('img')]
    images.forEach((image) => {
      if (!image.complete) image.addEventListener('load', refresh)
    })
    const frame = requestAnimationFrame(refresh)

    return () => {
      cancelAnimationFrame(frame)
      images.forEach((image) => image.removeEventListener('load', refresh))
      triggerRef.current = null
      ctx.revert()
    }
  }, [scopeRef, count, pinEnabled, commitIndex])

  return useCallback(
    (index) => {
      const targetIndex = Math.max(0, Math.min(count - 1, Math.round(index)))
      const token = ++navigationTokenRef.current
      const trigger = triggerRef.current
      const lenis = getLenis()
      const reducedMotion = prefersReducedMotion()

      let target
      if (trigger) {
        const span = trigger.end - trigger.start
        target = trigger.start + span * (targetIndex / Math.max(1, count - 1))
      } else {
        const slide = scopeRef.current?.querySelectorAll('[data-project-slide]')[
          targetIndex
        ]
        if (!slide) return
        const header = document.querySelector('.site-header')?.offsetHeight ?? 72
        target = slide.getBoundingClientRect().top + window.scrollY - header - 8
      }

      commitIndex(targetIndex)
      navigatingRef.current = true

      const finish = () => {
        if (token !== navigationTokenRef.current) return
        commitIndex(targetIndex)
        ScrollTrigger.update()
        navigatingRef.current = false
      }

      if (reducedMotion || !lenis) {
        window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' })
        if (reducedMotion) finish()
        else window.setTimeout(finish, MOTION.duration.slow * 1000)
        return
      }

      if (navigatingRef.current) {
        lenis.reset()
      }

      lenis.scrollTo(target, {
        duration: MOTION.duration.slow,
        lock: true,
        force: true,
        onComplete: finish,
      })
    },
    [count, scopeRef, commitIndex]
  )
}
