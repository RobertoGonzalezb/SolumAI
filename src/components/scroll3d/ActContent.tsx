import type { ActCopy } from '../../i18n/translations'
import Button from '../ui/Button'

interface ActContentProps {
  act: ActCopy
  /** El primer acto es el hero de la página: lleva el único h1. */
  isHero?: boolean
}

/**
 * Contenido de un acto, compartido por la versión 3D (TextColumn) y la
 * estática (StaticFallback) para que ambas cuenten exactamente lo mismo.
 */
export default function ActContent({ act, isHero = false }: ActContentProps) {
  const Heading = isHero ? 'h1' : 'h2'

  return (
    <>
      <p className="eyebrow">{act.eyebrow}</p>
      <Heading className={isHero ? 'narrative-title narrative-title--hero' : 'narrative-title'}>
        {act.headline}
      </Heading>

      {act.body && <p className="narrative-body">{act.body}</p>}

      {act.bullets && (
        <ul className="narrative-bullets">
          {act.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}

      {act.steps && (
        <ol className="narrative-steps">
          {act.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      )}

      {act.ctas && (
        <div className="cta-row">
          {act.ctas.map((c) => (
            <Button key={c.label} href={c.href} kind={c.kind}>
              {c.label}
            </Button>
          ))}
        </div>
      )}
    </>
  )
}
