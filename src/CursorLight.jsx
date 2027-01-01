import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'

export default function CursorLight() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const opacity = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const background = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(212,175,55,.1), transparent 65%)`

  useEffect(() => {
    if (reducedMotion) return
    const move = event => {
      if (event.pointerType === 'touch') return
      x.set(event.clientX)
      y.set(event.clientY)
      opacity.set(1)
    }
    const hide = () => opacity.set(0)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', hide)
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [x, y, opacity, reducedMotion])

  return <motion.div className="cursor-light" style={{ background, opacity }} aria-hidden="true" />
}
