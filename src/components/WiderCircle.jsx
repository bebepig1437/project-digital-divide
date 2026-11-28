import { Link } from 'react-router-dom'
import { ArrowUpRight, ImageIcon, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import { contributors, partners, sponsors } from '../data/contributors'

const SPONSOR_TYPES = ['School', 'Business', 'Partner']

export default function WiderCircle() {
  // One or two contributors get wide cards on desktop; more than that falls
  // back to the four-up grid so the section still scales.
  const wideCards = contributors.length <= 2

  return (
    <section className="pt-16 sm:pt-20 pb-10 sm:pb-20" aria-labelledby="wider-circle-heading">
      <div className="container-content">
        <h2 id="wider-circle-heading" className="text-3xl font-bold leading-tight sm:text-4xl">Outreach &amp; volunteers</h2>

        {contributors.length > 0 && (
          <div className={`mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 ${wideCards ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
            {contributors.map((person, i) => (
              <Reveal key={person.name || person.role} delay={i * 40} className="h-full">
                <article className={`flex h-full flex-col overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-sm ${wideCards ? 'lg:flex-row' : ''}`}>
                  <div className={`aspect-[9/8] w-full overflow-hidden bg-raised ${wideCards ? 'lg:aspect-auto lg:w-[42%] lg:shrink-0' : ''}`}>
                    {person.photo ? (
                      <img
                        src={person.photo}
                        alt={person.name || person.role}
                        className="h-full w-full object-cover object-[50%_30%]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center border border-dashed border-line/20 bg-brand-pale/25 text-heading/40">
                        <ImageIcon size={28} strokeWidth={1.5} />
                        <span className="sr-only">Contributor photo coming soon</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-brand-cyan">
                      {person.name ? person.role : 'Contributor'}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-tight tracking-tight text-heading">
                      {person.name || person.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {person.contribution}
                    </p>
                    {person.link && (
                      <a
                        href={person.link}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-heading underline underline-offset-2 hover:decoration-2 dark:hover:text-brand-pale sm:text-sm"
                      >
                        Learn more <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-12 sm:mt-14">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Districts &amp; sponsors</h2>

          <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner, i) => (
              <Reveal key={partner.name} delay={i * 40} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line/10 bg-surface p-4 shadow-sm">
                  <div className="flex h-10 items-center">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt=""
                        loading="lazy"
                        className="h-10 w-auto max-w-[8rem] object-contain object-left"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-teal/20 bg-brand-pale/40 font-display text-xs font-bold tracking-tight text-heading"
                      >
                        {partner.short || partner.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-heading sm:text-base">
                    {partner.name}
                  </p>
                  {partner.note && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {partner.note}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}

            {sponsors.length > 0 ? (
              sponsors.map((sponsor) => (
                <a
                  key={sponsor.name}
                  href={sponsor.link || '/volunteer'}
                  className="group flex h-full flex-col rounded-2xl border border-line/10 bg-surface p-4 shadow-sm transition hover:border-brand-teal/40 hover:shadow-md"
                >
                  {sponsor.logo ? (
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="h-8 w-auto object-contain"
                    />
                  ) : (
                    <p className="font-display text-sm font-bold text-heading sm:text-base">
                      {sponsor.name}
                    </p>
                  )}
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-teal dark:text-brand-cyan">
                    {sponsor.tier}
                  </p>
                  {sponsor.note && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {sponsor.note}
                    </p>
                  )}
                </a>
              ))
            ) : (
              <div className="flex h-full flex-col rounded-2xl border border-dashed border-line/25 bg-surface/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal dark:text-brand-cyan">
                  Open
                </p>
                <p className="mt-2 font-display text-sm font-bold text-heading sm:text-base">
                  Sponsor types
                </p>
                <ul className="mt-3 space-y-0.5 text-sm text-muted">
                  {SPONSOR_TYPES.map((type) => (
                    <li key={type}>{type}</li>
                  ))}
                </ul>
              </div>
            )}

            {sponsors.length === 0 && (
              <Link
                to="/volunteer"
                className="group flex h-full flex-col justify-between rounded-2xl bg-brand-slate p-4 text-white shadow-sm transition hover:bg-brand-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <Sparkles className="text-brand-pale" size={18} />
                <div className="mt-4">
                  <p className="font-display text-sm font-bold sm:text-base">Be our first sponsor</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">
                    Cover parts or shipping, or fund a batch of laptops.
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-pale sm:text-sm">
                  Get in touch <ArrowUpRight size={14} />
                </span>
              </Link>
            )}
          </div>

          {sponsors.length > 0 && (
            <Link
              to="/volunteer"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-heading underline underline-offset-2 hover:decoration-2 dark:hover:text-brand-pale"
            >
              Become a sponsor <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
