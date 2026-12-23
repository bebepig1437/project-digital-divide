import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo'
import { seo, siteUrl } from '../lib/seo'
import { posts, getPost, formatDate } from '../lib/posts'

const backLink =
  'inline-flex items-center gap-1.5 text-sm font-medium text-heading underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan'

function MarkdownImage({ src, alt, title }) {
  return (
    <figure>
      <img src={src} alt={alt || ''} title={title || undefined} loading="lazy" />
      {(title || alt) && <figcaption>{title || alt}</figcaption>}
    </figure>
  )
}

function MarkdownLink({ href, children, ...props }) {
  const external = typeof href === 'string' && /^https?:\/\//.test(href)
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  )
}

export default function NewsletterPost() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) {
    return (
      <>
        <Seo {...seo.notFound} noindex />
        <section className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
          <span className="accent-bar block h-1.5 w-14 rounded-full" aria-hidden="true" />
          <h1 className="mt-5 text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Post not found
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            This post may have moved, or the link may be old.
          </p>
          <Link to="/newsletter" className="btn-secondary mt-8">
            All posts
          </Link>
        </section>
      </>
    )
  }

  const imageUrl = post.image ? `${siteUrl}${post.image}` : `${siteUrl}/logo.webp`
  // If the article body already leads with the cover photo, skip the duplicate.
  const coverInBody = Boolean(post.image && post.content.includes(post.image))
  const nextPost = posts.find((p) => p.slug !== post.slug)

  const components = {
    img: ({ node, ...props }) => <MarkdownImage {...props} />,
    a: ({ node, ...props }) => <MarkdownLink {...props} />,
  }

  return (
    <>
      <Seo
        title={`${post.title} | Project Digital Divide`}
        description={post.excerpt}
        path={`/newsletter/${slug}`}
        type="article"
        image={imageUrl}
        imageAlt={post.imageAlt || post.title}
        publishedTime={post.date}
        card="summary_large_image"
      />

      <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <Link to="/newsletter" className={backLink}>
          <ArrowLeft size={14} aria-hidden="true" /> All posts
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <time dateTime={post.date} className="font-mono text-xs text-muted sm:text-[13px]">
              {formatDate(post.date)}
            </time>
            {post.status && (
              <span className={`status-tag ${post.status === 'Collected' ? 'status-done' : 'status-open'}`}>
                {post.status}
              </span>
            )}
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.0] tracking-[-0.03em] text-heading sm:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">{post.excerpt}</p>
        </header>

        {post.image && !coverInBody && (
          <figure className="photo-frame mt-9">
            <img src={post.image} alt={post.imageAlt || post.title} className="aspect-[3/2]" />
            <figcaption>{post.imageAlt || post.title}</figcaption>
          </figure>
        )}

        <div className="prose-pdd mt-10">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="mt-14 flex flex-wrap items-start justify-between gap-6 border-t border-line pt-6">
          <Link to="/newsletter" className={backLink}>
            <ArrowLeft size={14} aria-hidden="true" /> Back to all posts
          </Link>
          {nextPost && (
            <Link to={`/newsletter/${nextPost.slug}`} className="group max-w-xs text-left sm:text-right">
              <span className="block font-mono text-xs text-muted">Read next</span>
              <span className="mt-1 block font-display text-base font-bold leading-snug tracking-tight text-heading transition-colors duration-150 group-hover:text-brand-slate dark:group-hover:text-brand-cyan">
                {nextPost.title}
              </span>
            </Link>
          )}
        </footer>
      </article>
    </>
  )
}
