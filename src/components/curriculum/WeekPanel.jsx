import { ChevronLeft, ChevronRight, Lightbulb, Wrench } from 'lucide-react'
import { MissionArt, WeekArt } from './CurriculumArt.jsx'
import Agenda from './Agenda'
import CodeBlock from './CodeBlock'
import PitchFrame from './PitchFrame'
import WeekDot from './WeekDot'

const navButton =
  'group flex min-w-0 items-center gap-3 rounded-lg border border-line bg-canvas px-4 py-3 text-left transition duration-150 hover:border-heading/25 active:scale-[0.99] motion-reduce:transform-none dark:hover:border-heading/30 sm:max-w-[48%]'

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
      <header className="relative overflow-hidden border-b border-line bg-wash p-5 sm:p-8">
        <span
          aria-hidden="true"
          className="curriculum-dots pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-heading">
                <WeekDot lit className="print:hidden" />
                <span>Week {week.number}</span>
              </span>
              <span className="status-tag status-open">{week.minutes} minutes</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl sm:leading-[1.1]">
              {week.title}
            </h3>

            <span className="role-pill mt-4">Big idea</span>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-ink sm:text-[17px]">
              {week.bigIdea}
            </p>
          </div>

          <div className="photo-frame relative w-28 flex-none self-start print:hidden sm:w-36 md:w-40">
            <div className="relative overflow-hidden rounded-[6px] bg-wash px-2 py-3">
              <span
                aria-hidden="true"
                className="curriculum-dots pointer-events-none absolute inset-0 opacity-70"
              />
              <WeekArt
                art={week.art}
                className="relative h-auto w-full text-brand-slate dark:text-brand-teal"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="min-w-0 p-5 sm:p-8">
        <div className="min-w-0">
          <h4 className={subHeading}>{materialsHeading(week)}</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {week.materials.map((item) => (
              <li
                key={item}
                className="inline-flex max-w-full items-center rounded-md border border-line bg-wash px-2.5 py-0.5 text-xs font-medium leading-5 text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
          {week.materialsNote ? (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{week.materialsNote}</p>
          ) : null}
        </div>

        <div className="mt-8 min-w-0">
          <Agenda items={week.agenda} />
        </div>

        {week.steps?.length ? (
          <div className="mt-8 min-w-0">
            <h4 className={subHeading}>Step by step</h4>
            <ol className="mt-4 grid list-none grid-cols-1 gap-5 p-0">
              {week.steps.map((step, i) => (
                <li
                  key={i}
                  className="grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-3 sm:grid-cols-[2.25rem_minmax(0,1fr)] sm:gap-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-md border border-line bg-wash text-[11px] font-semibold text-heading"
                  >
                    {pad(i + 1)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] leading-relaxed text-ink sm:text-base">{step.text}</p>
                    {step.code ? <CodeBlock label={step.code.label} source={step.code.source} /> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {week.tracks?.length ? (
          <div className="mt-8 min-w-0">
            <h4 className={subHeading}>Pick a track</h4>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {week.tracks.map((track) => (
                <div
                  key={track.name}
                  className="min-w-0 rounded-xl border border-line bg-wash p-4 sm:p-5"
                >
                  <p className="font-display text-lg font-extrabold leading-snug tracking-tight text-heading">
                    {track.name}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink">{track.detail}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {week.extras?.length ? (
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-4">
            {week.extras.map((extra) => (
              <div
                key={extra.title}
                className="min-w-0 rounded-xl border border-line bg-wash p-4 sm:p-5"
              >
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
                <p className="mt-2 text-[15px] leading-relaxed text-ink">{extra.detail}</p>
                {extra.code ? <CodeBlock label={extra.code.label} source={extra.code.source} /> : null}
              </div>
            ))}
          </div>
        ) : null}

        {week.missionCards?.length ? (
          <div className="mt-8 min-w-0">
            <h4 className={subHeading}>Pick a mission</h4>

            {week.v1Rule ? (
              <div className="mt-3 rounded-xl border border-line bg-wash p-4 sm:p-5">
                <p className="text-[15px] leading-relaxed text-ink">
                  <span className="font-semibold text-heading">The V1 rule: </span>
                  {week.v1Rule}
                </p>
              </div>
            ) : null}

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {week.missionCards.map((card, i) => (
                <article
                  key={card.id}
                  className="flex min-w-0 flex-col rounded-xl border border-line bg-surface p-5 transition-transform duration-200 motion-reduce:transform-none lg:odd:rotate-[-0.5deg] lg:even:rotate-[0.5deg] lg:hover:rotate-0"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-muted">
                        Mission {pad(i + 1)}
                      </p>
                      <h5 className="mt-1.5 min-w-0 font-display text-xl font-extrabold leading-tight tracking-tight text-heading">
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
                  <p className="role-pill mt-3 w-fit max-w-full [overflow-wrap:anywhere]">
                    {card.concept}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{card.objective}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {week.pitchFrame ? <PitchFrame /> : null}

        {week.watchOuts?.length ? (
          <div className="mt-8 min-w-0 rounded-xl border border-line bg-wash p-5 sm:p-6">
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
                <li key={i} className="flex min-w-0 gap-2.5 text-[15px] leading-relaxed text-ink">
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
                <span className="block text-xs font-medium text-muted">Previous week</span>
                <span className="mt-0.5 block text-sm font-semibold leading-snug text-heading">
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
                <span className="block text-xs font-medium text-muted">Next week</span>
                <span className="mt-0.5 block text-sm font-semibold leading-snug text-heading">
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
