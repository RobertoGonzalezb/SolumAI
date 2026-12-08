import { useLanguage } from '../../i18n/LanguageContext'

export default function MethodSection() {
  const { t } = useLanguage()
  const m = t.method

  return (
    <section id="metodo" className="section split">
      <header className="split-head">
        <h2 className="section-title">{m.title}</h2>
        <p className="section-intro">{m.intro}</p>
      </header>

      <ul className="split-body principles">
        {m.items.map((item) => (
          <li className="principle" key={item.name}>
            <h3 className="principle-name">{item.name}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
