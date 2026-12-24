import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import WhatWeDo from '../components/WhatWeDo'
import { posts, formatDate } from '../lib/posts'
import { inventoryTotals } from '../data/inventory'
import { photos } from '../data/photos'

export default function Home() {
  const latestPosts = posts.slice(0, 2)

  return (
    <>
      <Seo {...seo.home} />

      {/* ---- 1. Hero ---- */}
      <section>
        <div className="container-content pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pt-20">
          <div className="max-w-4xl">
            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-heading [text-wrap:wrap]">
              Getting old school laptops to Houston students.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">
              Three high schoolers in Pearland take laptops retired by school districts, set them up
              with light software, and get them ready for students across Greater Houston who need
              one. Free to families.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link to="/donate#contact" className="btn-primary">
                Request a laptop
              </Link>
              <Link to="/volunteer" className="btn-secondary">
                Volunteer
              </Link>
              <Link to="/numbers" className="link-more">
                See the numbers
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="mt-10 sm:mt-12">
            <img
              src={photos.kleinTrunk.src}
              alt={photos.kleinTrunk.alt}
              width="800"
              height="531"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-2 text-sm text-ink">
              Chromebooks and chargers in the trunk after the Klein ISD pickup.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---- 2. One-sentence laptop count ---- */}
      <section className="pb-12 sm:pb-16" aria-label="Laptops collected so far">
        <div className="container-content">
          <p className="text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-3xl sm:leading-tight">
            {inventoryTotals.laptops} laptops from Alvin and Klein ISD so far.
          </p>
        </div>
      </section>

      {/* ---- 3. What we do + three routes ---- */}
      <WhatWeDo />

      {/* ---- 4. Latest 2 updates ---- */}
      <section className="border-t border-line py-16 sm:py-24">
        <div className="container-content">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              Latest from the newsletter
            </h2>
            <Link to="/newsletter" className="link-more w-fit">
              All posts
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink sm:text-[17px]">
            Updates from our pickups, fixes, and build sessions.
          </p>

          {latestPosts.length === 0 ? (
            <p className="mt-8 text-base text-ink">No posts yet. Check back soon.</p>
          ) : (
            <ul className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8">
              {latestPosts.map((post) => (
                <li key={post.slug} className="h-full">
                  <Link
                    to={`/newsletter/${post.slug}`}
                    className="group flex h-full flex-col text-ink"
                  >
                    {post.image ? (
                      <figure>
                        <img
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          loading="lazy"
                          className="aspect-[3/2] w-full rounded-xl object-cover"
                        />
                      </figure>
                    ) : null}
                    <div className="flex flex-1 flex-col pt-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <time className="text-sm text-muted" dateTime={post.date}>
                          {formatDate(post.date)}
                        </time>
                        {post.status ? (
                          <span className="text-sm font-medium text-ink">{post.status}</span>
                        ) : null}
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-heading transition-colors group-hover:text-brand-slate dark:group-hover:text-brand-teal">
                        {post.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
                        {post.excerpt}
                      </p>
                      <span className="link-more mt-auto pt-4">
                        Read the article
                        <ArrowRight
                          size={16}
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
      <section className="border-t border-line bg-wash py-16 sm:py-20">
        <div className="container-content grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col items-start gap-4 py-1">
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-3xl sm:leading-[1.1]">
              Join the bench.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-ink">
              Test laptops, mentor at a workshop, or reach out to a school district. We will reply by
              email.
            </p>
            <Link to="/volunteer" className="btn-primary mt-auto">
              Volunteer
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col items-start gap-4 py-1">
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-3xl sm:leading-[1.1]">
              Request a laptop or donate parts.
            </h2>
            <p className="max-w-md text-base leading-relaxed text-ink">
              Have spare chargers, parts, or retired laptops? Tell us what you have, or ask for a
              laptop for a student.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
              <Link to="/donate#contact" className="btn-primary">
                Request a laptop
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/donate" className="btn-secondary">
                Donate or contact us
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
