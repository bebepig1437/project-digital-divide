import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import BirdPets from '../components/BirdPets/BirdPets.jsx'
import GlassImpactLedger from '../components/GlassImpactLedger'
import HardwareAcceptanceMatrix from '../components/HardwareAcceptanceMatrix'
import { posts, formatDate } from '../lib/posts'
import { inventoryTotals, batches, pilotStatus } from '../data/inventory'
import { homeGallery } from '../data/photos'

const objectives = [
  'We pick up retired laptops from school districts',
  'We wipe them and install light software that runs on older machines',
  'Students learn to set up a laptop at our workshops',
  'Counselors tell us which families need one',
  'We keep notes on every step so others can repeat it',
]

const quietLink =
  'w-fit text-sm font-semibold text-teal-700 underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-teal-700 dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan'

export default function Home() {
  const heroRef = useRef(null)
  const h1Ref = useRef(null)
  const { search } = useLocation()
  // Flock size: 2 by default; ?birds=N accepts 1–8 (clamped, out-of-range
  // values log a warning). Small screens clamp to 2 inside BirdPets.
  let birdCount = 2
  const params = new URLSearchParams(search)
  const birdsParam = params.get('birds')
  if (birdsParam !== null) {
    const n = Number.parseInt(birdsParam, 10)
    if (Number.isNaN(n)) {
      console.warn(`[birdPets] ?birds=${birdsParam} is not a number; using 2`)
    } else {
      const clamped = Math.min(8, Math.max(1, n))
      if (clamped !== n) console.warn(`[birdPets] ?birds=${n} out of range 1-8; using ${clamped}`)
      birdCount = clamped
    }
  }

  // ?birds-seed=N accepts a non-negative decimal integer only; 1e3, 0x10, +5,
  // -1, 1.5 and non-numeric values all fall back to Math.random.
  const seedParam = params.get('birds-seed')
  const seedValue = seedParam && /^\d+$/.test(seedParam) ? Number(seedParam) : NaN
  const birdSeed =
    Number.isSafeInteger(seedValue) && seedValue <= 0xffffffff ? seedValue : null

  const stats = [
    {
      value: inventoryTotals.items.toLocaleString('en-US'),
      label: 'items collected: 200 laptops and 200 chargers',
    },
    {
      value: inventoryTotals.laptops.toLocaleString('en-US'),
      label: 'laptops sourced from Alvin and Klein ISD',
    },
    {
      value: inventoryTotals.districts.toLocaleString('en-US'),
      label: 'school districts',
    },
    {
      value: `$${pilotStatus.laptopUnitCost}`,
      label: 'unit cost per laptop, cleaning included',
    },
  ]

  const latestPosts = posts.slice(0, 2)

  return (
    <>
      <Seo {...seo.home} />

      {/* ---- Opening ---- */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-line/15">
        <BirdPets
          containerRef={heroRef}
          landmarkRef={h1Ref}
          count={birdCount}
          seed={birdSeed}
          className="pointer-events-none absolute inset-0 z-20 select-none text-teal-700 dark:text-brand-cyan"
        />
        <div className="container-content relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
            <div>
              <p className="kicker">Pearland, Texas · Student-run</p>
              <h1
                ref={h1Ref}
                className="mt-4 font-display text-[clamp(2.75rem,7.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-heading"
              >
                Project Digital Divide
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
                Three high schoolers in Pearland take laptops retired by school districts, set them up
                with light software, and get them to students across Greater Houston who need one. Free
                to families.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/volunteer" className="btn-primary">
                  Volunteer
                </Link>
                <Link to="/hardware" className="btn-secondary">
                  See what we've collected
                </Link>
              </div>
            </div>

            <figure>
              <img
                src="/news/klein-pickup-2.jpg"
                alt="The Project Digital Divide team with the loaded car after the Klein ISD pickup"
                width="800"
                height="533"
                className="aspect-[3/2] w-full rounded-[4px] border border-line/15 object-cover"
              />
              <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
                Klein ISD pickup, December 2026. 100 Lenovo 500e Gen 3 Chromebooks loaded up.
              </figcaption>
            </figure>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line/15 pt-6 sm:mt-16 sm:grid-cols-4 sm:gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 font-mono text-xs leading-relaxed text-muted">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-4xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- Mission & Objectives ---- */}
      <section id="mission" className="py-20 sm:py-28">
        <div className="container-content grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="max-w-2xl text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
              Laptops sit in closets while students go without. We connect the two.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
              <p>
                Districts replace laptops every few years, and good ones often get sold or recycled.
                Meanwhile, some kids nearby do their homework on a parent's phone.
              </p>
              <p>
                Most of them still work. We clean them, set them up, and get them to students through
                counselors and workshops.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold leading-tight tracking-tight">What we do</h3>
            <ul className="mt-4 border-t border-line/15">
              {objectives.map((o) => (
                <li
                  key={o}
                  className="flex gap-3 border-b border-line/15 py-3.5 text-base leading-relaxed text-ink"
                >
                  <Check
                    size={15}
                    strokeWidth={2.5}
                    className="mt-1 flex-none text-teal-700 dark:text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- The ledger: collected hardware, pilot status, value ranges ---- */}
      <GlassImpactLedger />

      {/* ---- Bench & placement ---- */}
      <HardwareAcceptanceMatrix />

      {/* ---- Photo roll: pickups, stacks, build sessions ---- */}
      <section className="border-t border-line/15 py-20 sm:py-28">
        <div className="container-content">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Pickups, stacks, and late nights.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            Real photos from both districts and the build table.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-12 sm:gap-6">
            {homeGallery.map((p, i) => (
              <figure
                key={p.src}
                className={
                  i === 0
                    ? 'sm:col-span-7'
                    : i === 1
                      ? 'sm:col-span-5'
                      : 'sm:col-span-6 lg:col-span-4'
                }
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-[4px] border border-line/15 object-cover"
                />
                <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Where the hardware comes from ---- */}
      <section className="border-t border-line/15 py-20 sm:py-28">
        <div className="container-content">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
                Where the hardware comes from
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
                Two Houston-area school districts have passed retired devices to us. Both batches are
                collected.
              </p>
            </div>
            <Link to="/hardware" className={quietLink}>
              Full inventory and value notes
            </Link>
          </div>

          <ul className="mt-8 border-t border-line/15">
            {batches.map((b) => (
              <li
                key={b.district}
                className="grid gap-4 border-b border-line/15 py-6 sm:grid-cols-[9rem_1fr_auto] sm:items-center sm:gap-6"
              >
                <div className="flex h-10 items-center">
                  <img
                    src={b.logo}
                    alt={`${b.district} logo`}
                    loading="lazy"
                    className="h-9 w-auto max-w-[7.5rem] object-contain object-left"
                  />
                </div>
                <div>
                  <p className="font-display text-xl font-bold leading-snug tracking-tight text-heading">
                    {b.district}{' '}
                    <span className="font-sans text-base font-normal text-muted">· {b.model}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">{b.detail}</p>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                  <span className="status-tag status-done">{b.status}</span>
                  <span className="font-mono text-xs text-muted">{b.date}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Latest from the newsletter ---- */}
      <section className="border-t border-line/15 bg-wash py-20 sm:py-28">
        <div className="container-content">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
                Latest from the newsletter
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
                Notes from the bench: what we picked up, what we fixed, and what we learned.
              </p>
            </div>
            <Link to="/newsletter" className={quietLink}>
              All posts
            </Link>
          </div>

          {latestPosts.length === 0 ? (
            <p className="mt-8 border-t border-line/15 pt-6 text-base text-muted">
              No posts yet. Check back soon.
            </p>
          ) : (
            <ul className="mt-8 border-t border-line/15">
              {latestPosts.map((post) => (
                <li key={post.slug} className="border-b border-line/15">
                  <Link to={`/newsletter/${post.slug}`} className="group block py-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          loading="lazy"
                          className="aspect-[3/2] w-full flex-none rounded-[4px] border border-line/15 object-cover sm:w-56"
                        />
                      ) : null}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <time className="font-mono text-xs text-muted" dateTime={post.date}>
                            {formatDate(post.date)}
                          </time>
                          {post.status ? (
                            <span
                              className={`status-tag ${post.status === 'Collected' ? 'status-done' : 'status-open'}`}
                            >
                              {post.status}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-heading transition-colors group-hover:text-teal-700 dark:group-hover:text-brand-cyan">
                          {post.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                          {post.excerpt}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-brand-cyan">
                          Read the article
                          <ArrowRight
                            size={14}
                            className="transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ---- Closing call to action ---- */}
      <section className="border-t border-line/15 py-20 sm:py-28">
        <div className="container-content flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
              We need hands on the bench.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              If you can help test laptops, mentor at a workshop, or reach out to schools, tell us what
              you can do. We will reply by email.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/volunteer" className="btn-primary">
              Volunteer
            </Link>
            <Link to="/#contact" className="btn-secondary">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
