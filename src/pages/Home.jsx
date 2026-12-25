import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import WhatWeDo from '../components/WhatWeDo'
import HomeHero from '../components/HomeHero'
import { posts, formatDate } from '../lib/posts'

export default function Home() {
  const latestPosts = posts.slice(0, 2)

  return (
    <>
      <Seo {...seo.home} />

      {/* ---- 1. Hero ---- */}
      <HomeHero />

      {/* ---- 2. What we do + three routes ---- */}
      <WhatWeDo />

      {/* ---- 3. Latest 2 updates ---- */}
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

      {/* ---- 4. Compact action footer ---- */}
      <section className="border-t border-line bg-wash py-16 sm:py-20">
        <div className="container-content">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-3xl sm:leading-[1.1]">
              Request a laptop or donate parts.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink">
              Have spare chargers, parts, or retired laptops? Tell us what you have, or ask for a
              laptop for a student.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/request" className="btn-primary">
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
