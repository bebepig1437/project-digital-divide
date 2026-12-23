import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { contributors, partners, sponsors } from '../data/contributors'

const SPONSOR_TYPES = ['School', 'Business', 'Partner']

export default function WiderCircle() {
  return (
    <section
      id="wider-circle-heading"
      aria-labelledby="wider-circle-title"
      className="border-y border-line/15 bg-wash py-16 sm:py-24"
    >
      <div className="container-content">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2
              id="wider-circle-title"
              className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl"
            >
              Outreach &amp; volunteers
            </h2>
          </div>

          {contributors.length > 0 && (
            <div className="grid gap-10 sm:grid-cols-2">
              {contributors.map((person) => (
                <article key={person.name || person.role}>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-line/15 bg-raised">
                    {person.photo ? (
                      <img
                        src={person.photo}
                        alt={person.name || person.role}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_30%]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
                        Photo coming soon
                      </div>
                    )}
                  </div>
                  <p className="mt-4 font-mono text-xs font-medium tracking-wide text-teal-700 dark:text-brand-cyan">
                    {person.role}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                    {person.name || person.role}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-muted">
                    {person.contribution}
                  </p>
                  {person.link && (
                    <a
                      href={person.link}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-700 underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-teal-700 dark:text-brand-cyan dark:decoration-brand-cyan/40"
                    >
                      Learn more <ArrowUpRight size={14} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-16 border-t border-line/15 pt-10 sm:mt-20 sm:pt-14">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Districts &amp; sponsors
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Two districts have handed over retired devices so far.
          </p>

          <ul className="mt-8">
            {partners.map((partner) => (
              <li
                key={partner.name}
                className="grid gap-4 border-t border-line/15 py-6 sm:grid-cols-[10rem_1fr_auto] sm:items-start sm:gap-8"
              >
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
                      className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-line/25 font-display text-xs font-bold tracking-tight text-heading"
                    >
                      {partner.short || partner.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-display text-lg font-bold tracking-tight text-heading">
                    {partner.name}
                  </p>
                  {partner.note && (
                    <p className="mt-1 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                      {partner.note}
                    </p>
                  )}
                </div>
                {partner.status && (
                  <span className="status-tag status-done w-fit sm:justify-self-end">
                    {partner.status}
                  </span>
                )}
              </li>
            ))}
          </ul>

          {sponsors.length > 0 ? (
            <div>
              {sponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="grid gap-4 border-t border-line/15 py-6 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8"
                >
                  <div>
                    <p className="font-display text-lg font-bold tracking-tight text-heading">
                      {sponsor.name}
                    </p>
                    {sponsor.note && (
                      <p className="mt-1 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                        {sponsor.note}
                      </p>
                    )}
                  </div>
                  <span className="status-tag status-open w-fit sm:justify-self-end">
                    {sponsor.tier}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 border-t border-line/15 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-heading">
                  Be our first sponsor
                </p>
                <p className="mt-1 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                  Cover parts or shipping, or fund a batch of laptops.
                </p>
                <p className="mt-2 font-mono text-xs text-muted">{SPONSOR_TYPES.join(' · ')}</p>
              </div>
              <Link to="/volunteer" className="btn-secondary w-fit px-4 py-2.5">
                Get in touch <ArrowUpRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
