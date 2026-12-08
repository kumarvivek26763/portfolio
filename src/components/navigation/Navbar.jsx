import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS, SECTION_IDS, SITE_META } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToTarget } from '../../utils/scroll'
import { transitions } from '../../animations/framer'
import Button from '../common/Button'
import ThemeToggle from '../common/ThemeToggle'
import MobileMenu from './MobileMenu'

export default function Navbar({ hidden = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)
  const reduced = useReducedMotion()
  const toggleRef = useRef(null)
  const contactItem = NAV_ITEMS.find((item) => item.id === 'contact')

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleNavigate = (event, item) => {
    event.preventDefault()
    setMenuOpen(false)
    scrollToTarget(item.href)
    window.history.replaceState(null, '', item.href)
  }

  return (
    <header
      className={`site-header${hidden && !menuOpen ? ' site-header--hidden' : ''}`}
      inert={hidden && !menuOpen ? true : undefined}
    >
      <div className="container-shell site-header__inner">
        <motion.a
          href={NAV_ITEMS[0].href}
          className="brand"
          aria-label={`${SITE_META.brand} — back to top`}
          onClick={(event) => handleNavigate(event, NAV_ITEMS[0])}
          whileHover={reduced ? undefined : { opacity: 0.75 }}
          transition={transitions.fast}
        >
          VK<span className="brand__mark">.dev</span>
        </motion.a>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="nav-link"
              aria-current={activeId === item.id ? 'location' : undefined}
              onClick={(event) => handleNavigate(event, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />

          <Button
            as="a"
            href={contactItem.href}
            variant="primary"
            className="nav-cta"
            onClick={(event) => handleNavigate(event, contactItem)}
          >
            Let's work
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>

          <motion.button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            transition={transitions.fast}
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            key="mobile-navigation"
            activeId={activeId}
            onNavigate={handleNavigate}
            reduced={reduced}
          />
        )}
      </AnimatePresence>
    </header>
  )
}
