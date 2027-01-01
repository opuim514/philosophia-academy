import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'
import './SpotlightCard.css'

const elements = { div: motion.div, article: motion.article, button: motion.button }

export default function SpotlightCard({ as = 'div', children, className = '', onMouseMove, ...props }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(212,175,55,0.10), transparent 65%)`
  const Component = elements[as]

  function handleMouseMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left) * event.currentTarget.offsetWidth / bounds.width)
    y.set((event.clientY - bounds.top) * event.currentTarget.offsetHeight / bounds.height)
    onMouseMove?.(event)
  }

  return (
    <Component
      {...props}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      whileHover={reducedMotion ? undefined : { scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {children}
      <motion.span className="spotlight-card-glow" style={{ background }} aria-hidden="true" />
    </Component>
  )
}
