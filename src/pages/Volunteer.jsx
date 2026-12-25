import { useState } from 'react'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Photo from '../components/Photo'
import { seo } from '../lib/seo'
import { photos } from '../data/photos'
import { SUBMIT_ENDPOINT } from '../config'

const roles = [
  { label: 'Hardware Bench', hint: 'Test laptops, swap parts, install software.' },
  { label: 'Workshops', hint: 'Mentor at Build It, Keep It sessions.' },
  { label: 'Outreach', hint: 'Talk to districts and schools.' },
  { label: 'Website', hint: 'Help with tracking tools and this site.' },
]

const optionBase =
  'inline-flex cursor-pointer items-center rounded-lg border border-line bg-canvas px-4 py-2 text-sm font-semibold text-ink transition duration-150 hover:border-heading/30 hover:text-heading active:scale-[0.97] motion-reduce:transform-none peer-focus-visible:ring-2 peer-focus-visible:ring-brand-slate peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas peer-checked:border-brand-slate peer-checked:bg-brand-slate peer-checked:text-white dark:peer-focus-visible:ring-brand-teal dark:hover:border-heading/40 dark:peer-checked:border-brand-teal dark:peer-checked:bg-brand-teal dark:peer-checked:text-[#0E1A1F]'

export default function Volunteer() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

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

      <section className="border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]">
            Volunteer
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            Tell us what you can do and when you&apos;re free. We&apos;ll reply by email.
          </p>
        </div>
      </section>

      <section className="container-content py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <figure className="overflow-hidden rounded-xl">
              <Photo src={photos.michelleLaughing.src} alt={photos.michelleLaughing.alt} ratio="3/2" />
            </figure>

            <h2 className="mt-10 font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
              Where you can help
            </h2>
            <ul className="mt-5 border-t border-line">
              {roles.map((role) => (
                <li key={role.label} className="border-b border-line py-4">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight text-heading">
                    {role.label}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-ink">{role.hint}</p>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-md text-base leading-relaxed text-ink">
              Just want to give a laptop or parts?{' '}
              <Link to="/get-involved#give" className="link-accent">
                See Get involved
              </Link>
              .
            </p>
          </div>

          <div className="min-w-0">
            {status === 'success' ? (
              <div>
                <CheckCircle2 className="text-brand-teal" size={28} aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
                  Thanks — we got it.
                </h2>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-ink">
                  One of us will email you back soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn-secondary mt-6"
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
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
                      Grade (if you&apos;re a student)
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
                      School (if you&apos;re a student)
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
                    {roles.map((role) => (
                      <label key={role.label} className="cursor-pointer">
                        <input
                          type="radio"
                          name="interest_area"
                          value={role.label}
                          required
                          className="peer sr-only"
                        />
                        <span className={optionBase}>{role.label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink">
                    Pick the one that fits best. You can change your mind later.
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
                    Something went wrong. Please try again.
                  </p>
                )}

                <p className="text-sm leading-relaxed text-ink">
                  Under 18? We&apos;ll email your parent or guardian a waiver before your first
                  shift.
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
        </div>
      </section>
    </>
  )
}
