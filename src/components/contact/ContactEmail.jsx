import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { transitions } from '../../animations/framer'

const COPY_FEEDBACK_MS = 2000

export default function ContactEmail() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)
  const reduced = useReducedMotion()
  const email = PROFILE.contact.email

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copyAddress = async () => {
    let success

    try {
      await navigator.clipboard.writeText(email)
      success = true
    } catch {
      const field = document.createElement('textarea')
      field.value = email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      success = document.execCommand('copy')
      field.remove()
    }

    if (!success) return

    window.clearTimeout(timerRef.current)
    setCopied(true)
    timerRef.current = window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS)
  }

  return (
    <div className="contact__email" data-reveal data-reveal-start="top 95%">
      <div className="contact__email-head" aria-hidden="true">
        <Mail size={20} />
        <ArrowUpRight size={20} />
      </div>

      <p className="eyebrow contact__email-label">Drop me a line</p>

      <div className="contact__actions">
        <a className="contact__email-link" href={`mailto:${email}`}>
          {email}
        </a>

        <motion.button
          type="button"
          className="contact__copy"
          onClick={copyAddress}
          aria-label={copied ? 'Email copied' : 'Copy email address'}
          whileTap={reduced ? undefined : { scale: 0.96 }}
          transition={transitions.fast}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'copied' : 'copy'}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={reduced ? { duration: 0 } : transitions.fast}
            >
              {copied ? 'Copied!' : 'Copy Address'}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </div>
  )
}
