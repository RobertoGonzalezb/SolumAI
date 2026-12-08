interface QuestionPickerProps {
  label: string
  questions: string[]
  value: number
  onChange: (i: number) => void
}

/** Grupo de botones tipo "chip" para elegir la pregunta de ejemplo. */
export default function QuestionPicker({ label, questions, value, onChange }: QuestionPickerProps) {
  return (
    <div className="question-picker" role="group" aria-label={label}>
      <p className="panel-label">{label}</p>
      <div className="question-chips">
        {questions.map((q, i) => (
          <button
            key={q}
            type="button"
            className={`question-chip${i === value ? ' is-selected' : ''}`}
            aria-pressed={i === value}
            onClick={() => onChange(i)}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
