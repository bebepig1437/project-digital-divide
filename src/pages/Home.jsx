import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import BirdPets from '../components/BirdPets/BirdPets.jsx'
import StatGrid from '../components/StatGrid'
import WhatWeDo from '../components/WhatWeDo'
import { posts, formatDate } from '../lib/posts'
import { inventoryTotals } from '../data/inventory'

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
  ]

  const latestPosts = posts.slice(0, 2)

  return (
    <>
      <Seo {...seo.home} />

      {/* ---- 1. Hero ---- */}
      <section ref={heroRef} className="relative overflow-hidden">
        <BirdPets
          containerRef={heroRef}
          landmarkRef={h1Ref}
          count={birdCount}
          seed={birdSeed}
          className="pointer-events-none absolute inset-0 z-20 select-none text-brand-teal"
        />
        <div className="container-content relative z-10 pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 xl:gap-12">
            <div>
              <h1
                ref={h1Ref}
                className="font-display text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-heading [text-wrap:wrap]"
              >
                Old school laptops, back in use.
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
              <figure className="photo-frame relative">
                <img
                  src="/news/klein-pickup-2.jpg"
                  alt="The Project Digital Divide team with the loaded car after the Klein ISD pickup"
                  width="800"
                  height="533"
                  className="aspect-[4/3] object-cover"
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
      <section className="pb-12 sm:pb-16" aria-label="Impact so far">
        <div className="container-content">
          <StatGrid items={stats} />
        </div>
      </section>

      {/* ---- 3. What we do + three routes ---- */}
      <WhatWeDo />

      {/* ---- 4. Latest 2 updates ---- */}
      <section className="py-16 sm:py-24">
        <div className="container-content">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Latest from the newsletter
            </h2>
            <Link
              to="/newsletter"
              className="link-accent inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
            >
              All posts
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
            Updates from our pickups, fixes, and build sessions.
          </p>

          {latestPosts.length === 0 ? (
            <p className="mt-8 rounded-xl border border-line bg-surface p-6 text-base text-muted">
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
                    <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <time className="text-xs text-muted" dateTime={post.date}>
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
                      <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-heading transition-colors group-hover:text-brand-slate dark:group-hover:text-brand-teal">
                        {post.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                      <span className="link-accent mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold group-hover:decoration-brand-slate dark:group-hover:decoration-brand-cyan">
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
      <section className="bg-band py-16 text-band-text sm:py-20">
        <div className="container-content grid gap-5 md:grid-cols-2">
          <div className="flex h-full flex-col items-start gap-4 rounded-xl border border-white/15 bg-white/[0.06] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight text-band-text sm:text-3xl sm:leading-[1.1]">
              Join the bench.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-band-muted">
              Test laptops, mentor at a workshop, or reach out to a school district. We will reply by
              email.
            </p>
            <Link
              to="/volunteer"
              className="btn-primary mt-auto bg-white text-brand-slate hover:bg-brand-cyan focus-visible:ring-brand-cyan focus-visible:ring-offset-[color:var(--band-dark-bg)] dark:bg-white dark:text-brand-slate dark:hover:bg-brand-cyan"
            >
              Volunteer
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex h-full flex-col items-start gap-4 rounded-xl border border-white/15 bg-white/[0.06] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight text-band-text sm:text-3xl sm:leading-[1.1]">
              Donate parts or request a laptop.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-band-muted">
              Have spare chargers, parts, or retired laptops? Tell us what you have, or ask for a
              laptop for a student.
            </p>
            <Link
              to="/donate"
              className="btn-secondary mt-auto border-white/40 bg-transparent text-band-text hover:border-white/70 hover:bg-white/10 focus-visible:ring-brand-cyan focus-visible:ring-offset-[color:var(--band-dark-bg)] dark:bg-transparent dark:text-band-text dark:hover:border-white/70 dark:hover:bg-white/10"
            >
              Donate or contact us
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
