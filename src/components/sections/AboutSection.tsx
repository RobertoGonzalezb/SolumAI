import { useLanguage } from '../../i18n/LanguageContext'
import SolumMark from '../brand/SolumMark'

export default function AboutSection() {
  const { t } = useLanguage()
  const a = t.about

  return (
    <section id="nosotros" className="section split">
      <header className="split-head">
        <h2 className="section-title">{a.title}</h2>
        <SolumMark height={56} className="about-mark" />
      </header>

      <div className="split-body about">
        <p className="about-statement">{a.statement}</p>
        <p className="about-body">{a.body}</p>

        <dl className="facts">
          {a.facts.map((f) => (
            <div className="fact" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
