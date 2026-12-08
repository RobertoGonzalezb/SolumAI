import { useEffect, useRef } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { lockScroll, unlockScroll } from '../../lib/scrollLock'
import NodeIcon from './NodeIcon'
import type { NodeKey } from './nodeTypes'
import AgentsPanel from './panels/AgentsPanel'
import RagPanel from './panels/RagPanel'
import VectorPanel from './panels/VectorPanel'
import PrivateAiPanel from './panels/PrivateAiPanel'
import './nodes.css'

interface NodeDialogProps {
  openKey: NodeKey | null
  onClose: () => void
  /** Texto del botón final; por defecto, el llamado de la página principal. */
  ctaLabel?: string
}

/**
 * Panel de cada nodo. <dialog> nativo: atrapa el foco, cierra con Esc y
 * devuelve el foco al botón que lo abrió. En computador es una tarjeta
 * centrada; en teléfono, una hoja que sube desde abajo (nodes.css).
 */
export default function NodeDialog({ openKey, onClose, ctaLabel }: NodeDialogProps) {
  const { t } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (openKey && !dialog.open) {
      dialog.showModal()
      lockScroll()
    } else if (!openKey && dialog.open) {
      dialog.close()
    }
  }, [openKey])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const handleClose = () => {
      unlockScroll()
      onClose()
    }
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  const node = openKey ? t.nodes[openKey] : null

  return (
    <dialog
      ref={ref}
      className="node-dialog"
      aria-labelledby="node-dialog-title"
      data-lenis-prevent
      onClick={(e) => {
        // Clic en el fondo (fuera de la tarjeta) cierra el panel.
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      {openKey && node && (
        <div className="node-dialog-card">
          <header className="node-dialog-head">
            <span className={`node-dialog-icon node-dialog-icon--${openKey}`}>
              <NodeIcon name={openKey} />
            </span>
            <div>
              <h2 id="node-dialog-title" className="node-dialog-title">
                {node.name}
              </h2>
              <p className="node-dialog-tech">{node.tech}</p>
            </div>
            <button
              type="button"
              className="node-dialog-close"
              onClick={() => ref.current?.close()}
              aria-label={t.nodes.close}
            >
              <span aria-hidden="true" />
            </button>
          </header>

          <p className="node-dialog-summary">{node.summary}</p>

          <div className="node-dialog-body">
            {openKey === 'agents' && <AgentsPanel />}
            {openKey === 'rag' && <RagPanel />}
            {openKey === 'vectors' && <VectorPanel />}
            {openKey === 'privateAi' && <PrivateAiPanel />}
          </div>

          <footer className="node-dialog-foot">
            <a
              className="btn btn--primary"
              href="#contacto"
              onClick={() => ref.current?.close()}
            >
              {ctaLabel ?? t.nav.cta}
            </a>
          </footer>
        </div>
      )}
    </dialog>
  )
}
