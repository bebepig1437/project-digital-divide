import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import Photo from './Photo'

const headingPattern = /^##\s+(.+)$/
const photoPattern = /^!\[([^\]]*)\]\((\S+)\)$/

function parseStory(markdown) {
  const sections = []
  let section = { heading: '', lines: [] }

  const flush = () => {
    const photos = []
    const proseLines = []
    for (const line of section.lines) {
      const photo = photoPattern.exec(line.trim())
      if (photo) photos.push({ alt: photo[1], src: photo[2] })
      else proseLines.push(line)
    }
    const prose = proseLines.join('\n').trim()
    if (section.heading || prose || photos.length > 0) {
      sections.push({ heading: section.heading, prose, photos })
    }
  }

  for (const line of markdown.split(/\r?\n/)) {
    const heading = headingPattern.exec(line)
    if (heading) {
      flush()
      section = { heading: heading[1].trim(), lines: [] }
    } else {
      section.lines.push(line)
    }
  }

  flush()
  return sections
}

function StoryPhoto({ src, alt, eager = false }) {
  return (
    <figure>
      <Photo src={src} alt={alt || ''} ratio="3/2" loading={eager ? 'eager' : 'lazy'} />
    </figure>
  )
}

function StoryHeading({ children, compact = false }) {
  return (
    <h2
      className={`font-display font-semibold leading-[1.08] tracking-[-0.015em] text-heading ${
        compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
      }`}
    >
      {children}
    </h2>
  )
}

function PhotoList({ photos }) {
  return photos.map((photo, index) => (
    <StoryPhoto key={`${photo.src}-${index}`} src={photo.src} alt={photo.alt} />
  ))
}

export default function NewsletterStory({ post }) {
  const sections = parseStory(post.content)
  const hasAsk = Boolean(post.askTitle && post.askBody && post.askButton && post.askHref)
  let textSections = 0

  return (
    <div className="mt-9">
      {post.image && <StoryPhoto src={post.image} alt={post.imageAlt || post.title} eager />}

      {sections.map((section, index) => {
        const key = `${section.heading || 'section'}-${index}`

        if (section.photos.length > 0 && !section.prose) {
          return (
            <section key={key} className="mt-14">
              {section.heading && <StoryHeading compact>{section.heading}</StoryHeading>}
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <PhotoList photos={section.photos} />
              </div>
            </section>
          )
        }

        const reverse = section.photos.length > 0 && textSections % 2 === 1
        if (section.prose) textSections += 1

        return (
          <section key={key} className="mt-16">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
              <div className={reverse ? 'lg:order-2' : undefined}>
                {section.heading && <StoryHeading>{section.heading}</StoryHeading>}
                {section.prose && (
                  <div className="story-copy mt-4 space-y-4">
                    <ReactMarkdown>{section.prose}</ReactMarkdown>
                  </div>
                )}
              </div>

              {section.photos.length > 0 && (
                <div
                  className={`grid gap-4 ${section.photos.length > 1 ? 'sm:grid-cols-2' : ''} ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <PhotoList photos={section.photos} />
                </div>
              )}
            </div>
          </section>
        )
      })}

      {hasAsk && (
        <aside className="mt-16 rounded-xl border border-line bg-wash p-7 sm:p-10">
          <StoryHeading>{post.askTitle}</StoryHeading>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink">{post.askBody}</p>
          {post.askHref.startsWith('/') ? (
            <Link to={post.askHref} className="btn-primary mt-6">
              {post.askButton}
            </Link>
          ) : (
            <a href={post.askHref} className="btn-primary mt-6">
              {post.askButton}
            </a>
          )}
        </aside>
      )}
    </div>
  )
}
