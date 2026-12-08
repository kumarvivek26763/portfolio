import { motion } from 'framer-motion'
import { NAV_ITEMS } from '../../data/navigation'
import { transitions, variants } from '../../animations/framer'
import Button from '../common/Button'

export default function MobileMenu({ activeId, onNavigate, reduced }) {
  const contactItem = NAV_ITEMS.find((item) => item.id === 'contact')

  return (
    <motion.div
      id="mobile-navigation"
      className="mobile-menu"
      variants={variants.mobileMenu}
      initial={reduced ? false : 'hidden'}
      animate="visible"
      exit={reduced ? undefined : 'exit'}
      transition={reduced ? { duration: 0 } : transitions.base}
    >
      <nav className="container-shell mobile-menu__inner" aria-label="Mobile">
        {NAV_ITEMS.map((item, index) => (
          <motion.a
            key={item.id}
            href={item.href}
            className="mobile-menu__link"
            aria-current={activeId === item.id ? 'location' : undefined}
            onClick={(event) => onNavigate(event, item)}
            variants={reduced ? undefined : variants.mobileItem}
            transition={transitions.fast}
          >
            {item.label}
            <span className="mobile-menu__index">
              {String(index + 1).padStart(2, '0')}
            </span>
          </motion.a>
        ))}

        <Button
          as="a"
          href={contactItem.href}
          variant="primary"
          className="mobile-menu__cta"
          onClick={(event) => onNavigate(event, contactItem)}
        >
          Let's work
        </Button>
      </nav>
    </motion.div>
  )
}
