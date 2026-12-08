import { useId, useState, type CSSProperties } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { LEAD_SYSTEM_MONTHLY, LEAD_SYSTEM_SETUP } from '../../config'

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '')

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  onChange: (n: number) => void
}

function Slider({ label, value, min, max, step, display, onChange }: SliderProps) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="calc-field">
      <div className="calc-field-top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--pct': `${pct}%` } as CSSProperties}
      />
    </div>
  )
}

/**
 * Calculadora honesta: la persona elige cuántas obras extra cree ganar; la
 * cuenta solo compara esa ganancia con el costo del primer año del Sistema de
 * respuesta. No inventa tasas de conversión.
 */
export default function CalculatorSection() {
  const { t } = useLanguage()
  const c = t.calculator

  const [jobValue, setJobValue] = useState(60000)
  const [margin, setMargin] = useState(15)
  const [extraJobs, setExtraJobs] = useState(2)
  const [leads, setLeads] = useState(20)

  const profitPerJob = jobValue * (margin / 100)
  const extraProfit = profitPerJob * extraJobs
  const cost = LEAD_SYSTEM_SETUP + 12 * LEAD_SYSTEM_MONTHLY
  const net = extraProfit - cost
  const breakEven = profitPerJob > 0 ? cost / profitPerJob : 0
  const breakEvenText = breakEven < 1 ? breakEven.toFixed(2) : breakEven.toFixed(1)

  return (
    <section id="calculadora" className="section split">
      <header className="split-head">
        <h2 className="section-title">{c.title}</h2>
        <p className="section-intro">{c.intro}</p>
      </header>

      <div className="split-body calc">
        <div className="calc-inputs">
          <Slider
            label={c.jobValue}
            value={jobValue}
            min={5000}
            max={300000}
            step={5000}
            display={usd(jobValue)}
            onChange={setJobValue}
          />
          <Slider
            label={c.margin}
            value={margin}
            min={5}
            max={40}
            step={1}
            display={`${margin}%`}
            onChange={setMargin}
          />
          <Slider
            label={c.extraJobs}
            value={extraJobs}
            min={0}
            max={10}
            step={1}
            display={String(extraJobs)}
            onChange={setExtraJobs}
          />
          <Slider label={c.leads} value={leads} min={5} max={100} step={5} display={String(leads)} onChange={setLeads} />
        </div>

        <div className="calc-results" aria-live="polite">
          <div className="calc-result">
            <p className="calc-result-label">{c.profit}</p>
            <p className="calc-result-value">{usd(extraProfit)}</p>
          </div>
          <div className="calc-result">
            <p className="calc-result-label">{c.cost}</p>
            <p className="calc-result-value calc-result-value--muted">{usd(cost)}</p>
            <p className="calc-result-detail">
              {fill(c.costDetail, { setup: usd(LEAD_SYSTEM_SETUP), monthly: usd(LEAD_SYSTEM_MONTHLY) })}
            </p>
          </div>
          <div className={`calc-result calc-result--net${net < 0 ? ' is-negative' : ''}`}>
            <p className="calc-result-label">{c.net}</p>
            <p className="calc-result-value">{net < 0 ? `−${usd(-net)}` : usd(net)}</p>
          </div>
          <div className="calc-result">
            <p className="calc-result-label">{c.breakEven}</p>
            <p className="calc-result-value calc-result-value--small">{fill(c.breakEvenUnit, { n: breakEvenText })}</p>
            <p className="calc-result-detail">
              {fill(c.context, { jobs: String(extraJobs), leads: String(leads * 12) })}
            </p>
          </div>
        </div>

        <p className="calc-note">{c.note}</p>
      </div>
    </section>
  )
}
