import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { contributors, partners, sponsors } from '../data/contributors'

const SPONSOR_TYPES = ['School', 'Business', 'Partner']

const linkClass =
  'inline-flex items-center gap-1 text-sm font-semibold text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:text-brand-cyan dark:decoration-brand-cyan/40'

export default function WiderCircle() {
  return (
    <section
      id="wider-circle-heading"
      aria-labelledby="wider-circle-title"
      className="border-y border-line bg-wash py-16 sm:py-24"
    >
      <div className="container-content">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="accent-bar block h-1.5 w-12 rounded-full" aria-hidden="true" />
            <h2
              id="wider-circle-title"
              className="mt-4 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl"
            >
              Outreach &amp; volunteers
            </h2>
          </div>

          {contributors.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              {contributors.map((person) => (
                <article
                  key={person.name || person.role}
                  className="flex h-full flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-4"
                >
                  <div className="aspect-square w-full overflow-hidden rounded-[12px] border border-line bg-raised">
                    {person.photo ? (
                      <img
                        src={person.photo}
                        alt={person.name || person.role}
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-muted">
                        Photo coming soon
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col items-start px-1 pb-1 pt-4">
                    <span className="role-pill">{person.role}</span>
                    <h3 className="mt-3 text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                      {person.name || person.role}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-muted">
                      {person.contribution}
                    </p>
                    {person.link && (
                      <a href={person.link} className={`${linkClass} mt-auto pt-3`}>
                        Learn more <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-16 border-t border-line pt-10 sm:mt-20 sm:pt-14">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Districts &amp; sponsors
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Two districts have handed over retired devices so far.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {partners.map((partner) => (
              <article
                key={partner.name}
                className="flex h-full flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 items-center">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        loading="lazy"
                        className="h-9 w-auto max-w-[8rem] object-contain object-left"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-line font-display text-xs font-bold tracking-tight text-heading"
                      >
                        {partner.short || partner.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  {partner.status && (
                    <span className="status-tag status-done">{partner.status}</span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight">{partner.name}</h3>
                {partner.note && (
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                    {partner.note}
                  </p>
                )}
              </article>
            ))}
          </div>

          {sponsors.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-6">
              {sponsors.map((sponsor) => (
                <article
                  key={sponsor.name}
                  className="flex h-full flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-5"
                >
                  <span className="status-tag status-open w-fit">{sponsor.tier}</span>
                  <h3 className="mt-3 text-xl font-bold leading-tight tracking-tight">{sponsor.name}</h3>
                  {sponsor.note && (
                    <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                      {sponsor.note}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex flex-col gap-5 rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h3 className="text-xl font-bold leading-tight tracking-tight">Be our first sponsor</h3>
                <p className="mt-1 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                  Cover parts or shipping, or fund a batch of laptops.
                </p>
                <p className="mt-2 text-sm text-muted">{SPONSOR_TYPES.join(' · ')}</p>
              </div>
              <Link to="/volunteer" className="btn-secondary w-fit px-4 py-2.5">
                Get in touch <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
