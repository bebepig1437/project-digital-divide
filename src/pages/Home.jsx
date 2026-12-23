import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import BirdPets from '../components/BirdPets/BirdPets.jsx'
import StatGrid from '../components/StatGrid'
import WhatWeDo from '../components/WhatWeDo'
import { posts, formatDate } from '../lib/posts'
import { inventoryTotals, pilotStatus } from '../data/inventory'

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
      label: 'items collected',
    },
    {
      value: inventoryTotals.laptops.toLocaleString('en-US'),
      label: 'laptops sourced',
    },
    {
      value: inventoryTotals.districts.toLocaleString('en-US'),
      label: 'school districts',
    },
    {
      value: `$${pilotStatus.laptopUnitCost}`,
      label: 'unit cost per laptop',
    },
  ]

  const latestPosts = posts.slice(0, 2)

  return (
    <>
      <Seo {...seo.home} />

      {/* ---- 1. Hero ---- */}
      <section ref={heroRef} className="hero-wash relative overflow-hidden">
        <BirdPets
          containerRef={heroRef}
          landmarkRef={h1Ref}
          count={birdCount}
          seed={birdSeed}
          className="pointer-events-none absolute inset-0 z-20 select-none text-brand-teal dark:text-brand-cyan"
        />
        <div className="container-content relative z-10 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <span className="accent-bar block h-1.5 w-16 rounded-full" aria-hidden="true" />
              <h1
                ref={h1Ref}
                className="mt-5 font-display text-[clamp(2.6rem,6.4vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-heading"
              >
                Good laptops, back in students&apos; hands.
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
                <Link to="/numbers" className="btn-secondary">
                  See the numbers
                </Link>
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[24px] bg-brand-pale/45 dark:bg-brand-slate/50"
              />
              <figure className="photo-frame relative">
                <img
                  src="/news/klein-pickup-2.jpg"
                  alt="The Project Digital Divide team with the loaded car after the Klein ISD pickup"
                  width="800"
                  height="533"
                  className="aspect-[3/2] object-cover"
                />
                <figcaption>
                  The team with the loaded car after the Klein ISD pickup, December 2026.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 2. Impact bar (single stat block) ---- */}
      <section className="pb-14 sm:pb-20" aria-label="Impact so far">
        <div className="container-content">
          <StatGrid items={stats} />
        </div>
      </section>

      {/* ---- 3. What we do + three routes ---- */}
      <WhatWeDo />

      {/* ---- 4. Latest 2 updates ---- */}
      <section className="py-16 sm:py-24">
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
            <Link
              to="/newsletter"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan"
            >
              All posts
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {latestPosts.length === 0 ? (
            <p className="mt-8 rounded-[14px] border-[1.5px] border-line bg-surface p-6 text-base text-muted">
              No posts yet. Check back soon.
            </p>
          ) : (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
              {latestPosts.map((post) => (
                <li key={post.slug} className="h-full">
                  <Link
                    to={`/newsletter/${post.slug}`}
                    className="photo-frame group flex h-full flex-col text-ink transition duration-200 hover:-translate-y-1 active:scale-[0.99] motion-reduce:transform-none"
                  >
                    {post.image ? (
                      <figure>
                        <img
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          loading="lazy"
                          className="aspect-[3/2]"
                        />
                        <figcaption>{post.imageAlt || post.title}</figcaption>
                      </figure>
                    ) : null}
                    <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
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
                      <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-heading transition-colors group-hover:text-brand-slate dark:group-hover:text-brand-cyan">
                        {post.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-slate dark:text-brand-cyan">
                        Read the article
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ---- 5. Compact action footer ---- */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-content grid gap-5 md:grid-cols-2">
          <div className="flex h-full flex-col items-start gap-4 rounded-[18px] border-[1.5px] border-line bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              Join the bench.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted">
              Test laptops, mentor at a workshop, or reach out to a school district. We will reply by
              email.
            </p>
            <Link to="/volunteer" className="btn-primary mt-auto">
              Volunteer
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex h-full flex-col items-start gap-4 rounded-[18px] border-[1.5px] border-line bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              Donate parts or request a laptop.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-muted">
              Have spare chargers, parts, or retired laptops? Tell us what you have, or ask for a
              laptop for a student.
            </p>
            <Link to="/donate" className="btn-secondary mt-auto">
              Donate or contact us
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
