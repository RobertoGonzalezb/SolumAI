import type { NodeKey } from './nodeTypes'

/** Íconos de línea, 24×24, trazo heredado (currentColor). */
export default function NodeIcon({ name, className }: { name: NodeKey; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  }

  switch (name) {
    case 'agents':
      // Cabeza de agente: antena, ojos y una burbuja de respuesta.
      return (
        <svg {...common}>
          <path d="M12 3.5v2.5" />
          <circle cx="12" cy="3" r="1" fill="currentColor" stroke="none" />
          <rect x="4.5" y="6.5" width="15" height="11" rx="3" />
          <circle cx="9.3" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="14.7" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <path d="M9.5 20.5h5" />
        </svg>
      )
    case 'rag':
      // Documento con lupa: buscar en tus documentos antes de responder.
      return (
        <svg {...common}>
          <path d="M13.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h4" />
          <path d="M13.5 3.5 18 8v2.5" />
          <path d="M8.5 9h4M8.5 12.5h2.5" />
          <circle cx="16" cy="16" r="3.2" />
          <path d="m18.4 18.4 2.3 2.3" />
        </svg>
      )
    case 'vectors':
      // Tres ejes X, Y, Z y un punto en el espacio.
      return (
        <svg {...common}>
          <path d="M8 16V4.5" />
          <path d="m6.3 6.2 1.7-1.7 1.7 1.7" />
          <path d="M8 16h11.5" />
          <path d="m17.8 14.3 1.7 1.7-1.7 1.7" />
          <path d="M8 16 3.8 20.2" />
          <circle cx="15" cy="8.5" r="1.6" fill="currentColor" stroke="none" />
          <path d="M8 16 15 8.5" strokeDasharray="1.6 2" />
        </svg>
      )
    case 'privateAi':
      // Chip con candado: IA que corre en tu propio equipo.
      return (
        <svg {...common}>
          <rect x="5" y="5" width="14" height="14" rx="2.5" />
          <path d="M9 2.5V5M15 2.5V5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5" />
          <rect x="9" y="11.5" width="6" height="4.5" rx="1" />
          <path d="M10.3 11.5V10a1.7 1.7 0 0 1 3.4 0v1.5" />
        </svg>
      )
  }
}
