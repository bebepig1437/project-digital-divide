import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import WhatWeDo from '../components/WhatWeDo'
import HomeHero from '../components/HomeHero'
import StatGrid from '../components/StatGrid'
import Photo from '../components/Photo'
import { photos } from '../data/photos'
import { posts, formatDate } from '../lib/posts'
import { inventoryTotals, pilotStatus } from '../data/inventory'

const num = (n) => n.toLocaleString('en-US')

export default function Home() {
  const latestPost = posts[0]
  const proof = [
    { value: num(inventoryTotals.laptops), label: 'laptops collected' },
    { value: num(inventoryTotals.districts), label: 'school districts' },
    { value: num(pilotStatus.devicesDeployed), label: 'laptops placed with students yet' },
  ]

  return (
    <>
      <Seo {...seo.home} />

      {/* ---- 1. Hero ---- */}
      <HomeHero />

      {/* ---- 2. Proof ---- */}
      <section className="border-t border-line py-12 sm:py-16" aria-labelledby="home-proof-title">
        <div className="container-content">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2
              id="home-proof-title"
              className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]"
            >
              Where things stand
            </h2>
            <Link to="/numbers" className="link-more w-fit">
              See all the numbers
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <StatGrid className="mt-8" items={proof} />

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink sm:text-[17px]">
            Both batches came to us retired from Alvin ISD and Klein ISD. We have not placed any
            laptops with students yet. That is the next step.
          </p>
        </div>
      </section>

      {/* ---- 3. What we do + three planned routes ---- */}
      <WhatWeDo />

      {/* ---- 4. Latest update ---- */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="container-content">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
              Latest update
            </h2>
            <Link to="/newsletter" className="link-more w-fit">
              All posts
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {!latestPost ? (
            <p className="mt-8 text-base text-ink">No posts yet. Check back soon.</p>
          ) : (
            <Link
              to={`/newsletter/${latestPost.slug}`}
              className="group mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14"
            >
              {latestPost.image ? (
                <figure className="overflow-hidden rounded-xl">
                  <Photo
                    src={latestPost.image}
                    alt={latestPost.imageAlt || latestPost.title}
                    ratio="3/2"
                    zoom
                  />
                </figure>
              ) : null}

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <time className="text-sm text-muted" dateTime={latestPost.date}>
                    {formatDate(latestPost.date)}
                  </time>
                  {latestPost.status ? (
                    <span className="text-sm font-medium text-ink">{latestPost.status}</span>
                  ) : null}
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading transition-colors group-hover:text-brand-slate sm:text-4xl sm:leading-[1.08] dark:group-hover:text-brand-teal">
                  {latestPost.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                  {latestPost.excerpt}
                </p>
                <span className="link-more mt-5">
                  Read the update
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* ---- 5. Help block ---- */}
      <section className="border-t border-line bg-wash py-16 sm:py-20">
        <div className="container-content grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <figure className="overflow-hidden rounded-xl">
            <Photo src={photos.benchJoshua.src} alt={photos.benchJoshua.alt} ratio="3/2" />
          </figure>
          <div>
            <h2 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
              Keep the next batch moving.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink">
              Have spare laptops, chargers, or parts? Want to help on the bench? Or need a laptop
              for a student? Tell us what you have or need.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/get-involved" className="btn-primary">
                Get involved
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/request" className="btn-secondary">
                Request a laptop
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
