import { useState } from 'react'
import { Send, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { SUBMIT_ENDPOINT, site } from '../config'

const interestAreas = [
  'Hardware testing & bench setup',
  'Build It, Keep It workshop mentoring',
  'School district outreach & partnerships',
  'Software tracking tools & data logging',
  'Wherever the team needs help',
]

const linkClass =
  'font-medium text-teal-700 underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-teal-700 dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan'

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

      <section className="border-b border-line/15">
        <div className="container-content py-12 sm:py-20">
          <p className="kicker">Volunteer</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Join the team
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            Tell us what you can do and when you're free. We'll reply by email.
          </p>
        </div>
      </section>

      <section className="container-content grid gap-12 py-12 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Where you can help</h2>
          <ul className="mt-6">
            {interestAreas.map((area) => (
              <li key={area} className="flex gap-3 border-t border-line/15 py-3 text-ink last:border-b">
                <span className="mt-[0.55em] h-1.5 w-1.5 flex-none bg-brand-teal dark:bg-brand-cyan" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Most help happens on the bench or at a workshop: testing laptops, setting them up, and
            showing students how to do the same. Outreach and tracking help keeps each batch moving
            from pickup to a student's desk.
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            If you're under 18, we'll email your parent or guardian a waiver before your first shift.
          </p>

          <div className="mt-10 border-t border-line/15 pt-6">
            <h3 className="font-mono text-xs font-medium text-muted">Other ways to help</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
              Just want to donate a device or request one for a student?{' '}
              <Link to="/#contact" className={linkClass}>
                Use the contact form
              </Link>
              . Or email{' '}
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
              .
            </p>
            <Link
              to="/#contact"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-heading underline decoration-line/30 underline-offset-4 transition-colors hover:decoration-teal-700 dark:hover:decoration-brand-cyan"
            >
              Go to the contact form <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div>
          {status === 'success' ? (
            <div className="rounded-md border border-line/20 bg-surface p-8 sm:p-10">
              <CheckCircle2 className="text-teal-700 dark:text-brand-cyan" size={28} />
              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">Thanks — we got it.</h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
                One of us will email you back soon.
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6">
                <RotateCcw size={15} />
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6 rounded-md border border-line/20 bg-surface p-6 sm:p-8">
              {/* Honeypot: hidden from people, catches bots */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <fieldset className="grid gap-5">
                <legend className="mb-1 font-mono text-xs font-medium text-muted">About you</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="v-name">Name</label>
                    <input id="v-name" name="name" required autoComplete="name" className="field-input" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="v-email">Email</label>
                    <input id="v-email" name="email" type="email" required autoComplete="email" className="field-input" placeholder="you@email.com" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="v-grade">Grade (if you're a student)</label>
                    <input
                      id="v-grade"
                      name="grade_or_age"
                      className="field-input"
                      placeholder="e.g. 11th grade. Leave blank if you're not a student."
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="v-school">School (if you're a student)</label>
                    <input
                      id="v-school"
                      name="school"
                      className="field-input"
                      placeholder="e.g. Shadow Creek High School"
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="v-parent-email">Parent or guardian email (optional)</label>
                  <input
                    id="v-parent-email"
                    name="parent_email"
                    type="email"
                    className="field-input"
                    placeholder="parent@email.com"
                  />
                </div>
              </fieldset>

              <hr className="border-line/15" />

              <fieldset className="grid gap-5">
                <legend className="mb-1 font-mono text-xs font-medium text-muted">Your help</legend>
                <div>
                  <label className="field-label" htmlFor="v-availability">Availability</label>
                  <input
                    id="v-availability"
                    name="availability"
                    className="field-input"
                    placeholder="e.g. weekday afternoons"
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="v-interest">Where would you like to help?</label>
                  <select id="v-interest" name="interest_area" required defaultValue="" className="field-input">
                    <option value="" disabled>Choose an area…</option>
                    {interestAreas.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="v-skills">Relevant skills &amp; experience</label>
                  <textarea
                    id="v-skills"
                    name="skills_experience"
                    rows={3}
                    className="field-input resize-y"
                    placeholder="e.g. laptop hardware, software setup, student mentoring, community outreach"
                  />
                </div>
              </fieldset>

              {status === 'error' && (
                <p aria-live="polite" className="text-sm text-red-700 dark:text-red-400">
                  Something went wrong. Please try again, or email us at {site.email}.
                </p>
              )}

              <p className="text-xs leading-relaxed text-muted">
                Under 18? We'll email your parent or guardian a waiver before your first shift.
              </p>

              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto sm:justify-self-start">
                {status === 'sending' ? 'Sending…' : <>Send <Send size={15} /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
