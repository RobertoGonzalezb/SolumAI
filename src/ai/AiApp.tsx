import { useCallback, useState } from 'react'
import SiteHeader from '../components/layout/SiteHeader'
import ContactSection from '../components/contact/ContactSection'
import SiteFooter from '../components/sections/SiteFooter'
import Button from '../components/ui/Button'
import Chevron from '../components/brand/Chevron'
import NodeDialog from '../components/nodes/NodeDialog'
import NodeIcon from '../components/nodes/NodeIcon'
import { NODE_LAYOUT, type NodeKey } from '../components/nodes/nodeTypes'
import { PrivateAiDiagram } from '../components/nodes/panels/PrivateAiPanel'
import { HOME_HREF } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { aiPageCopy } from '../i18n/aiPage'
import '../App.css'
import './ai.css'

const SHIELD = 'M50,0 L100,21.6 L100,64.8 L50,108 L0,64.8 L0,21.6 Z M50,28.08 L82,60.48 L66,60.48 L50,44.28 L34,60.48 L18,60.48 Z'

/** El escudo con los cuatro nodos siempre activos: cada uno abre su panel. */
function AiDiamond({ onOpen }: { onOpen: (key: NodeKey) => void }) {
  const { t } = useLanguage()
  return (
    <div className="ai-diamond">
      <svg className="ai-diamond-shield" viewBox="0 0 100 108" aria-hidden="true">
        <defs>
          <linearGradient id="ai-shield-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d6a37a" />
            <stop offset="0.55" stopColor="#9a6a43" />
            <stop offset="1" stopColor="#4a3726" />
          </linearGradient>
        </defs>
        <path d={SHIELD} fill="url(#ai-shield-fill)" fillRule="evenodd" />
      </svg>

      <div className="node-overlay is-active ai-diamond-nodes">
        <svg className="node-connectors" viewBox="0 0 100 100" aria-hidden="true">
          <g stroke="#2a211a" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <line x1="50" y1="18" x2="16" y2="52" />
            <line x1="16" y1="52" x2="50" y2="86" />
            <line x1="50" y1="86" x2="84" y2="52" />
            <line x1="84" y1="52" x2="50" y2="18" />
          </g>
        </svg>
        {NODE_LAYOUT.map((n) => (
          <button
            key={n.key}
            type="button"
            className={`node-btn node-btn--${n.pos} node-btn--${n.tone}`}
            onClick={() => onOpen(n.key)}
            aria-label={`${t.nodes[n.key].name} (${t.nodes[n.key].tech})`}
            aria-haspopup="dialog"
          >
            <NodeIcon name={n.key} className="node-btn-icon" />
          </button>
        ))}
      </div>
      <p className="ai-diamond-hint">{t.nodes.hint}</p>
    </div>
  )
}

export default function AiApp() {
  const { lang, t } = useLanguage()
  const c = aiPageCopy[lang]
  const [openNode, setOpenNode] = useState<NodeKey | null>(null)
  const closeNode = useCallback(() => setOpenNode(null), [])

  return (
    <>
      <SiteHeader
        homeHref={HOME_HREF}
        links={c.nav.links}
        cta={{ label: c.nav.cta, short: c.nav.ctaShort, href: '#contacto' }}
        skip={{ label: c.nav.skip, href: '#sistemas' }}
        langSwitch={t.nav.langSwitch}
      />

      <main>
        <section className="ai-hero">
          <div className="ai-hero-text">
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1 className="ai-hero-title">{c.hero.title}</h1>
            <p className="ai-hero-body">{c.hero.body}</p>
            <div className="cta-row">
              <Button href="#contacto">{c.hero.ctaPrimary}</Button>
              <Button href="#llm-privado" kind="secondary">
                {c.hero.ctaSecondary}
              </Button>
            </div>
          </div>
          <AiDiamond onOpen={setOpenNode} />
        </section>

        <section id="sistemas" className="section split">
          <header className="split-head">
            <h2 className="section-title">{c.systems.title}</h2>
            <p className="section-intro">{c.systems.intro}</p>
          </header>
          <ul className="split-body offer-list">
            {c.systems.items.map((item) => (
              <li className="offer" key={item.name}>
                <div className="offer-top">
                  <h3 className="service-name">
                    <Chevron />
                    {item.name}
                  </h3>
                  <p className={item.price ? 'offer-price' : 'offer-price offer-price--muted'}>
                    {item.price ?? c.systems.priceOnRequest}
                  </p>
                </div>
                <p className="service-what">{item.what}</p>
                <ul className="offer-includes">
                  {item.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section id="llm-privado" className="section split ai-llm">
          <header className="split-head">
            <h2 className="section-title">{c.llm.title}</h2>
            <p className="ai-llm-price">{c.llm.price}</p>
            <p className="section-intro">{c.llm.lead}</p>
          </header>
          <div className="split-body">
            <PrivateAiDiagram labels={c.llm.diagram} />
            <p className="panel-label ai-llm-label">{c.llm.includesLabel}</p>
            <ul className="offer-includes ai-llm-includes">
              {c.llm.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="ai-llm-when">
              <h3>{c.llm.whenTitle}</h3>
              <p>{c.llm.when}</p>
            </div>
            <div className="cta-row ai-llm-cta">
              <Button href="#contacto">{c.nav.cta}</Button>
            </div>
          </div>
        </section>

        <section id="proceso" className="section">
          <header className="ai-process-head">
            <h2 className="section-title">{c.process.title}</h2>
            <p className="section-intro">{c.process.intro}</p>
          </header>
          <ol className="ai-process">
            {c.process.steps.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="principios" className="section split">
          <header className="split-head">
            <h2 className="section-title">{c.principles.title}</h2>
            <p className="section-intro">{c.principles.intro}</p>
          </header>
          <ul className="split-body principles">
            {c.principles.items.map((item) => (
              <li className="principle" key={item.name}>
                <h3 className="principle-name">{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="industrias" className="section split">
          <header className="split-head">
            <h2 className="section-title">{c.industries.title}</h2>
          </header>
          <div className="split-body">
            <dl className="facts ai-industries">
              {c.industries.items.map((i) => (
                <div className="fact" key={i.name}>
                  <dt>{i.name}</dt>
                  <dd>{i.text}</dd>
                </div>
              ))}
            </dl>
            <p className="ai-home-link">
              <a href={HOME_HREF}>{c.industries.homeLink}</a>
            </p>
          </div>
        </section>

        <ContactSection heading={c.contact.heading} sub={c.contact.sub} />
      </main>

      <SiteFooter tagline={c.footerTagline} />
      <NodeDialog openKey={openNode} onClose={closeNode} ctaLabel={c.nav.cta} />
    </>
  )
}
