import { useLanguage } from '../../i18n/LanguageContext'
import { AI_PAGE_HREF } from '../../config'
import Chevron from '../brand/Chevron'
import Button from '../ui/Button'

/** Sistemas de alto valor para contratistas generales; enlaza a la página de sistemas de IA. */
export default function FieldAiSection() {
  const { t } = useLanguage()
  const f = t.fieldAi

  return (
    <section id="field-ai" className="section split field-ai">
      <header className="split-head">
        <h2 className="section-title">{f.title}</h2>
        <p className="section-intro">{f.intro}</p>
      </header>

      <div className="split-body">
        <ul className="offer-list">
          {f.items.map((item) => (
            <li className="offer" key={item.name}>
              <div className="offer-top">
                <h3 className="service-name">
                  <Chevron />
                  {item.name}
                </h3>
                <p className={item.price ? 'offer-price' : 'offer-price offer-price--muted'}>
                  {item.price ?? f.priceOnRequest}
                </p>
              </div>
              <p className="service-what">{item.what}</p>
              {item.steps && (
                <ol className="field-steps">
                  {item.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ul>

        <p className="offer-founding">{f.note}</p>

        <div className="cta-row field-ai-ctas">
          <Button href="#contacto">{f.ctaCall}</Button>
          <Button href={AI_PAGE_HREF} kind="secondary">
            {f.ctaMore}
          </Button>
        </div>
      </div>
    </section>
  )
}
