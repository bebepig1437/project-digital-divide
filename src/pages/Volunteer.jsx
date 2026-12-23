import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { SUBMIT_ENDPOINT, site } from '../config'

const roles = [
  { label: 'Hardware Bench', hint: 'Test laptops, swap parts, install software.' },
  { label: 'Workshops', hint: 'Mentor at Build It, Keep It sessions.' },
  { label: 'Outreach', hint: 'Talk to districts and schools.' },
  { label: 'Website', hint: 'Help with tracking tools and this site.' },
]

const linkClass =
  'font-medium text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan'

const pillBase =
  'inline-flex items-center rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition duration-150 active:scale-[0.97] motion-reduce:transform-none peer-focus-visible:ring-2 peer-focus-visible:ring-brand-teal peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface'

export default function Volunteer() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [interest, setInterest] = useState('')
  const selectedRole = roles.find((r) => r.label === interest)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const payload = Object.fromEntries(new FormData(e.target).entries())
    payload.form = 'volunteer'
    try {
      const res = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setStatus('success')
        setInterest('')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Seo {...seo.volunteer} />

      <section className="hero-wash border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <span className="accent-bar block h-1.5 w-14 rounded-full" aria-hidden="true" />
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Join the team
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            Tell us what you can do and when you're free. We'll reply by email.
          </p>
        </div>
      </section>

      <section className="container-content grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <figure className="photo-frame">
            <img
              src="/photos/michelle-laughing.jpg"
              alt="Michelle laughing beside an open laptop during a build session"
              loading="lazy"
              className="aspect-[4/3]"
            />
            <figcaption>A lighter moment during a build session.</figcaption>
          </figure>

          <h2 className="mt-10 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            Where you can help
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {roles.map((r) => (
              <li key={r.label}>
                <span className="role-pill px-3.5 py-1.5 text-sm">{r.label}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Most help happens on the bench or at a workshop: testing laptops, setting them up, and
            showing students how to do the same. Outreach and website help keep each batch moving from
            pickup to a student's desk.
          </p>

          <div className="mt-8 border-t border-line pt-6">
            <h3 className="text-base font-bold tracking-tight text-heading">Other ways to help</h3>
            <p className="mt-2 max-w-md text-base leading-relaxed text-muted">
              Just want to donate a device or request one for a student?{' '}
              <Link to="/donate#contact" className={linkClass}>
                Use the contact form
              </Link>
              . Or email{' '}
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
              .
            </p>
            <Link
              to="/donate#contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan"
            >
              Donate or request a laptop
            </Link>
          </div>
        </div>

        <div>
          {status === 'success' ? (
            <div className="rounded-[16px] border-[1.5px] border-line bg-surface p-8 sm:p-10">
              <CheckCircle2 className="text-brand-teal dark:text-brand-cyan" size={28} aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">Thanks — we got it.</h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
                One of us will email you back soon.
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6">
                <RotateCcw size={15} aria-hidden="true" />
                Send another
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-5 rounded-[16px] border-[1.5px] border-line bg-surface p-6 sm:p-8"
            >
              {/* Honeypot: hidden from people, catches bots */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="v-name">
                    Name
                  </label>
                  <input
                    id="v-name"
                    name="name"
                    required
                    autoComplete="name"
                    className="field-input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="v-email">
                    Email
                  </label>
                  <input
                    id="v-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="field-input"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="v-grade">
                    Grade (if you're a student)
                  </label>
                  <input
                    id="v-grade"
                    name="grade_or_age"
                    className="field-input"
                    placeholder="e.g. 11th grade"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="v-school">
                    School (if you're a student)
                  </label>
                  <input
                    id="v-school"
                    name="school"
                    className="field-input"
                    placeholder="e.g. Shadow Creek High School"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="v-parent-email">
                    Parent or guardian email (optional)
                  </label>
                  <input
                    id="v-parent-email"
                    name="parent_email"
                    type="email"
                    className="field-input"
                    placeholder="parent@email.com"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="v-availability">
                    Availability
                  </label>
                  <input
                    id="v-availability"
                    name="availability"
                    className="field-input"
                    placeholder="e.g. weekday afternoons"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="field-label">Where would you like to help?</legend>
                <div className="mt-1 flex flex-wrap gap-2.5">
                  {roles.map((r) => {
                    const active = interest === r.label
                    return (
                      <label key={r.label} className="cursor-pointer">
                        <input
                          type="radio"
                          name="interest_area"
                          value={r.label}
                          checked={active}
                          onChange={() => setInterest(r.label)}
                          required
                          className="peer sr-only"
                        />
                        <span
                          className={[
                            pillBase,
                            active
                              ? 'border-brand-teal bg-brand-teal text-white dark:border-brand-cyan dark:bg-brand-cyan dark:text-canvas'
                              : 'border-line bg-canvas text-ink hover:border-brand-teal hover:text-brand-slate dark:hover:border-brand-cyan dark:hover:text-brand-cyan',
                          ].join(' ')}
                        >
                          {r.label}
                        </span>
                      </label>
                    )
                  })}
                </div>
                <p className="mt-2.5 text-sm text-muted" aria-live="polite">
                  {selectedRole
                    ? selectedRole.hint
                    : 'Pick the one that fits best. You can change your mind later.'}
                </p>
              </fieldset>

              <div>
                <label className="field-label" htmlFor="v-skills">
                  Relevant skills &amp; experience
                </label>
                <textarea
                  id="v-skills"
                  name="skills_experience"
                  rows={3}
                  className="field-input resize-y"
                  placeholder="e.g. laptop hardware, software setup, student mentoring, community outreach"
                />
              </div>

              {status === 'error' && (
                <p aria-live="polite" className="text-sm text-red-700 dark:text-red-400">
                  Something went wrong. Please try again, or email us at {site.email}.
                </p>
              )}

              <p className="text-xs leading-relaxed text-muted">
                Under 18? We'll email your parent or guardian a waiver before your first shift.
              </p>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full sm:w-auto sm:justify-self-start"
              >
                {status === 'sending' ? 'Sending…' : 'Count me in'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
