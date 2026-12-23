import { Link } from 'react-router-dom'
import { posts, formatDate } from '../lib/posts'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import Reveal from '../components/Reveal'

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

      <section className="border-b border-line/15">
        <div className="container-content py-14 sm:py-20">
          <p className="kicker">Notes from the bench</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-heading sm:text-6xl">
            Newsletter
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
            What we picked up, what we fixed, and what we learned. Notes from the three of us in Pearland.
          </p>
        </div>
      </section>

      <section className="container-content py-14 sm:py-20">
        {posts.length === 0 ? (
          <p className="border-t border-line/15 pt-8 text-muted">No posts yet. Check back soon.</p>
        ) : (
          <>
            {featured && (
              <Reveal>
                <Link
                  to={`/newsletter/${featured.slug}`}
                  className="group grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14"
                >
                  {featured.image ? (
                    <figure>
                      <img
                        src={featured.image}
                        alt={featured.imageAlt || featured.title}
                        className="aspect-[4/3] w-full rounded-[4px] border border-line/15 object-cover"
                      />
                      <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
                        {featured.imageAlt || featured.title}
                      </figcaption>
                    </figure>
                  ) : null}

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <time dateTime={featured.date} className="font-mono text-xs text-muted sm:text-[13px]">
                        {formatDate(featured.date)}
                      </time>
                      <StatusTag status={featured.status} />
                    </div>
                    <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-heading transition-colors duration-150 group-hover:text-teal-700 dark:group-hover:text-brand-cyan sm:text-5xl">
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                      {featured.excerpt}
                    </p>
                    <span className="mt-6 inline-block text-sm font-semibold text-heading underline decoration-line/30 underline-offset-4 transition-colors group-hover:text-teal-700 group-hover:decoration-teal-700 dark:group-hover:text-brand-cyan dark:group-hover:decoration-brand-cyan">
                      Read the article
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {earlier.length > 0 && (
              <div className="mt-16 sm:mt-24">
                <h2 className="font-mono text-xs font-medium text-muted sm:text-[13px]">Earlier posts</h2>
                <div className="mt-4">
                  {earlier.map((post) => (
                    <Reveal key={post.slug}>
                      <Link
                        to={`/newsletter/${post.slug}`}
                        className="group grid gap-5 border-t border-line/15 py-8 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-10"
                      >
                        <div className="flex gap-5 sm:gap-7">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={post.imageAlt || ''}
                              loading="lazy"
                              className="hidden h-24 w-36 flex-none rounded-[4px] border border-line/15 object-cover sm:block"
                            />
                          ) : null}
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <time dateTime={post.date} className="font-mono text-xs text-muted sm:text-[13px]">
                                {formatDate(post.date)}
                              </time>
                              <StatusTag status={post.status} />
                            </div>
                            <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight text-heading transition-colors duration-150 group-hover:text-teal-700 dark:group-hover:text-brand-cyan sm:text-2xl">
                              {post.title}
                            </h3>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>
                        <span className="inline-block text-sm font-semibold text-heading underline decoration-line/30 underline-offset-4 transition-colors group-hover:text-teal-700 group-hover:decoration-teal-700 dark:group-hover:text-brand-cyan dark:group-hover:decoration-brand-cyan">
                          Read
                        </span>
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
