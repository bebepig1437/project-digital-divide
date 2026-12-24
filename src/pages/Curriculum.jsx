import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { capstone, safetyRules, weeks } from '../data/curriculum'
import { photos } from '../data/photos'
import { SafetyIcon } from '../components/curriculum/CurriculumArt.jsx'
import Agenda from '../components/curriculum/Agenda'
import PitchFrame from '../components/curriculum/PitchFrame'
import WeekExplorer from '../components/curriculum/WeekExplorer'
import '../components/curriculum/curriculum.css'

const WEEK_HASH = /^#week-([1-8])$/

function weekFromHash(hash) {
  const match = WEEK_HASH.exec(hash)
  return match ? Number(match[1]) : null
}

const overviewGrid =
  'grid-cols-[3.25rem_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,1.05fr)_minmax(0,1fr)]'
const overviewWire =
  'curriculum-wire absolute bottom-0 left-[41px] top-0 z-10 w-0.5 lg:left-[25px] print:hidden'
const overviewLabel =
  'mb-0.5 block text-sm font-medium leading-none text-ink lg:hidden print:hidden'

function SignalNode({ lit = false, onWash = false }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'relative z-20 flex h-5 w-5 flex-none items-center justify-center rounded-full ring-4 transition-colors duration-150 print:hidden',
        onWash ? 'ring-wash' : 'ring-surface group-hover:ring-wash',
      ].join(' ')}
    >
      <span
        className={[
          'h-2.5 w-2.5 rounded-full transition-colors duration-150',
          lit ? 'bg-brand-teal' : 'bg-line group-hover:bg-brand-teal/75',
        ].join(' ')}
      />
    </span>
  )
}

