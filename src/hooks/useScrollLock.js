import { useEffect } from 'react'

/**
 * Locks body scroll while an overlay (drawer / modal / app popup) is open.
 * Keeps the class list in sync when multiple overlays stack.
 */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const { body } = document
    body.classList.add('is-locked')
    return () => body.classList.remove('is-locked')
  }, [locked])
}
