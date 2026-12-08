import { useEffect, useState } from 'react'
import { useLanguage } from '../../../i18n/LanguageContext'

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Los cuatro pasos de un agente; el paso activo avanza solo (sin movimiento reducido). */
export default function AgentsPanel() {
  const { t } = useLanguage()
  const steps = t.nodes.agents.steps
  const [active, setActive] = useState(0)
  const [reduced] = useState(prefersReducedMotion)

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 1800)
    return () => window.clearInterval(id)
  }, [reduced, steps.length])

  return (
    <ol className="agent-steps">
      {steps.map((step, i) => (
        <li key={step} className={reduced || i === active ? 'is-active' : i < active ? 'is-done' : undefined}>
          <span className="agent-step-dot" aria-hidden="true" />
          <span>{step}</span>
        </li>
      ))}
    </ol>
  )
}
