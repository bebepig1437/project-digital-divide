import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import ContactForm from '../components/ContactForm'

const steps = [
  {
    title: 'We reply by email.',
    body: 'We will write back to the email address you give us.',
  },
  {
    title: 'We ask about the student.',
    body: "Tell us the student's school and what they need a computer for. Leave student names out for now.",
  },
  {
    title: 'We check the three planned routes.',
    body: 'Finished laptops will go through Build It, Keep It workshops, school counselor referrals, or community lending. None of the three has started yet.',
  },
]

export default function RequestLaptop() {
  return (
    <>
      <Seo {...seo.request} />

      <section className="container-content py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <h1 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]">
              Request a laptop
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
              We have not placed any laptops with students yet. We are planning three ways to get
              them there, so we cannot promise a laptop or a date.
            </p>
            <h2 className="mt-10 font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl">
              What happens after you ask
            </h2>
            <ol className="mt-5 border-t border-line">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[1.5rem_1fr] gap-3 border-b border-line py-5 sm:grid-cols-[2rem_1fr] sm:gap-5"
                >
                  <span
                    aria-hidden="true"
                    className="pt-0.5 text-sm font-extrabold tabular-nums text-brand-slate dark:text-brand-teal"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-heading">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-base leading-relaxed text-ink">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl">
              Send a request
            </h2>
            <div className="mt-6">
              <ContactForm defaultReason="Request a laptop for a student" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
