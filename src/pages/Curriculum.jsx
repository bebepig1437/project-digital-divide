import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { capstone, curriculumMeta, safetyRules, weeks } from '../data/curriculum'
import { HeroBenchArt, SafetyIcon, WeekArt } from '../components/curriculum/CurriculumArt.jsx'
import Agenda from '../components/curriculum/Agenda'
import PitchFrame from '../components/curriculum/PitchFrame'
import WeekExplorer from '../components/curriculum/WeekExplorer'
import '../components/curriculum/curriculum.css'

const WEEK_HASH = /^#week-([1-8])$/

function weekFromHash(hash) {
  const match = WEEK_HASH.exec(hash)
  return match ? Number(match[1]) : null
}

const quickLinks = [
  { href: '#safety', label: 'Safety rules' },
  { href: '#overview', label: 'Week overview' },
  { href: '#weeks', label: 'Week by week' },
  { href: '#capstone', label: 'Demo Day' },
]

const factCellBorders = [
  '',
  'border-l border-line',
  'border-t border-line sm:border-l sm:border-t-0',
  'border-l border-t border-line sm:border-t-0',
]

const overviewGrid =
  'grid-cols-[3.25rem_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,1.05fr)_minmax(0,1fr)]'
const overviewWire =
  'curriculum-wire absolute bottom-0 left-[41px] top-0 z-10 w-0.5 lg:left-[25px]'
const overviewLabel = 'mb-0.5 block text-[11px] font-semibold leading-none text-muted lg:hidden'

