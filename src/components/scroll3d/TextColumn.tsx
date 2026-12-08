import type { Ref } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import ActContent from './ActContent'

interface TextColumnProps {
  rightRef?: Ref<HTMLDivElement>
  trackRef?: Ref<HTMLDivElement>
}

/**
 * Los cinco bloques de texto, copy desde i18n/translations.ts. El track se
 * traslada verticalmente vía transform (escrito por ScrollNarrative en cada
 * tick de rAF) — nunca con estado de React, para que el scroll siga al dedo
 * del usuario sin el retraso de un render.
 */
export default function TextColumn({ rightRef, trackRef }: TextColumnProps) {
  const { t } = useLanguage()

  return (
    <div className="narrative-right" ref={rightRef}>
      <div className="narrative-track" ref={trackRef}>
        {t.acts.map((act, i) => (
          <div className="narrative-block" key={i}>
            <ActContent act={act} isHero={i === 0} />
          </div>
        ))}
      </div>
    </div>
  )
}
