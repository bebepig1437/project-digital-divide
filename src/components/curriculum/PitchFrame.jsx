import { pitchFrame, pitchNote } from '../../data/curriculum'

function PitchLine({ text }) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, i) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span
        key={i}
        className="rounded-md bg-brand-pale/60 px-1.5 py-0.5 font-mono text-[0.82em] font-medium text-brand-slate dark:bg-brand-cyan/15 dark:text-brand-cyan"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

export default function PitchFrame({ tone = 'wash', level = 4 }) {
  const Heading = level === 3 ? 'h3' : 'h4'
  const toneClass = tone === 'surface' ? 'bg-surface' : 'bg-wash'
  const lastIndex = pitchFrame.length - 1

  return (
    <div className="mt-8 min-w-0">
      <Heading className="font-display text-lg font-bold tracking-tight text-heading">
        The 60-second pitch frame
      </Heading>

      <div
        className={`relative mt-3 min-w-0 overflow-hidden rounded-[14px] border-[1.5px] border-line py-5 pl-7 pr-5 sm:py-6 sm:pl-8 sm:pr-6 ${toneClass}`}
      >
        <span aria-hidden="true" className="accent-bar absolute inset-y-0 left-0 w-1.5" />
        <ol className="grid list-none grid-cols-1 gap-3.5 p-0">
          {pitchFrame.map((line, i) => (
            <li
              key={i}
              className="min-w-0 text-[15px] font-medium leading-relaxed text-ink sm:text-base"
            >
              <PitchLine text={line} />
              {i === lastIndex && pitchNote ? (
                <span className="block pt-1 text-sm font-normal leading-relaxed text-muted sm:inline sm:pl-2 sm:pt-0">
                  ({pitchNote})
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-muted">
        Write it on the board. Teams fill in the brackets.
      </p>
    </div>
  )
}
