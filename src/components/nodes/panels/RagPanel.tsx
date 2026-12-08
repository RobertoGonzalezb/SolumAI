import { useState } from 'react'
import { useLanguage } from '../../../i18n/LanguageContext'
import QuestionPicker from './QuestionPicker'

/** Pregunta → párrafos encontrados en los documentos → respuesta que los cita. */
export default function RagPanel() {
  const { t } = useLanguage()
  const rag = t.nodes.rag
  const [qi, setQi] = useState(0)
  const q = rag.questions.at(qi) ?? rag.questions[0]

  return (
    <div className="rag">
      <QuestionPicker label={rag.askLabel} questions={rag.questions.map((x) => x.q)} value={qi} onChange={setQi} />

      <p className="panel-label">{rag.docsLabel}</p>
      <ol className="rag-docs" key={qi}>
        {q.docs.map((d, i) => (
          <li key={d.title} className="rag-doc" style={{ animationDelay: `${i * 140}ms` }}>
            <span className="rag-doc-num">[{i + 1}]</span>
            <div>
              <p className="rag-doc-title">{d.title}</p>
              <p className="rag-doc-snippet">{d.snippet}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="panel-label">{rag.answerLabel}</p>
      <p className="rag-answer" key={`a-${qi}`}>
        {q.answer}
      </p>

      <p className="panel-sample">{t.nodes.sample}</p>
    </div>
  )
}
