import CalEmbed from './CalEmbed'
import { useLanguage } from '../../i18n/LanguageContext'
import { CAL_URL, CONTACT_EMAIL } from '../../config'

export default function ContactSection({ heading, sub }: { heading?: string; sub?: string } = {}) {
  const { t } = useLanguage()
  const c = t.contact

  return (
    <section id="contacto" className="section contact-section">
      <h2 className="contact-heading">{heading ?? c.heading}</h2>
      <p className="contact-sub">{sub ?? c.sub}</p>

      <div className="cal-embed-frame">
        <CalEmbed title={c.calTitle} />
      </div>

      <div className="contact-alt">
        <p>
          {c.calFallback}{' '}
          <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
            {c.calFallbackLink}
          </a>
        </p>
        <p>
          {c.directPrefix} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </section>
  )
}
