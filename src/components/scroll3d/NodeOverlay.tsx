import type { Ref } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import NodeIcon from '../nodes/NodeIcon'
import { NODE_LAYOUT, type NodeKey } from '../nodes/nodeTypes'

interface NodeOverlayProps {
  ref?: Ref<HTMLDivElement>
  onOpen: (key: NodeKey) => void
}

/**
 * Acto 03 — los cuatro nodos del rombo son botones: cada uno abre un panel
 * (agentes de IA, RAG, vectores XYZ, IA privada). Los conectores siguen
 * siendo el diagrama original (spec §4). ScrollNarrative activa los botones
 * (clase is-active + sin inert) solo mientras el rombo es visible.
 */
export default function NodeOverlay({ ref, onOpen }: NodeOverlayProps) {
  const { t } = useLanguage()

  return (
    <div className="act-overlay-position">
      <div ref={ref} className="act-overlay node-overlay" inert>
        <svg className="node-connectors" viewBox="0 0 100 100" aria-hidden="true">
          <g stroke="#5e4a36" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <line x1="50" y1="18" x2="16" y2="52" />
            <line x1="16" y1="52" x2="50" y2="86" />
            <line x1="50" y1="86" x2="84" y2="52" />
            <line x1="84" y1="52" x2="50" y2="18" />
          </g>
        </svg>

        {NODE_LAYOUT.map((n) => (
          <button
            key={n.key}
            type="button"
            className={`node-btn node-btn--${n.pos} node-btn--${n.tone}`}
            onClick={() => onOpen(n.key)}
            aria-label={`${t.nodes[n.key].name} (${t.nodes[n.key].tech})`}
            aria-haspopup="dialog"
          >
            <NodeIcon name={n.key} className="node-btn-icon" />
          </button>
        ))}

        <p className="node-hint">{t.nodes.hint}</p>
      </div>
    </div>
  )
}
