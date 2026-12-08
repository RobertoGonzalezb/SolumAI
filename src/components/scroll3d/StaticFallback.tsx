import { useCallback, useState } from 'react'
import SolumMark from '../brand/SolumMark'
import { useLanguage } from '../../i18n/LanguageContext'
import ActContent from './ActContent'
import NodeDialog from '../nodes/NodeDialog'
import NodeIcon from '../nodes/NodeIcon'
import { NODE_LAYOUT, type NodeKey } from '../nodes/nodeTypes'

/**
 * Sin WebGL: el escudo es una imagen estática y los cinco actos son secciones
 * normales apiladas, mismo orden y mismo texto (spec §8). Se usa con
 * prefers-reduced-motion o cuando WebGL no está disponible. Los cuatro nodos
 * del acto 03 aparecen como botones debajo de su texto.
 */
export default function StaticFallback() {
  const { t } = useLanguage()
  const [openNode, setOpenNode] = useState<NodeKey | null>(null)
  const closeNode = useCallback(() => setOpenNode(null), [])

  return (
    <div className="narrative-fallback">
      <div className="narrative-fallback-mark">
        <SolumMark height={96} />
      </div>

      {t.acts.map((act, i) => (
        <section className="narrative-fallback-block" key={i}>
          <ActContent act={act} isHero={i === 0} />
          {i === 2 && (
            <div className="node-row">
              {NODE_LAYOUT.map((n) => (
                <button
                  key={n.key}
                  type="button"
                  className="node-chip"
                  onClick={() => setOpenNode(n.key)}
                  aria-haspopup="dialog"
                >
                  <NodeIcon name={n.key} />
                  {t.nodes[n.key].name}
                </button>
              ))}
            </div>
          )}
        </section>
      ))}

      <NodeDialog openKey={openNode} onClose={closeNode} />
    </div>
  )
}
