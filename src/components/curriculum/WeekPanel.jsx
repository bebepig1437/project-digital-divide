import { ChevronLeft, ChevronRight, Lightbulb, Wrench } from 'lucide-react'
import { MissionArt } from './CurriculumArt.jsx'
import Agenda from './Agenda'
import CodeBlock from './CodeBlock'
import PitchFrame from './PitchFrame'
import WeekDot from './WeekDot'

const navButton =
  'group inline-flex min-w-0 items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors duration-150 hover:bg-wash active:scale-[0.99] motion-reduce:transform-none sm:max-w-[48%]'

const subHeading = 'font-display text-lg font-extrabold tracking-tight text-heading'
const numeral = 'font-display text-xl font-extrabold leading-[1.08] tracking-tight tabular-nums'
const pad = (number) => String(number).padStart(2, '0')

function materialsHeading(week) {
  return week.materialsNote && /per team/i.test(week.materialsNote)
    ? 'Materials (per team)'
    : 'Materials (per pair)'
}

export default function WeekPanel({ week, prev, next, onSelect }) {
  return (
    <>
      <header className="border-b border-line pb-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-heading">
              <WeekDot lit className="print:hidden" />
              <span>Week {week.number}</span>
            </span>
            <p className="text-sm font-medium text-ink">{week.minutes} minutes</p>
          </div>

          <h3 className="font-display text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl sm:leading-[1.1]">
            {week.title}
          </h3>

          <p className="max-w-2xl text-base leading-relaxed text-ink sm:text-[17px]">
            {week.bigIdea}
          </p>
        </div>
      </header>

      <div className="min-w-0 py-6 sm:py-7">
        <div className="min-w-0">
          <h4 className={subHeading}>{materialsHeading(week)}</h4>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
            {week.materials.join(' · ')}
          </p>
          {week.materialsNote ? (
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">{week.materialsNote}</p>
          ) : null}
        </div>

        <div className="mt-8 min-w-0">
          <Agenda items={week.agenda} />
        </div>

        {week.steps?.length ? (
          <div className="mt-8 min-w-0 border-t border-line pt-6">
            <h4 className={subHeading}>Step by step</h4>
            <ol className="mt-4 grid list-none grid-cols-1 gap-5 p-0">
              {week.steps.map((step, i) => (
                <li
                  key={i}
                  className="grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-3 sm:grid-cols-[2.25rem_minmax(0,1fr)] sm:gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="pt-0.5 text-sm font-semibold tabular-nums text-heading"
                  >
                    {pad(i + 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base leading-relaxed text-ink">{step.text}</p>
                    {step.code ? <CodeBlock label={step.code.label} source={step.code.source} /> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {week.tracks?.length ? (
          <div className="mt-8 min-w-0 border-t border-line pt-6">
            <h4 className={subHeading}>Pick a track</h4>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {week.tracks.map((track) => (
                <div key={track.name} className="min-w-0">
                  <p className="font-display text-lg font-extrabold leading-snug tracking-tight text-heading">
                    {track.name}
                  </p>
                  <p className="mt-1.5 text-base leading-relaxed text-ink">{track.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {week.extras?.length ? (
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 border-t border-line pt-6">
            {week.extras.map((extra) => (
              <div key={extra.title} className="min-w-0">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Lightbulb
                    size={16}
                    strokeWidth={2.25}
                    className="flex-none text-brand-teal"
                    aria-hidden="true"
                  />
                  <h4 className="min-w-0 font-display text-lg font-extrabold tracking-tight text-heading">
                    {extra.title}
                  </h4>
                </div>
                <p className="mt-2 text-base leading-relaxed text-ink">{extra.detail}</p>
                {extra.code ? <CodeBlock label={extra.code.label} source={extra.code.source} /> : null}
              </div>
            ))}
          </div>
        ) : null}

        {week.missionCards?.length ? (
          <div className="mt-8 min-w-0 border-t border-line pt-6">
            <h4 className={subHeading}>Pick a mission</h4>

            {week.v1Rule ? (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink">
                <span className="font-semibold text-heading">The V1 rule: </span>
                {week.v1Rule}
              </p>
            ) : null}

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {week.missionCards.map((card, i) => (
                <article key={card.id} className="min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">Mission {pad(i + 1)}</p>
                      <h5 className="mt-1 min-w-0 font-display text-xl font-extrabold leading-tight tracking-tight text-heading">
                        {card.name}
                      </h5>
                    </div>
                    <div className="w-16 flex-none print:hidden sm:w-20">
                      <MissionArt
                        art={card.art}
                        className="h-auto w-full text-brand-slate dark:text-brand-teal"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-ink [overflow-wrap:anywhere]">
                    {card.concept}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-ink">{card.objective}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {week.pitchFrame ? <PitchFrame /> : null}

        {week.watchOuts?.length ? (
          <div className="mt-8 min-w-0 border-t border-line pt-6">
            <div className="flex items-center gap-2.5">
              <Wrench
                size={16}
                strokeWidth={2.25}
                className="flex-none text-brand-teal"
                aria-hidden="true"
              />
              <h4 className="min-w-0 font-display text-lg font-extrabold tracking-tight text-heading">
                Instructor notes
              </h4>
            </div>
            <ul className="mt-3 grid list-none grid-cols-1 gap-2.5 p-0">
              {week.watchOuts.map((note, i) => (
                <li key={i} className="flex min-w-0 gap-2.5 text-base leading-relaxed text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-brand-teal"
                  />
                  <span className="min-w-0">{note}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <nav
          aria-label="Previous and next week"
          className="mt-9 flex flex-col gap-3 border-t border-line pt-6 print:hidden sm:flex-row sm:items-stretch sm:justify-between"
        >
          {prev ? (
            <button
              type="button"
              onClick={() => onSelect(prev.number)}
              className={`${navButton} sm:mr-auto`}
            >
              <ChevronLeft
                size={16}
                className="flex-none text-brand-teal transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <span className={`${numeral} flex-none text-heading`} aria-hidden="true">
                {pad(prev.number)}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">Previous week</span>
                <span className="mt-0.5 block text-base font-semibold leading-snug text-heading">
                  {prev.title}
                </span>
              </span>
            </button>
          ) : (
            <span className="hidden sm:block" aria-hidden="true" />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => onSelect(next.number)}
              className={`${navButton} sm:ml-auto sm:text-right`}
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">Next week</span>
                <span className="mt-0.5 block text-base font-semibold leading-snug text-heading">
                  {next.title}
                </span>
              </span>
              <span className={`${numeral} flex-none text-heading`} aria-hidden="true">
                {pad(next.number)}
              </span>
              <ChevronRight
                size={16}
                className="flex-none text-brand-teal transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </button>
          ) : null}
        </nav>
      </div>
    </>
  )
}
