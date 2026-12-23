// Editorial pull quotes. Keeps the shared props API used by About.
// One quote per district contact; add more items when another district writes in.
export default function Testimonials({
  items,
  title = 'In their words',
  className = 'border-t border-line py-16 sm:py-24',
}) {
  if (!items?.length) return null

  return (
    <section className={className}>
      <div className="container-content grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <span className="accent-bar block h-1.5 w-12 rounded-full" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">{title}</h2>
        </div>

        <div className="grid gap-10">
          {items.map((t, i) => (
            <figure key={t.quote} className={i === 0 ? '' : 'border-t border-line pt-8'}>
              <blockquote className="max-w-[52ch] font-display text-2xl font-semibold leading-[1.2] tracking-tight text-heading sm:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-heading">{t.name}</span>
                {t.role ? `, ${t.role}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
