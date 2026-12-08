import { useLanguage } from '../../i18n/LanguageContext'
import { CAL_URL, CONTACT_EMAIL } from '../../config'
import SolumLogo from '../brand/SolumLogo'

export default function SiteFooter({ tagline }: { tagline?: string } = {}) {
  const { t } = useLanguage()
  const f = t.footer

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <SolumLogo height={34} />
          <p>{tagline ?? f.tagline}</p>
          <p className="site-footer-location">{f.location}</p>
        </div>

        <dl className="site-footer-links">
          <div>
            <dt>{f.email}</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </dd>
          </div>
          <div>
            <dt>{f.booking}</dt>
            <dd>
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                cal.com/{CAL_URL.split('/').pop()}
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <p className="site-footer-legal">© {new Date().getFullYear()} Solum AI</p>
    </footer>
  )
}
