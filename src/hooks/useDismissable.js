import { useEffect } from 'react'

/**
 * Closes a floating layer on Escape and (optionally) on outside pointer-down.
 * Used by the store modal, mobile drawer and the download-app popup so the
 * behaviour stays identical everywhere.
 */
export function useDismissable(ref, isOpen, onClose, { escape = true, outside = true } = {}) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKey = (event) => {
      if (escape && event.key === 'Escape') onClose()
    }

    const handlePointer = (event) => {
      if (!outside) return
      if (ref.current && !ref.current.contains(event.target)) onClose()
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handlePointer)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handlePointer)
    }
  }, [ref, isOpen, onClose, escape, outside])
}
