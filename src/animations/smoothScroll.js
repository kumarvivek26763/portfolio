import Lenis from 'lenis'
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { LENIS } from './config'
import { gsap, ScrollTrigger } from './gsap'

let lenisInstance = null
let tickerCallback = null
let loadListener = null
const scrollSubscribers = new Set()
let scrollFallback = null

function emitScroll(payload) {
  scrollSubscribers.forEach((callback) => callback(payload))
}

function ensureScrollFallback() {
  if (scrollFallback || lenisInstance || !scrollSubscribers.size) return
  scrollFallback = () => emitScroll({ scroll: window.scrollY })
  window.addEventListener('scroll', scrollFallback, { passive: true })
}

function removeScrollFallback() {
  if (!scrollFallback) return
  window.removeEventListener('scroll', scrollFallback)
  scrollFallback = null
}

function refreshOnLoad() {
  ScrollTrigger.refresh()
}

export function initSmoothScroll() {
  if (lenisInstance || typeof window === 'undefined') return lenisInstance
  if (prefersReducedMotion()) return null

  const lenis = new Lenis({
    lerp: LENIS.lerp,
    smoothWheel: LENIS.smoothWheel,
    wheelMultiplier: LENIS.wheelMultiplier,
    syncTouch: LENIS.syncTouch,
    touchMultiplier: LENIS.touchMultiplier,
    autoRaf: false,
    anchors: false,
  })

  lenis.on('scroll', ScrollTrigger.update)
  lenis.on('scroll', emitScroll)
  removeScrollFallback()

  tickerCallback = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tickerCallback)
  gsap.ticker.lagSmoothing(0)

  loadListener = refreshOnLoad
  if (document.readyState === 'complete') {
    loadListener()
    loadListener = null
  } else {
    window.addEventListener('load', loadListener, { once: true })
  }

  lenisInstance = lenis
  return lenisInstance
}

export function destroySmoothScroll() {
  if (!lenisInstance) return

  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback)
    tickerCallback = null
  }

  if (loadListener) {
    window.removeEventListener('load', loadListener)
    loadListener = null
  }

  lenisInstance.off('scroll', ScrollTrigger.update)
  lenisInstance.off('scroll', emitScroll)
  lenisInstance.destroy()
  lenisInstance = null
  ensureScrollFallback()
  gsap.ticker.lagSmoothing(500, 33)
}

export function subscribeToScroll(callback) {
  scrollSubscribers.add(callback)
  ensureScrollFallback()

  return () => {
    scrollSubscribers.delete(callback)
    if (!scrollSubscribers.size) removeScrollFallback()
  }
}

export function getLenis() {
  return lenisInstance
}
