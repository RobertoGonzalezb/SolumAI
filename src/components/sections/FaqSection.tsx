import { useLanguage } from '../../i18n/LanguageContext'

export default function FaqSection() {
  const { t } = useLanguage()
  const f = t.faq

  return (
    <section id="preguntas" className="section split">
      <header className="split-head">
        <h2 className="section-title">{f.title}</h2>
      </header>

      <div className="split-body faq">
        {f.items.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
