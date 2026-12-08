import { useEffect, useState } from 'react'
import SolumLogo from '../brand/SolumLogo'
import GlobeIcon from '../brand/GlobeIcon'
import { useLanguage } from '../../i18n/LanguageContext'

interface SiteHeaderProps {
  homeHref: string
  links: { label: string; href: string }[]
  cta: { label: string; short: string; href: string }
  skip: { label: string; href: string }
  langSwitch: string
}

function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

/** Barra fija compartida por la página principal y la de sistemas de IA. */
export default function SiteHeader({ homeHref, links, cta, skip, langSwitch }: SiteHeaderProps) {
  const { lang, toggleLang } = useLanguage()
  const scrolled = useScrolled()

  return (
    <>
      <a className="skip-link" href={skip.href}>
        {skip.label}
      </a>

      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <a href={homeHref} className="nav-logo" aria-label="Solum AI">
          <SolumLogo height={36} />
        </a>

        <nav className="nav-links" aria-label={lang === 'es' ? 'Secciones' : 'Sections'}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="lang-toggle" onClick={toggleLang} aria-label={langSwitch}>
            <GlobeIcon />
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <a className="btn btn--primary nav-cta" href={cta.href}>
            <span className="nav-cta-long">{cta.label}</span>
            <span className="nav-cta-short">{cta.short}</span>
          </a>
        </div>
      </header>
    </>
  )
}
