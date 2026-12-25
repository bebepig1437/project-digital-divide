import { Link } from 'react-router-dom'
import { posts, formatDate } from '../lib/posts'
import Seo from '../components/Seo'
import Photo from '../components/Photo'
import { seo } from '../lib/seo'
import Reveal from '../components/Reveal'

const hoverTitle =
  'transition-colors duration-150 group-hover:text-brand-slate dark:group-hover:text-brand-teal'

const readLink = 'link-more group-hover:underline'

export default function Newsletter() {
  const [featured, ...earlier] = posts
  return (
    <>
      <Seo {...seo.newsletter} />

      <section className="border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]">
            Newsletter
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
            Updates from our pickups, fixes, and build sessions. Written by the three of us in
            Pearland.
          </p>
        </div>
      </section>

      <section className="container-content py-12 sm:py-16">
        {posts.length === 0 ? (
          <p className="border-t border-line pt-8 text-base text-ink">No posts yet. Check back soon.</p>
        ) : (
          <>
            {featured && (
              <Reveal>
                <Link
                  to={`/newsletter/${featured.slug}`}
                  className="group grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14"
                >
                  {featured.image ? (
                    <figure className="overflow-hidden rounded-xl">
                      <Photo
                        src={featured.image}
                        alt={featured.imageAlt || featured.title}
                        ratio="3/2"
                        loading="eager"
                        zoom
                      />
                    </figure>
                  ) : null}

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <time dateTime={featured.date} className="text-sm text-muted">
                        {formatDate(featured.date)}
                      </time>
                      {featured.status ? (
                        <span className="text-sm font-medium text-ink">{featured.status}</span>
                      ) : null}
                    </div>
                    <h2
                      className={`mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-5xl sm:leading-[1.08] ${hoverTitle}`}
                    >
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
                      {featured.excerpt}
                    </p>
                    <span className={`mt-6 ${readLink}`}>Read the article</span>
                  </div>
                </Link>
              </Reveal>
            )}

            {earlier.length > 0 && (
              <div className="mt-16 sm:mt-24">
                <h2 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
                  Earlier posts
                </h2>
                <div className="mt-4">
                  {earlier.map((post) => (
                    <Reveal key={post.slug}>
                      <Link
                        to={`/newsletter/${post.slug}`}
                        className="group grid gap-5 border-t border-line py-8 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-10"
                      >
                        <div className="grid gap-5 sm:grid-cols-[13rem_1fr] sm:items-start sm:gap-7">
                          {post.image ? (
                            <figure className="overflow-hidden rounded-xl">
                              <Photo
                                src={post.image}
                                alt={post.imageAlt || post.title}
                                ratio="3/2"
                                zoom
                              />
                            </figure>
                          ) : null}
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <time dateTime={post.date} className="text-sm text-muted">
                                {formatDate(post.date)}
                              </time>
                              {post.status ? (
                                <span className="text-sm font-medium text-ink">{post.status}</span>
                              ) : null}
                            </div>
                            <h3
                              className={`mt-2 font-display text-xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-2xl sm:leading-[1.08] ${hoverTitle}`}
                            >
                              {post.title}
                            </h3>
                            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>
                        <span className={readLink}>Read</span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
