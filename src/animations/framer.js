export const transitions = {
  fast: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  base: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  icon: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  menu: { type: 'spring', stiffness: 420, damping: 34 },
}

export const variants = {
  button: {
    rest: { scale: 1, y: 0 },
    hover: { scale: 1.02, y: -1 },
    tap: { scale: 0.97, y: 0 },
  },
  themeIcon: {
    enter: { opacity: 0, rotate: -35, scale: 0.7 },
    center: { opacity: 1, rotate: 0, scale: 1 },
    exit: { opacity: 0, rotate: 35, scale: 0.7 },
  },
  mobileMenu: {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  },
  mobileItem: {
    hidden: { opacity: 0, x: -12 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -12 },
  },
}
