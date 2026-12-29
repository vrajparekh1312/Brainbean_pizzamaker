import { Truck } from 'lucide-react'

/**
 * Feature icons. The reference draws these with Lucide-style strokes; `truck`
 * is Lucide's own shape, the other three are not present in the Lucide set so
 * their reference paths are kept verbatim for pixel accuracy.
 */
export function FeatureIcon({ name, size = 28, strokeWidth = 2.2 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'leaf') {
    return (
      <svg {...common}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 2c1 2 2 4.1 2 7 0 6-4.5 11-10 11z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    )
  }

  if (name === 'bowl') {
    return (
      <svg {...common}>
        <path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9z" />
        <path d="M12 3v9" />
      </svg>
    )
  }

  if (name === 'flame') {
    return (
      <svg {...common}>
        <path d="M6 13.87A8 8 0 0 1 12 4a8 8 0 0 1 6 9.87" />
        <path d="M12 16v6" />
        <path d="M9 19h6" />
      </svg>
    )
  }

  return <Truck {...common} />
}
