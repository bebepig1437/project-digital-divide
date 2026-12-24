const SEGMENT_TONES = [
  'bg-brand-slate dark:bg-brand-teal',
  'bg-brand-mid dark:bg-brand-cyan',
  'bg-heading/50',
  'bg-heading/25',
]

export default function Agenda({ items, tone = 'surface' }) {
  const total = items.reduce((sum, item) => sum + item.minutes, 0)
  const summary = `Agenda: ${items.map((item) => item.minutes).join(', ')} minutes.`
  const subtle = tone === 'wash' ? 'text-ink' : 'text-muted'

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className="font-display text-lg font-extrabold tracking-tight text-heading">Agenda</h4>
        <span className={`text-xs font-medium ${subtle}`}>{total} minutes</span>
      </div>

      <div
        role="img"
        aria-label={summary}
        className="agenda-bar mt-3 flex h-3.5 w-full items-stretch gap-[3px] overflow-hidden rounded-full bg-canvas p-[3px]"
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{ flexGrow: item.minutes, flexBasis: 0 }}
            className={`block min-w-0 rounded-full ${SEGMENT_TONES[i % SEGMENT_TONES.length]}`}
          />
        ))}
      </div>

      <ol className="mt-4 grid list-none grid-cols-1 gap-3.5 p-0">
        {items.map((item, i) => (
          <li
            key={i}
            className="grid min-w-0 grid-cols-[4.9rem_minmax(0,1fr)] gap-3 sm:grid-cols-[5.5rem_minmax(0,1fr)]"
          >
            <span className="flex items-start gap-2 pt-0.5">
              <span
                aria-hidden="true"
                className={`mt-[5px] h-2 w-2 flex-none rounded-full ${SEGMENT_TONES[i % SEGMENT_TONES.length]}`}
              />
              <span className="text-xs font-semibold leading-5 text-heading">
                {item.minutes} min
              </span>
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-snug text-heading">{item.title}</p>
              {item.detail ? (
                <p className={`mt-1 text-[15px] leading-relaxed ${subtle}`}>{item.detail}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
