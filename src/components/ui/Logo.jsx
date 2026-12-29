/**
 * Brand shield logo (original asset mirrored locally).
 * Sizing is owned by the consuming stylesheet so every placement can match the
 * reference (header 72px, footer 72px, modal 80/70/60px).
 */
export function Logo({ className }) {
  return (
    <img
      src="/images/logo.webp"
      alt="The Pizza Maker"
      className={className}
      width="1596"
      height="1563"
      decoding="async"
    />
  )
}
