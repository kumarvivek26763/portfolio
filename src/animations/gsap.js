import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MOTION } from './config'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: MOTION.ease, duration: MOTION.duration.base })

export { gsap, ScrollTrigger }
