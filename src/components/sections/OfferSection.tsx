import { useLanguage } from '../../i18n/LanguageContext'
import { SHOW_PRICES } from '../../config'
import Chevron from '../brand/Chevron'
import Button from '../ui/Button'

export default function OfferSection() {
  const { t } = useLanguage()
  const o = t.offer

  return (
    <section id="oferta" className="section split">
      <header className="split-head">
        <h2 className="section-title">{o.title}</h2>
        <p className="section-intro">{o.intro}</p>
      </header>

      <div className="split-body">
        <ul className="offer-list">
          {o.items.map((item) => (
            <li className="offer" key={item.name}>
              <div className="offer-top">
                <h3 className="service-name">
                  <Chevron />
                  {item.name}
                </h3>
                {SHOW_PRICES && <p className="offer-price">{item.price}</p>}
              </div>
              <p className="service-what">{item.what}</p>
              {item.includes && (
                <ul className="offer-includes">
                  {item.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {SHOW_PRICES && <p className="offer-founding">{o.founding}</p>}

        <div className="offer-cta">
          <Button href="#contacto">{o.cta}</Button>
        </div>
      </div>
    </section>
  )
}
