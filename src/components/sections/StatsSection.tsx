import { useLanguage } from '../../i18n/LanguageContext'

/** Tres cifras con fuente enlazada: por qué responder rápido gana obras. */
export default function StatsSection() {
  const { t } = useLanguage()
  const s = t.stats

  return (
    <section id="numeros" className="section stats">
      <header className="stats-head">
        <h2 className="section-title">{s.title}</h2>
        <p className="section-intro">{s.intro}</p>
      </header>

      <ul className="stats-list">
        {s.items.map((item) => (
          <li className="stat" key={item.value}>
            <p className="stat-value">{item.value}</p>
            <p className="stat-text">{item.text}</p>
            <p className="stat-source">
              {s.sourceLabel}:{' '}
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.source}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
