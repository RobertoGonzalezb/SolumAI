import ScrollNarrative from './components/scroll3d/ScrollNarrative'
import SiteHeader from './components/layout/SiteHeader'
import CaseStudySection from './components/case-study/CaseStudySection'
import MethodSection from './components/sections/MethodSection'
import AboutSection from './components/sections/AboutSection'
import StatsSection from './components/sections/StatsSection'
import OfferSection from './components/sections/OfferSection'
import CalculatorSection from './components/sections/CalculatorSection'
import FieldAiSection from './components/sections/FieldAiSection'
import FaqSection from './components/sections/FaqSection'
import ContactSection from './components/contact/ContactSection'
import SiteFooter from './components/sections/SiteFooter'
import { SHOW_PRICES } from './config'
import { useLanguage } from './i18n/LanguageContext'
import './App.css'

function App() {
  const { t } = useLanguage()

  return (
    <>
      <SiteHeader
        homeHref="#inicio"
        links={t.nav.links}
        cta={{ label: t.nav.cta, short: t.nav.ctaShort, href: '#contacto' }}
        skip={{ label: t.nav.skip, href: '#numeros' }}
        langSwitch={t.nav.langSwitch}
      />

      <main>
        <ScrollNarrative />
        <StatsSection />
        <OfferSection />
        {SHOW_PRICES && <CalculatorSection />}
        <FieldAiSection />
        <CaseStudySection />
        <MethodSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </>
  )
}

export default App
