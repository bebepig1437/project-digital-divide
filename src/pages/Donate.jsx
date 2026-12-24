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

const handoverSteps = [
  {
    title: 'Pickup and paperwork',
    body: 'We meet your staff, sign the transfer paperwork, and load the devices.',
  },
  {
    title: 'Bench check',
    body: 'We clean each laptop, peel off old stickers, and check the screen, keyboard, and ports. About one in five machines needs a minor part swapped; the rest need software.',
  },
  {
    title: 'Clean install and testing',
    body: 'Working machines get a clean install and basic tools. We test Lubuntu, Linux Mint Xfce, ChromeOS, Raspberry Pi, and mini Windows 11, checking cold boot time, memory with eight open tabs, Wi-Fi, trackpad, and audio.',
  },
  {
    title: 'Logged and handed off',
    body: "Every machine is logged by serial number, hardware status, and assignment, so we can track each device from intake to a student's desk and show what parts and bench time a batch costs. Finished laptops are placed through Build It, Keep It workshops, counselor referrals, or community lending libraries.",
  },
]

const chipClass =
  'rounded-md border border-line bg-wash px-3 py-1 text-sm font-semibold text-heading'

const linkClass =
  'link-accent [overflow-wrap:anywhere]'

const cardClass =
  'flex h-full min-w-0 flex-col rounded-xl border border-line bg-surface p-5 sm:p-6'

export default function Donate() {
  const hcbExternal = Boolean(donate.hcbUrl)
  const hcbHref =
    donate.hcbUrl || `mailto:${site.email}?subject=${encodeURIComponent('Chip in for parts')}`

  return (
    <>
      <Seo {...seo.donate} />

      <section className="border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-6xl sm:leading-[1.08]">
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
              <figcaption>Dell Latitude 3130s from the first Alvin ISD pickup.</figcaption>
            </figure>
            <h2 className="mt-5 text-2xl font-extrabold leading-[1.1] tracking-tight">Chip in for parts</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Parts and supplies are the steady cost. Typical items:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {parts.map((p) => (
                <li
                  key={p.label}
                  className="inline-flex items-baseline gap-1.5 rounded-md border border-line bg-wash px-3 py-1 text-sm font-semibold text-heading"
                >
                  <span className="font-semibold tabular-nums text-heading">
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
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight">Amazon wishlist</h2>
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
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight">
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

      <section id="handover" className="border-t border-line py-16 sm:py-20">
        <div className="container-content grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              What happens to donated laptops
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink sm:text-lg">
              Donated laptops follow the same path from pickup to a student's desk.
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
                  <h3 className="text-lg font-extrabold leading-snug tracking-tight text-heading">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-wash py-16 sm:py-24">
        <div className="container-content grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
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
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink">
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
          <ContactForm />
        </div>
      </section>
    </>
  )
}
