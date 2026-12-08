/**
 * El galón del escudo, usado como marcador de lista. Misma geometría que el
 * hueco de SolumMark (viewBox recortado al galón).
 */
export default function Chevron({ className = 'chevron' }: { className?: string }) {
  return (
    <svg className={className} viewBox="18 28 64 33" aria-hidden="true" focusable="false">
      <path d="M50,28.08 L82,60.48 L66,60.48 L50,44.28 L34,60.48 L18,60.48 Z" fill="currentColor" />
    </svg>
  )
}
