import { useLanguage } from '../../i18n/LanguageContext'
import { CASE_STUDY_URL, SHOW_CASE_STUDY_CLIENT } from '../../config'
import Button from '../ui/Button'

export default function CaseStudySection() {
  const { t } = useLanguage()
  const cs = SHOW_CASE_STUDY_CLIENT ? t.caseStudyNamed : t.caseStudy
  const blocks = [cs.problem, cs.approach, cs.result]

  return (
    <section id="caso-de-estudio" className="section case-study">
      <div className="case-study-intro">
        <h2 className="section-title">{cs.eyebrow}</h2>
        <p className="case-study-meta">{cs.meta}</p>
      </div>

      <p className="case-study-framing">{t.caseStudyFraming}</p>

      <p className="case-study-heading">{cs.headline}</p>

      <ol className="case-study-grid">
        {blocks.map((text, i) => (
          <li className="case-study-block" key={cs.labels[i]}>
            <h3 className="case-study-label">{cs.labels[i]}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>

      {SHOW_CASE_STUDY_CLIENT && (
        <p className="case-study-link">
          {t.caseStudyNamed.linkLabel}{' '}
          <a href={CASE_STUDY_URL} target="_blank" rel="noopener noreferrer">
            vidasaludisapre.cl
          </a>
        </p>
      )}

      <div className="case-study-cta">
        <p>{t.caseStudyCta.text}</p>
        <Button href="#contacto">{t.caseStudyCta.button}</Button>
      </div>
    </section>
  )
}
