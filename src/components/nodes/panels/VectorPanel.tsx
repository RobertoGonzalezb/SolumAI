import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useLanguage } from '../../../i18n/LanguageContext'
import { POINTS, QUERIES, nearest, type Vec3 } from '../../../data/vectorDemo'
import QuestionPicker from './QuestionPicker'

const W = 520
const H = 360
const CX = 260
const CY = 184
const SCALE = 140
const AXES: { label: string; dir: Vec3 }[] = [
  { label: 'X', dir: [1, 0, 0] },
  { label: 'Y', dir: [0, 1, 0] },
  { label: 'Z', dir: [0, 0, 1] },
]

/** Rota el punto (yaw alrededor de Y, pitch alrededor de X) y lo proyecta en 2D. */
function project(v: Vec3, yaw: number, pitch: number) {
  const [x, y, z] = v
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw)
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw)
  const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch)
  const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch)
  return { x: CX + x1 * SCALE, y: CY - y2 * SCALE, depth: z2 }
}

const scaled = (v: Vec3, k: number): Vec3 => [v[0] * k, v[1] * k, v[2] * k]
const fmtVec = (v: Vec3) => `[${v.map((n) => n.toFixed(2)).join(', ')}]`
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/**
 * Espacio vectorial de juguete en 3D: arrastrar gira el gráfico; elegir una
 * pregunta mueve el punto de la pregunta y enciende los 3 vectores más
 * cercanos, con su similitud coseno real calculada sobre estos vectores.
 */
export default function VectorPanel() {
  const { t } = useLanguage()
  const vec = t.nodes.vectors
  const questions = t.nodes.rag.questions.map((x) => x.q)

  const [qi, setQi] = useState(0)
  const [yaw, setYaw] = useState(-0.65)
  const [pitch, setPitch] = useState(0.38)
  const [focusId, setFocusId] = useState<string | null>(null)
  const interacted = useRef(false)
  const drag = useRef<{ x: number; y: number } | null>(null)

  // Giro lento automático hasta que la persona toca el gráfico.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const spin = () => {
      if (!interacted.current) setYaw((y) => y + 0.0035)
      raf = requestAnimationFrame(spin)
    }
    raf = requestAnimationFrame(spin)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    interacted.current = true
    drag.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    const dy = e.clientY - drag.current.y
    drag.current = { x: e.clientX, y: e.clientY }
    setYaw((y) => y + dx * 0.01)
    setPitch((p) => clamp(p + dy * 0.01, -1.2, 1.2))
  }
  const onPointerUp = () => {
    drag.current = null
  }
  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const step = 0.12
    if (e.key === 'ArrowLeft') setYaw((y) => y - step)
    else if (e.key === 'ArrowRight') setYaw((y) => y + step)
    else if (e.key === 'ArrowUp') setPitch((p) => clamp(p - step, -1.2, 1.2))
    else if (e.key === 'ArrowDown') setPitch((p) => clamp(p + step, -1.2, 1.2))
    else return
    interacted.current = true
    e.preventDefault()
  }

  const query = QUERIES.at(qi) ?? QUERIES[0]
  const near = nearest(query, 3)
  const nearRank = new Map(near.map((n, i) => [n.point.id, i + 1]))
  const q2 = project(query, yaw, pitch)
  const drawn = POINTS.map((p) => ({ ...p, ...project(p.v, yaw, pitch) })).sort((a, b) => a.depth - b.depth)
  const focused = POINTS.find((p) => p.id === focusId)

  return (
    <div className="vectors">
      <QuestionPicker label={vec.queryLabel} questions={questions} value={qi} onChange={setQi} />

      <svg
        className="vector-chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${vec.name}. ${vec.dragHint}.`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <g className="vector-axes">
          {AXES.map((a) => {
            const from = project(scaled(a.dir, -1.1), yaw, pitch)
            const to = project(scaled(a.dir, 1.1), yaw, pitch)
            const tip = project(scaled(a.dir, 1.24), yaw, pitch)
            return (
              <g key={a.label}>
                <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
                <text x={tip.x} y={tip.y} textAnchor="middle" dominantBaseline="middle">
                  {a.label}
                </text>
              </g>
            )
          })}
        </g>

        <g className="vector-links">
          {near.map((n) => {
            const p = project(n.point.v, yaw, pitch)
            return <line key={n.point.id} x1={q2.x} y1={q2.y} x2={p.x} y2={p.y} />
          })}
        </g>

        <g className="vector-points">
          {drawn.map((p) => {
            const rank = nearRank.get(p.id)
            const r = (rank ? 8 : 5) + p.depth * 1.5
            return (
              <g
                key={p.id}
                className={rank ? 'vector-point is-near' : 'vector-point'}
                onPointerEnter={() => setFocusId(p.id)}
                onClick={() => setFocusId(p.id)}
              >
                <circle cx={p.x} cy={p.y} r={Math.max(3, r)} />
                {rank && (
                  <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central">
                    {rank}
                  </text>
                )}
              </g>
            )
          })}
        </g>

        <g className="vector-query">
          <rect x={q2.x - 7} y={q2.y - 7} width="14" height="14" transform={`rotate(45 ${q2.x} ${q2.y})`} />
        </g>
      </svg>

      <p className="vector-hint">
        {vec.dragHint}
        {focused && (
          <>
            {' · '}
            <strong>{vec.phrases[focused.id]}</strong> {fmtVec(focused.v)}
          </>
        )}
      </p>

      <dl className="vector-readout">
        <div className="vector-row vector-row--query">
          <dt>
            <span className="vector-key vector-key--query" aria-hidden="true" />
            {vec.queryLabel}
          </dt>
          <dd className="vector-values">{fmtVec(query)}</dd>
          <dd />
        </div>
        {near.map((n, i) => (
          <div className="vector-row" key={n.point.id}>
            <dt>
              <span className="vector-key">{i + 1}</span>
              {vec.phrases[n.point.id]}
            </dt>
            <dd className="vector-values">{fmtVec(n.point.v)}</dd>
            <dd className="vector-score">
              {n.score.toFixed(2)} {vec.scoreLabel}
            </dd>
          </div>
        ))}
      </dl>

      <p className="panel-sample">
        {vec.note} {t.nodes.sample}.
      </p>
    </div>
  )
}