function SignalNode({ lit = false, onWash = false }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'relative z-20 flex h-5 w-5 flex-none items-center justify-center rounded-full ring-4 transition-colors duration-150',
        onWash ? 'ring-wash' : 'ring-surface group-hover:ring-wash',
      ].join(' ')}
    >
      <span
        className={[
          'h-2.5 w-2.5 rounded-full transition-colors duration-150',
          lit ? 'bg-brand-cyan' : 'bg-line group-hover:bg-brand-cyan/70',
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
      <section className="hero-wash border-b border-line">
        <div className="container-content pb-10 pt-12 sm:pb-14 sm:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div className="min-w-0">
              <span className="accent-bar block h-1.5 w-14 rounded-full" aria-hidden="true" />
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-heading sm:text-6xl">
                Eight weeks, one Arduino, built in pairs.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
                Every workshop runs 60 minutes and is built for two students sharing one Arduino Uno
                kit. Pairs wire a circuit, write the code, and leave with something that blinks,
                buzzes, or moves.
              </p>
            </div>

            <div className="relative min-w-0">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[24px] bg-brand-pale/45 dark:bg-brand-slate/50"
              />
              <figure className="relative overflow-hidden rounded-[18px] border-[1.5px] border-line bg-surface p-4 shadow-[6px_6px_0_rgb(var(--c-frame-shadow))] sm:p-6">
                <span
                  aria-hidden="true"
                  className="curriculum-tape pointer-events-none absolute left-5 top-2 z-10 h-3.5 w-14 -rotate-3 bg-brand-pale/80 dark:bg-brand-cyan/25"
                />
                <span
                  aria-hidden="true"
                  className="curriculum-dots pointer-events-none absolute inset-0 opacity-60"
                />
                <HeroBenchArt className="relative mx-auto h-auto w-full max-w-[520px] text-brand-teal dark:text-brand-cyan" />
                <figcaption className="relative mt-2 text-center text-[13px] leading-snug text-ink">
                  One Arduino Uno per pair. USB power only.
                </figcaption>
              </figure>
            </div>
          </div>

          <dl className="mt-9 grid grid-cols-2 overflow-hidden rounded-[16px] border-[1.5px] border-line bg-surface sm:grid-cols-4">
            {curriculumMeta.facts.map((fact, i) => (
              <div
                key={fact.label}
                className={[
                  'flex min-w-0 flex-col-reverse gap-1 px-4 py-4 sm:px-5',
                  factCellBorders[i % factCellBorders.length],
                ].join(' ')}
              >
                <dt className="text-[13px] leading-snug text-muted">{fact.label}</dt>
                <dd className="font-display text-2xl font-extrabold leading-none tracking-tight text-heading sm:text-3xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <nav aria-label="On this page" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors duration-150 hover:decoration-brand-slate dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-cyan transition-transform duration-150 group-hover:scale-125 motion-reduce:transform-none"
                />
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Safety rules */}
      <section id="safety" className="scroll-mt-24 border-y border-line bg-wash py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Four rules before you plug in
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            Read these out loud before the first wire goes in. The same four rules apply every week.
          </p>

          <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 sm:gap-5">
            {safetyRules.map((rule) => (
              <li
                key={rule.id}
                className="flex gap-4 rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 flex-none items-center justify-center rounded-[12px] border-[1.5px] border-line bg-wash"
                >
                  <SafetyIcon
                    name={rule.id}
                    className="h-8 w-8 text-brand-teal dark:text-brand-cyan"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-heading">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{rule.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Eight-week overview: signal path */}
      <section id="overview" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Eight weeks at a glance
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            Each week adds one new idea and one new part. Every session is 60 minutes, built for
            pairs.
          </p>

          <div className="mt-8 rounded-[18px] border-[1.5px] border-line bg-surface p-1.5 sm:p-2">
            <ol className="relative list-none p-0">
              {weeks.map((week) => {
                const isActive = activeWeek === week.number
                return (
                  <li key={week.number}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => selectWeek(week.number, { scrollToExplorer: true })}
                      className={[
                        'group relative grid w-full items-start gap-x-3 gap-y-2 rounded-[14px] px-4 py-4 text-left transition-colors duration-150 active:scale-[0.995] motion-reduce:transform-none lg:items-center lg:gap-x-5 lg:gap-y-0',
                        overviewGrid,
                        isActive ? 'bg-wash' : 'hover:bg-wash',
                      ].join(' ')}
                    >
                      <span aria-hidden="true" className={overviewWire} />

                      <span className="relative z-20 flex flex-col items-center gap-1.5 lg:flex-row lg:gap-3">
                        <SignalNode lit={isActive} onWash={isActive} />
                        <span
                          className={[
                            'font-display text-2xl font-extrabold leading-none tabular-nums transition-colors duration-150 sm:text-3xl',
                            isActive
                              ? 'text-brand-slate dark:text-brand-cyan'
                              : 'text-muted/70 group-hover:text-heading',
                          ].join(' ')}
                        >
                          {String(week.number).padStart(2, '0')}
                        </span>
                      </span>

                      <span className="min-w-0">
                        <span className="block font-display text-lg font-bold leading-snug tracking-tight text-heading sm:text-xl">
                          {week.title}
                        </span>
                        <span className={`${overviewLabel} mt-2`}>Core concept</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {week.coreConcept}
                        </span>
                      </span>

                      <span className="col-start-2 min-w-0 text-sm leading-relaxed text-ink sm:text-[15px] lg:col-start-auto">
                        <span className={overviewLabel}>Takeaway</span>
                        {week.takeaway}
                      </span>
                    </button>
                  </li>
                )
              })}

              <li>
                <a
                  href="#capstone"
                  className={[
                    'group relative grid w-full items-start gap-x-3 gap-y-2 rounded-[14px] bg-wash px-4 py-4 transition-colors duration-150 active:scale-[0.995] motion-reduce:transform-none lg:items-center lg:gap-x-5 lg:gap-y-0',
                    overviewGrid,
                  ].join(' ')}
                >
                  <span aria-hidden="true" className={overviewWire} />

                  <span className="relative z-20 flex flex-col items-center gap-1.5 lg:flex-row lg:gap-3">
                    <SignalNode lit onWash />
                    <span className="font-display text-2xl font-extrabold leading-none tabular-nums text-brand-slate dark:text-brand-cyan sm:text-3xl">
                      12
                    </span>
                  </span>

                  <span className="min-w-0">
                    <span className="role-pill">Capstone</span>
                    <span className="mt-1.5 block font-display text-lg font-bold leading-snug tracking-tight text-heading transition-colors duration-150 group-hover:text-brand-slate sm:text-xl dark:group-hover:text-brand-cyan">
                      {capstone.title}
                    </span>
                    <span className={`${overviewLabel} mt-2`}>Core concept</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {capstone.coreConcept}
                    </span>
                  </span>

                  <span className="col-start-2 min-w-0 text-sm leading-relaxed text-ink sm:text-[15px] lg:col-start-auto">
                    <span className={overviewLabel}>Takeaway</span>
                    {capstone.takeaway}
                  </span>
                </a>
              </li>
            </ol>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
            Week 8 is the prep session. The Week 12 capstone is the live showcase, and it runs 90
            minutes.
          </p>
        </div>
      </section>

      {/* Week explorer */}
      <section id="weeks" className="scroll-mt-24 border-t border-line py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Inside each workshop
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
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
              <span className="role-pill">{capstone.label}</span>
              <h2 className="mt-4 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
                {capstone.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                {capstone.bigIdea}
              </p>

              <div className="mt-7">
                <h3 className="font-display text-lg font-bold tracking-tight text-heading">
                  Materials
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {capstone.materials.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm leading-snug text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Agenda items={capstone.agenda} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                The capstone showcase runs {capstone.minutes} minutes.
              </p>
            </div>

            <div className="min-w-0">
              <figure className="relative overflow-hidden rounded-[18px] border-[1.5px] border-line bg-surface p-5 shadow-[6px_6px_0_rgb(var(--c-frame-shadow))] sm:p-6">
                <span
                  aria-hidden="true"
                  className="curriculum-dots pointer-events-none absolute inset-0 opacity-60"
                />
                <WeekArt
                  art="capstone"
                  className="relative mx-auto h-auto w-full max-w-[340px] text-brand-teal dark:text-brand-cyan"
                />
                <figcaption className="relative mt-2 text-center text-[13px] leading-snug text-ink">
                  Each team gets 60 seconds to pitch, then 30 seconds for one question and one Glow
                  and Grow.
                </figcaption>
              </figure>

              <PitchFrame tone="surface" level={3} />
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-line py-14 sm:py-16">
        <div className="container-content flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
              Bring this workshop to your school.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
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
