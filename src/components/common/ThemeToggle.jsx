import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/theme-context'
import { transitions, variants } from '../../animations/framer'

export default function ThemeToggle() {
  const { theme, isDark, toggleTheme } = useTheme()
  const reduced = useReducedMotion()
  const tooltip = `Switch to ${isDark ? 'light' : 'dark'} theme`

  return (
    <motion.button
      type="button"
      className="button button--icon theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      title={tooltip}
      whileHover={reduced ? undefined : { y: -1 }}
      whileTap={reduced ? undefined : { scale: 0.94 }}
      transition={transitions.fast}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="theme-toggle__icon"
          variants={variants.themeIcon}
          initial={reduced ? false : 'enter'}
          animate="center"
          exit={reduced ? undefined : 'exit'}
          transition={transitions.icon}
        >
          {isDark ? (
            <Moon size={17} aria-hidden="true" />
          ) : (
            <Sun size={17} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
