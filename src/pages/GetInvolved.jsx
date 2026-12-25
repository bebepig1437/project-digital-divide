import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import ContactForm from '../components/ContactForm'
import Photo from '../components/Photo'
import { photos } from '../data/photos'
import { site, donate } from '../config'

const handoverSteps = [
  {
    title: 'Pickup and paperwork',
    body: 'We meet your staff, sign the transfer paperwork, and load the devices.',
  },
  {
    title: 'Bench check',
    body: 'We clean each laptop, remove old stickers, and check the screen, keyboard, and ports. About one in five needs a small part; the rest need software.',
  },
  {
    title: 'Clean install and testing',
    body: 'Each working machine gets a clean install and light tools, then we test it.',
  },
  {
    title: 'Logged and handed off',
    body: 'We log every machine by serial number and status. Finished laptops will go to students through one of our three planned routes.',
  },
]

const linkClass = 'link-accent [overflow-wrap:anywhere]'
const sectionRow =
  'grid gap-4 py-10 sm:py-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10'
const bodyClass = 'text-base leading-relaxed text-ink sm:text-[17px]'

export default function GetInvolved() {
  const hcbExternal = Boolean(donate.hcbUrl)
  const hcbHref =
    donate.hcbUrl || `mailto:${site.email}?subject=${encodeURIComponent('Chip in for parts')}`

  return (
    <>
      <Seo {...seo.getInvolved} />

      <section className="border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]">
            Get involved
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            We run on donated gear, small parts, and a few hours of help. Give money, supplies, or
            laptops below. You can also volunteer or send us a note.
          </p>
        </div>
      </section>

      {/* ---- Give ---- */}
      <section id="give" className="scroll-mt-24 py-12 sm:py-16">
        <div className="container-content">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
            Give
          </h2>

          <div className="mt-8 divide-y divide-line border-t border-line">
            <article className={sectionRow}>
              <h3 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
                Money
              </h3>
              <div className="max-w-2xl">
                <p className={bodyClass}>
                  Parts and supplies are the steady cost. A charger is about $5, a battery $15, and
                  an SSD $25. Gifts go through HCB, our fiscal sponsor.
                </p>
                <a
                  href={hcbHref}
                  {...(hcbExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="btn-primary mt-6"
                >
                  {hcbExternal ? 'Chip in through HCB' : 'Email us to chip in'}
                </a>
              </div>
            </article>

            <article className={sectionRow}>
              <h3 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
                Supplies
              </h3>
              <div className="max-w-2xl">
                <p className={bodyClass}>
                  The small supplies we go through fastest: chargers, batteries, SSDs, and cleaning
                  supplies. The Amazon wishlist has the exact items.
                </p>
                <a
                  href={donate.wishlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  Open the Amazon wishlist
                </a>
              </div>
            </article>

            <article className={sectionRow}>
              <h3 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
                Laptops
              </h3>
              <div className="max-w-2xl">
                <p className={bodyClass}>
                  <strong className="font-semibold text-heading">Need a laptop for a student?</strong>{' '}
                  We have not placed any laptops with students yet. Read what happens after you ask,
                  then send a request.
                </p>
                <p className={`mt-4 ${bodyClass}`}>
                  <strong className="font-semibold text-heading">Donating laptops?</strong> Tell us
                  the model, the count, and roughly where you are.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link to="/request" className="btn-primary">
                    Request a laptop
                  </Link>
                  <a href="#contact" className="btn-secondary">
                    Donate laptops
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-10 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 sm:pt-12">
            <figure className="overflow-hidden rounded-xl">
              <Photo src={photos.alvinTrunk.src} alt={photos.alvinTrunk.alt} ratio="3/2" />
            </figure>
            <figure className="overflow-hidden rounded-xl">
              <Photo src={photos.kleinTrunk.src} alt={photos.kleinTrunk.alt} ratio="3/2" />
            </figure>
          </div>

          <div
            id="handover"
            className="mt-12 grid scroll-mt-24 gap-10 border-t border-line pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
          >
            <div>
              <h3 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
                What happens to donated laptops
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink sm:text-lg">
                Donated laptops follow the same path from pickup to a student&apos;s desk.
              </p>
            </div>
            <ol className="border-t border-line">
              {handoverSteps.map((step, index) => (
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
                    <h4 className="text-lg font-semibold leading-snug tracking-tight text-heading">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-ink">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---- Volunteer callout ---- */}
      <section
        className="border-y border-line bg-wash py-12 sm:py-16"
        aria-labelledby="volunteer-title"
      >
        <div className="container-content flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div>
            <h2
              id="volunteer-title"
              className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]"
            >
              Want to help on the bench?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
              We need help testing laptops, mentoring at workshops, talking to schools, and keeping
              this site running.
            </p>
          </div>
          <Link to="/volunteer" className="btn-secondary w-fit">
            Volunteer
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ---- Contact ---- */}
      <section id="contact" className="scroll-mt-24 py-14 sm:py-16">
        <div className="container-content grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
              Contact
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink sm:text-lg">
              Donate a laptop or supplies, ask a question, or tell us what you need. We will reply
              by email.
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink">
              We are a nonprofit project fiscally sponsored by{' '}
              <a
                href="https://hackclub.com/hcb"
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                HCB
              </a>
              .
            </p>
            <p className="mt-6 text-base font-semibold">
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </p>
          </div>
          <div className="min-w-0">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
