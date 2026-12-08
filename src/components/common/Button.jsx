import { motion, useReducedMotion } from 'framer-motion'
import { transitions, variants } from '../../animations/framer'

const COMPONENTS = { button: motion.button, a: motion.a }

export default function Button({
  as = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const reduced = useReducedMotion()
  const Component = COMPONENTS[as] ?? motion.button

  return (
    <Component
      className={['button', `button--${variant}`, className].filter(Boolean).join(' ')}
      variants={variants.button}
      initial="rest"
      animate="rest"
      whileHover={reduced ? undefined : 'hover'}
      whileTap={reduced ? undefined : 'tap'}
      transition={transitions.fast}
      {...props}
    >
      {children}
    </Component>
  )
}
