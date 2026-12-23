import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import ContactForm from '../components/ContactForm'
import { site, donate } from '../config'

const parts = [
  { price: '$5', label: 'charger' },
  { price: '$15', label: 'battery' },
  { price: '$25', label: 'SSD' },
]

const wishlistItems = ['Chargers', 'Batteries', 'SSDs', 'Cleaning supplies']
const dropItems = ['Model', 'Count', 'Pickup location']

const chipClass =
  'rounded-full border border-line bg-wash px-3 py-1 text-sm font-semibold text-heading'

const linkClass =
  'font-medium text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate [overflow-wrap:anywhere] dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan'

const cardClass =
  'flex h-full min-w-0 flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:p-6'

export default function Donate() {
  const hcbExternal = Boolean(donate.hcbUrl)
  const hcbHref =
    donate.hcbUrl || `mailto:${site.email}?subject=${encodeURIComponent('Chip in for parts')}`

  return (
    <>
      <Seo {...seo.donate} />

      <section className="hero-wash border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <span className="accent-bar block h-1.5 w-14 rounded-full" aria-hidden="true" />
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Donate
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
            We run on donated gear and small parts. Pick whichever is easiest for you.
          </p>
        </div>
      </section>

      <section className="container-content py-12 sm:py-16">
        <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-3">
          <article className={cardClass}>
            <figure className="photo-frame">
              <img
                src="/photos/alvin-pickup-trunk.jpg"
                alt="A box of Dell Latitude 3130 laptops in the back of a car"
                loading="lazy"
                className="aspect-[4/3]"
              />
              <figcaption>Boxed for the first pickup: Dell Latitude 3130s in the trunk.</figcaption>
            </figure>
            <h2 className="mt-5 text-2xl font-bold leading-tight tracking-tight">Chip in for parts</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Parts and supplies are the steady cost. Typical items:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {parts.map((p) => (
                <li
                  key={p.label}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-line bg-wash px-3 py-1 text-sm font-semibold text-heading"
                >
                  <span className="font-mono tabular-nums text-brand-slate dark:text-brand-cyan">
                    {p.price}
                  </span>
                  {p.label}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Gifts go through our fiscal sponsor, Hack Club Bank (HCB).
            </p>
            <div className="mt-auto pt-6">
              <a
                href={hcbHref}
                {...(hcbExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="btn-primary"
              >
                {hcbExternal ? 'Chip in through HCB' : 'Email us to chip in'}
              </a>
            </div>
          </article>

          <article className={cardClass}>
            <span className="accent-bar block h-1 w-10 rounded-full" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight">Amazon wishlist</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              The small supplies we go through fastest. One button opens the list.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {wishlistItems.map((item) => (
                <li key={item} className={chipClass}>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <a
                href={donate.wishlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary self-start"
              >
                Open the wishlist
              </a>
            </div>
          </article>

          <article className={cardClass}>
            <span className="accent-bar block h-1 w-10 rounded-full" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight">
              Donate laptops or drop-off
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Retiring gear at a school or business? Tell us the model, the count, and roughly where
              you are.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {dropItems.map((item) => (
                <li key={item} className={chipClass}>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Email{' '}
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>{' '}
              and we will take it from there.
            </p>
            <div className="mt-auto pt-6">
              <a href="#contact" className="btn-secondary self-start">
                Go to the contact form
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-wash py-16 sm:py-24">
        <div className="container-content grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
              Send us a note
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink sm:text-lg">
              Donate a laptop or supplies, or request a device for a student. Tell us what you have or
              need and we will reply by email. If you would rather pick something specific, our{' '}
              <a
                href={donate.wishlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Amazon wishlist
              </a>{' '}
              has the small supplies we go through fastest.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              We are a nonprofit project fiscally sponsored by{' '}
              <a
                href="https://hackclub.com/hcb"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-heading underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan"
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
          <ContactForm />
        </div>
      </section>
    </>
  )
}