export default function Curriculum() {
  const [activeWeek, setActiveWeek] = useState(() =>
    typeof window === 'undefined' ? 1 : (weekFromHash(window.location.hash) ?? 1),
  )

  useEffect(() => {
    const onHashChange = () => {
      const week = weekFromHash(window.location.hash)
      if (week) setActiveWeek(week)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const selectWeek = useCallback((number, options = {}) => {
    const next = Math.min(weeks.length, Math.max(1, number))
    setActiveWeek(next)
    if (typeof window === 'undefined') return
    const url = `${window.location.pathname}${window.location.search}#week-${next}`
    window.history.replaceState(null, '', url)
    if (options.scrollToExplorer) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      requestAnimationFrame(() => {
        document.getElementById('weeks')?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    }
  }, [])

  return (
    <>
      <Seo {...seo.curriculum} />

      {/* Hero */}
      <section>
        <div className="container-content pb-12 pt-12 sm:pb-16 sm:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div className="min-w-0">
              <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-heading sm:text-6xl sm:leading-[1.08]">
                Eight weeks, one Arduino, built in pairs.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
                Our Arduino workshop is a separate program from our laptop work. Eight weekly sessions
                run 60 minutes each for pairs sharing one Arduino Uno kit. Pairs wire a circuit, write
                the code, and leave with something that blinks, buzzes, or moves. The program ends
                with Demo Day, a 90-minute showcase.
              </p>
            </div>

            <figure className="min-w-0 print:hidden">
              <img
                src={photos.laptopStacks.src}
                alt={photos.laptopStacks.alt}
                width="800"
                height="533"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 text-sm text-ink">
                Stacks of Dell Latitude 3130s during a build session.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Safety rules */}
      <section id="safety" className="scroll-mt-24 border-y border-line bg-wash py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
            Four rules before you plug in
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
            Read these out loud before the first wire goes in. The same four rules apply every week.
          </p>

          <ul className="mt-8 grid list-none gap-x-10 p-0 sm:grid-cols-2">
            {safetyRules.map((rule) => (
              <li key={rule.id} className="flex gap-4 border-t border-line py-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 flex-none items-center justify-center"
                >
                  <SafetyIcon
                    name={rule.id}
                    className="h-9 w-9 text-brand-slate dark:text-brand-teal"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-extrabold leading-snug tracking-tight text-heading">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-ink">{rule.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Eight-week overview */}
      <section id="overview" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
            Eight weeks at a glance
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
            Each week adds one new idea and one new part. Every weekly session is 60 minutes, built for
            pairs. The program ends with a 90-minute Demo Day.
          </p>

          <ol className="relative mt-8 list-none border-t border-line p-0">
            {weeks.map((week) => {
              const isActive = activeWeek === week.number
              return (
                <li key={week.number}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectWeek(week.number, { scrollToExplorer: true })}
                    className={[
                      'group relative grid w-full items-start gap-x-3 gap-y-2 rounded-lg px-4 py-4 text-left transition-colors duration-150 active:scale-[0.995] motion-reduce:transform-none lg:items-center lg:gap-x-5 lg:gap-y-0',
                      overviewGrid,
                      isActive ? 'bg-wash' : 'hover:bg-wash',
                    ].join(' ')}
                  >
                    <span aria-hidden="true" className={overviewWire} />

                    <span className="relative z-20 flex flex-col items-center gap-1.5 lg:flex-row lg:gap-3">
                      <SignalNode lit={isActive} onWash={isActive} />
                      <span
                        className={[
                          'font-display text-2xl font-extrabold leading-[1.08] tabular-nums transition-colors duration-150 sm:text-3xl sm:leading-[1.08]',
                          isActive ? 'text-heading' : 'text-ink group-hover:text-heading',
                        ].join(' ')}
                      >
                        {String(week.number).padStart(2, '0')}
                      </span>
                    </span>

                    <span className="min-w-0">
                      <span className="block font-display text-lg font-extrabold leading-snug tracking-tight text-heading sm:text-xl">
                        {week.title}
                      </span>
                      <span className={`${overviewLabel} mt-2`}>Core concept</span>
                      <span className="mt-1 block text-base leading-relaxed text-ink">
                        {week.coreConcept}
                      </span>
                    </span>

                    <span className="col-start-2 min-w-0 text-base leading-relaxed text-ink lg:col-start-auto">
                      <span className={overviewLabel}>Takeaway</span>
                      {week.takeaway}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="mt-8 border-t border-line pt-6">
            <p className="max-w-2xl text-base leading-relaxed text-ink">
              After week 8 comes {capstone.title}: a 90-minute showcase with live demos, open play, and
              awards.
            </p>
            <a href="#capstone" className="link-more mt-3">
              See Demo Day
            </a>
          </div>
        </div>
      </section>

      {/* Week explorer */}
      <section id="weeks" className="scroll-mt-24 border-t border-line py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
            Inside each workshop
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink sm:text-[17px] print:hidden">
            Pick a week to see the big idea, materials, minute-by-minute agenda, build steps, code,
            and instructor notes.
          </p>

          <div className="mt-8">
            <WeekExplorer weeks={weeks} activeWeek={activeWeek} onSelect={selectWeek} />
          </div>
        </div>
      </section>

      {/* Capstone */}
      <section
        id="capstone"
        className="scroll-mt-24 border-y border-line bg-wash py-16 sm:py-20"
      >
        <div className="container-content">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-14">
            <div className="min-w-0">
              <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
                {capstone.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                {capstone.bigIdea}
              </p>

              <div className="mt-7">
                <h3 className="font-display text-lg font-extrabold tracking-tight text-heading">
                  Materials
                </h3>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
                  {capstone.materials.join(' · ')}
                </p>
              </div>

              <div className="mt-7">
                <Agenda items={capstone.agenda} />
              </div>
            </div>

            <div className="min-w-0">
              <figure className="print:hidden">
                <img
                  src={photos.michelleLaughing.src}
                  alt={photos.michelleLaughing.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <figcaption className="mt-2 text-sm text-ink">
                  Michelle during a build session.
                </figcaption>
              </figure>

              <PitchFrame level={3} />
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-line py-14 sm:py-16 print:hidden">
        <div className="container-content flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Bring this workshop to your school.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
              We are looking for mentors and school partners to run these sessions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/volunteer" className="btn-primary">
              Volunteer
            </Link>
            <Link to="/donate#contact" className="btn-secondary">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
