import { useEffect, useState } from 'react'

/**
 * Reports whether an element is in the viewport.
 * Used to pause the phone-screen carousel (and anything else animating)
 * while it is off-screen, matching the reference behaviour.
 */
export function useInView(ref, { threshold = 0.1, rootMargin = '0px' } = {}) {
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold, rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold, rootMargin])

  return inView
}
