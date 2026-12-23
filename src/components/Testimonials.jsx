// Editorial pull quotes. Keeps the shared props API used by About.
export default function Testimonials({
  items,
  title = 'In their words',
  className = 'border-t border-line/15 py-16 sm:py-24',
}) {
  if (!items?.length) return null

  return (
    <section className={className}>
      <div className="container-content grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">{title}</h2>

        <div className="grid gap-10">
          {items.map((t, i) => (
            <figure
              key={t.quote}
              className={i === 0 ? '' : 'border-t border-line/15 pt-8'}
            >
              <blockquote className="max-w-[52ch] font-display text-2xl font-semibold leading-[1.2] tracking-tight text-heading sm:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-mono text-xs leading-relaxed text-muted">
                {t.name}
                {t.role ? ` — ${t.role}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
