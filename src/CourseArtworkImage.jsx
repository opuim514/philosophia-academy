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
        rest: { filter: 'grayscale(100%) brightness(75%) saturate(100%)', scale: 1 },
        hover: { filter: 'grayscale(0%) brightness(115%) saturate(135%)', scale: reducedMotion ? 1 : 1.1 },
      }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: 'easeOut' }}
    />
  )
}
