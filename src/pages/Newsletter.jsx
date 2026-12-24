import { Link } from 'react-router-dom'
import { posts, formatDate } from '../lib/posts'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import Reveal from '../components/Reveal'

const hoverTitle =
  'transition-colors duration-150 group-hover:text-brand-slate dark:group-hover:text-brand-teal'

const readLink =
  'link-accent inline-block text-sm font-semibold group-hover:decoration-brand-slate dark:group-hover:decoration-brand-cyan'

function StatusTag({ status }) {
  if (!status) return null
  const done = status === 'Collected'
  return <span className={`status-tag ${done ? 'status-done' : 'status-open'}`}>{status}</span>
}

export default function Newsletter() {
  const [featured, ...earlier] = posts
  return (
    <>
      <Seo {...seo.newsletter} />

      <section className="border-b border-line">
        <div className="container-content py-12 sm:py-16">
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-heading sm:text-6xl sm:leading-[1.08]">
            Newsletter
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
            What we picked up, what we fixed, and what we learned. Notes from the three of us in
            Pearland.
          </p>
        </div>
      </section>

      <section className="container-content py-12 sm:py-16">
        {posts.length === 0 ? (
          <p className="border-t border-line pt-8 text-muted">No posts yet. Check back soon.</p>
        ) : (
          <>
            {featured && (
              <Reveal>
                <Link
                  to={`/newsletter/${featured.slug}`}
                  className="group grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14"
                >
                  {featured.image ? (
                    <figure className="photo-frame">
                      <img
                        src={featured.image}
                        alt={featured.imageAlt || featured.title}
                        className="aspect-[3/2]"
                      />
                      <figcaption>{featured.imageAlt || featured.title}</figcaption>
                    </figure>
                  ) : null}

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <time
                        dateTime={featured.date}
                        className="text-xs text-muted sm:text-[13px]"
                      >
                        {formatDate(featured.date)}
                      </time>
                      <StatusTag status={featured.status} />
                    </div>
                    <h2
                      className={`mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-5xl sm:leading-[1.1] ${hoverTitle}`}
                    >
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                      {featured.excerpt}
                    </p>
                    <span className={`mt-6 ${readLink}`}>Read the article</span>
                  </div>
                </Link>
              </Reveal>
            )}

            {earlier.length > 0 && (
              <div className="mt-16 sm:mt-24">
                <h2 className="text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl sm:leading-[1.1]">
                  Earlier posts
                </h2>
                <div className="mt-4">
                  {earlier.map((post) => (
                    <Reveal key={post.slug}>
                      <Link
                        to={`/newsletter/${post.slug}`}
                        className="group grid gap-5 border-t border-line py-8 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-10"
                      >
                        <div className="flex gap-5 sm:gap-7">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.imageAlt || ''}
                              loading="lazy"
                              className="hidden h-24 w-36 flex-none rounded-[6px] border border-line object-cover sm:block"
                            />
                          ) : null}
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <time
                                dateTime={post.date}
                                className="text-xs text-muted sm:text-[13px]"
                              >
                                {formatDate(post.date)}
                              </time>
                              <StatusTag status={post.status} />
                            </div>
                            <h3
                              className={`mt-2 font-display text-xl font-extrabold leading-[1.1] tracking-tight text-heading sm:text-2xl sm:leading-[1.1] ${hoverTitle}`}
                            >
                              {post.title}
                            </h3>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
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
