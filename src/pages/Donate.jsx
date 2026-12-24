import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import ContactForm from '../components/ContactForm'
import { site, donate } from '../config'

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
    body: 'Working machines get a clean install and basic tools. We test Lubuntu, Linux Mint Xfce, ChromeOS Flex, and Raspberry Pi Desktop, checking cold boot time, memory with eight open tabs, Wi-Fi, trackpad, and audio.',
  },
  {
    title: 'Logged and handed off',
    body: "Every machine is logged by serial number, hardware status, and assignment, so we can track each device from intake to a student's desk and show what parts and bench time a batch costs. Finished laptops will be placed through Build It, Keep It workshops, counselor referrals, or community lending libraries.",
  },
]

const linkClass = 'link-accent [overflow-wrap:anywhere]'
const sectionRow =
  'grid gap-4 py-10 sm:py-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10'
const bodyClass = 'text-base leading-relaxed text-ink sm:text-[17px]'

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

      <section className="container-content pb-12 sm:pb-16">
        <div className="divide-y divide-line">
          <article className={sectionRow}>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Money
            </h2>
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
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Supplies
            </h2>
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
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Laptops
            </h2>
            <div className="max-w-2xl">
              <p className={bodyClass}>
                <strong className="font-semibold text-heading">Need a laptop for a student?</strong>{' '}
                Use the contact form and choose &ldquo;Request a laptop for a student&rdquo;. Tell us
                the student&rsquo;s school and what they need a computer for. Leave student names
                out for now.
              </p>
              <p className={`mt-4 ${bodyClass}`}>
                <strong className="font-semibold text-heading">Donating laptops?</strong> Tell us
                the model, the count, and roughly where you are.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn-primary">
                  Request a laptop
                </a>
                <a href="#contact" className="btn-secondary">
                  Donate laptops
                </a>
              </div>
            </div>
          </article>
        </div>

        <figure className="border-t border-line pt-10 sm:pt-12">
          <img
            src="/photos/alvin-pickup-trunk.jpg"
            alt="A box of Dell Latitude 3130 laptops in the back of a car"
            loading="lazy"
            className="aspect-[2/1] w-full rounded-xl object-cover"
          />
          <figcaption className="mt-2 text-sm text-ink">
            Dell Latitude 3130s from the first Alvin ISD pickup.
          </figcaption>
        </figure>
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
                  <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-ink">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-wash py-14 sm:py-16">
        <div className="container-content grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Send us a note
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink sm:text-lg">
              Donate a laptop or supplies, or request a laptop for a student. Tell us what you have
              or need and we will reply by email.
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
