import { useState } from 'react'
import { Send, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SUBMIT_ENDPOINT, site } from '../config'

const reasons = [
  'Donate devices or supplies',
  'Request a laptop for a student',
  'General inquiry',
]

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const payload = Object.fromEntries(new FormData(e.target).entries())
    payload.form = 'contact'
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

  if (status === 'success') {
    return (
      <div className="rounded-md border border-line/20 bg-surface p-8 sm:p-10">
        <CheckCircle2 className="text-teal-700 dark:text-brand-cyan" size={28} />
        <h3 className="mt-4 text-2xl font-bold leading-tight">Thanks for reaching out.</h3>
        <p className="mt-2 max-w-sm text-muted">We will get back to you at the email you gave us.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6">
          <RotateCcw size={15} />
          Send another message
        </button>
      </div>
    )
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="grid gap-5 rounded-md border border-line/20 bg-surface p-6 sm:p-8">
        {/* Honeypot: hidden from people, catches bots */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="c-name">Name</label>
            <input id="c-name" name="name" required className="field-input" placeholder="Your name" />
          </div>
          <div>
            <label className="field-label" htmlFor="c-email">Email</label>
            <input id="c-email" name="email" type="email" required className="field-input" placeholder="you@email.com" />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="c-reason">Reason for contact</label>
          <select id="c-reason" name="reason" required defaultValue="" className="field-input">
            <option value="" disabled>Select a reason</option>
            {reasons.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="c-message">Message</label>
          <textarea
            id="c-message"
            name="message"
            required
            rows={4}
            className="field-input resize-y"
            placeholder="What you have or need, and roughly where you are. Leave student names out for now."
          />
        </div>

        {status === 'error' && (
          <p aria-live="polite" className="text-sm text-red-700 dark:text-red-400">
            Something went wrong. Please try again, or email us at {site.email}.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="submit" disabled={status === 'sending'} className="btn-primary">
            {status === 'sending' ? 'Sending…' : <>Send <Send size={15} /></>}
          </button>
          <Link
            to="/volunteer"
            className="inline-flex items-center gap-1 text-sm font-medium text-heading underline decoration-line/30 underline-offset-4 transition-colors hover:decoration-teal-700 dark:hover:decoration-brand-cyan"
          >
            Want to help on the bench? Volunteer <ArrowRight size={14} />
          </Link>
        </div>
      </form>

      <p className="mt-3 text-xs text-muted">
        Prefer email? Write to{' '}
        <a href={`mailto:${site.email}`} className="text-heading underline decoration-line/30 underline-offset-2">
          {site.email}
        </a>
        .
      </p>
    </>
  )
}
