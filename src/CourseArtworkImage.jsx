import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function CourseArtworkImage({ src, alt = '' }) {
  const [failed, setFailed] = useState(false)
  const reducedMotion = useReducedMotion()

  return (
    <motion.img
      src={failed ? `${import.meta.env.BASE_URL}images/academy-bust.png` : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      variants={{
        rest: { filter: 'grayscale(70%) brightness(85%)', scale: 1 },
        hover: { filter: 'grayscale(0%) brightness(95%)', scale: reducedMotion ? 1 : 1.06 },
      }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: 'easeOut' }}
    />
  )
}
