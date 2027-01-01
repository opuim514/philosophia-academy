import { useState } from 'react'

export default function CourseArtworkImage({ src, alt = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <img
      src={failed ? `${import.meta.env.BASE_URL}images/academy-bust.png` : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
