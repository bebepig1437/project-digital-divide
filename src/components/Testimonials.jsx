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
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">{title}</h2>
        </div>

        <div className="grid gap-10">
          {items.map((t, i) => (
            <figure key={t.quote} className={i === 0 ? '' : 'border-t border-line pt-8'}>
              <blockquote className="max-w-[52ch] font-display text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-heading sm:text-3xl sm:leading-[1.25]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-heading">{t.name}</span>
                {t.role ? `, ${t.role}` : ''}
                {t.about ? `, on ${t.about}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
