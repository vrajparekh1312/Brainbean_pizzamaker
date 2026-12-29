import { useEffect, useState } from 'react'

/**
 * Steps an index through `length` items on a timer.
 * `durations` may be a single number (ms) or one duration per slide, which is
 * what the app-promo headline rotator needs (3s / 5s in the reference).
 */
export function useRotator(length, durations, { active = true } = {}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!active || length < 2) return undefined
    const delay = Array.isArray(durations) ? durations[index] ?? durations[0] : durations
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % length)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [index, length, durations, active])

  return [index, setIndex]
}
