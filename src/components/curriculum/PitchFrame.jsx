import { pitchFrame, pitchNote } from '../../data/curriculum'

function PitchLine({ text }) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, i) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span key={i} className="font-semibold text-heading">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

export default function PitchFrame({ level = 4 }) {
  const Heading = level === 3 ? 'h3' : 'h4'
  const lastIndex = pitchFrame.length - 1

  return (
    <div className="pitch-frame mt-8 min-w-0 border-t border-line pt-6">
      <Heading className="font-display text-lg font-extrabold tracking-tight text-heading">
        The 60-second pitch frame
      </Heading>

      <ol className="mt-3 grid list-none grid-cols-1 gap-3 p-0">
        {pitchFrame.map((line, i) => (
          <li key={i} className="min-w-0 text-base font-medium leading-relaxed text-ink">
            <PitchLine text={line} />
            {i === lastIndex && pitchNote ? (
              <span className="block pt-1 text-sm font-normal leading-relaxed text-ink sm:inline sm:pl-2 sm:pt-0">
                ({pitchNote})
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      <p className="mt-3 text-sm leading-relaxed text-ink">
        Write it on the board. Teams fill in the brackets.
      </p>
    </div>
  )
}
