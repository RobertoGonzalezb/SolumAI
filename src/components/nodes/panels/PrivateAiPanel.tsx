import { useLanguage } from '../../../i18n/LanguageContext'
import NodeIcon from '../NodeIcon'

interface DiagramLabels {
  office: string
  model: string
  docs: string
  cloud: string
}

/** Diagrama: el modelo y los documentos dentro de la oficina; la nube, fuera y cortada. */
export function PrivateAiDiagram({ labels }: { labels: DiagramLabels }) {
  return (
    <div className="private-diagram" aria-hidden="true">
      <div className="private-office">
        <p className="private-office-label">{labels.office}</p>
        <div className="private-row">
          <div className="private-box private-box--model">
            <NodeIcon name="privateAi" className="private-icon" />
            <span>{labels.model}</span>
          </div>
          <span className="private-link" />
          <div className="private-box">
            <NodeIcon name="rag" className="private-icon" />
            <span>{labels.docs}</span>
          </div>
        </div>
      </div>
      <span className="private-cut" />
      <div className="private-cloud">
        <svg viewBox="0 0 48 32" className="private-cloud-icon">
          <path d="M14 26h22a8 8 0 0 0 0-16 11 11 0 0 0-21-2A9 9 0 0 0 14 26Z" />
        </svg>
        <span>{labels.cloud}</span>
      </div>
    </div>
  )
}

export default function PrivateAiPanel() {
  const { t } = useLanguage()
  const p = t.nodes.privateAi

  return (
    <div className="private-ai">
      <PrivateAiDiagram
        labels={{ office: p.officeLabel, model: p.modelLabel, docs: p.docsLabel, cloud: p.cloudLabel }}
      />

      <ul className="private-bullets">
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <p className="private-note">{p.fineTuning}</p>
    </div>
  )
}
