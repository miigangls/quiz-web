type Props = {
  question: string
  options: string[]
  selected?: string
  onSelect: (value: string) => void
}

export default function QuestionCard({ question, options, selected, onSelect }: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium" dangerouslySetInnerHTML={{ __html: question }} />
      <fieldset aria-label="Options" className="space-y-2">
        {options.map((opt, idx) => {
          const id = `opt-${idx}`
          return (
            <div key={id} className="flex items-center gap-2">
              <input
                id={id}
                type="radio"
                name="answer"
                value={opt}
                checked={selected === opt}
                onChange={() => onSelect(opt)}
                className="h-4 w-4"
                aria-checked={selected === opt}
                aria-labelledby={`${id}-label`}
              />
              <label id={`${id}-label`} htmlFor={id} className="cursor-pointer">
                {opt}
              </label>
            </div>
          )
        })}
      </fieldset>
    </div>
  )
}


