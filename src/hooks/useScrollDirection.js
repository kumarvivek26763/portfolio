import { useEffect, useRef, useState } from 'react'
import { subscribeToScroll } from '../animations/smoothScroll'
import { prefersReducedMotion } from './usePrefersReducedMotion'

const TOP = 8
const SHOW_AT = 80
const HIDE_BELOW = 40
const MIN_DELTA = 4

export function useScrollDirection() {
  const [state, setState] = useState({ navHidden: false, scrolled: false })
  const stateRef = useRef(state)
  const lastYRef = useRef(0)

  useEffect(() => {
    const commit = (next) => {
      const current = stateRef.current
      if (current.navHidden === next.navHidden && current.scrolled === next.scrolled) return
      stateRef.current = next
      setState(next)
    }

    lastYRef.current = window.scrollY

    return subscribeToScroll((payload) => {
      const y = Math.max(0, payload?.scroll ?? window.scrollY)
      const delta = y - lastYRef.current
      lastYRef.current = y
      const current = stateRef.current

      if (y <= TOP) {
        commit({ navHidden: false, scrolled: false })
        return
      }

      const scrolled = current.scrolled ? y > HIDE_BELOW : y > SHOW_AT
      if (!scrolled) {
        commit({ navHidden: false, scrolled: false })
        return
      }

      if (Math.abs(delta) < MIN_DELTA) {
        if (!current.scrolled) commit({ navHidden: false, scrolled: true })
        return
      }

      const navHidden = prefersReducedMotion() ? false : delta > 0
      commit({ navHidden, scrolled: true })
    })
  }, [])

  return state
}
