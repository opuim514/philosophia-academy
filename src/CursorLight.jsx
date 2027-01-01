import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

export default function CursorLight() {
  // Starts on screen so the glow is visible before the first pointer move
  const x = useMotionValue(window.innerWidth / 2)
  const y = useMotionValue(window.innerHeight / 3)
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(212,175,55,.22), rgba(212,175,55,.08) 40%, transparent 70%)`

  useEffect(() => {
    const move = event => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return <motion.div className="cursor-light" style={{ background }} aria-hidden="true" />
}
