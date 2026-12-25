import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Photo from './Photo'
import { contributors, partners, sponsors } from '../data/contributors'

export default function WiderCircle() {
  return (
    <section
      aria-label="Partners and wider circle"
      className="border-b border-line bg-wash py-16 sm:py-24"
    >
      <div className="container-content">
        <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
          Partners
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
          Two school districts have donated retired devices so far.
        </p>

        <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-8">
          {partners.map((partner) => (
            <article key={partner.name}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-10 items-center">
                  {partner.logo ? (
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={partner.logoWidth}
                      height={partner.logoHeight}
                      loading="lazy"
                      className="logo-mark"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="font-sans text-base font-bold tracking-tight text-heading"
                    >
                      {partner.short || partner.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                {partner.status && (
                  <span className="text-sm font-medium text-ink">{partner.status}</span>
                )}
              </div>
              <h3 className="mt-4 text-xl font-semibold leading-tight tracking-tight">
                {partner.name}
              </h3>
              {partner.note && (
                <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-ink">{partner.note}</p>
              )}
            </article>
          ))}
        </div>

        {sponsors.length > 0 ? (
          <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8">
            {sponsors.map((sponsor) => (
              <article key={sponsor.name}>
                <span className="text-sm font-medium text-ink">{sponsor.tier}</span>
                <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight">
                  {sponsor.name}
                </h3>
                {sponsor.note && (
                  <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-ink">
                    {sponsor.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div>
              <h3 className="text-xl font-semibold leading-tight tracking-tight">
                Be our first sponsor
              </h3>
              <p className="mt-1 max-w-[58ch] text-base leading-relaxed text-ink">
                Cover parts or shipping, or fund a batch of laptops.
              </p>
            </div>
            <Link to="/get-involved#contact" className="btn-secondary w-fit px-4 py-2.5">
              Get in touch <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="mt-16 border-t border-line pt-10 sm:mt-20 sm:pt-14">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
                Wider circle
              </h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-ink">
                People who help beyond our three leads.
              </p>
            </div>

            {contributors.length > 0 && (
              <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
                {contributors.map((person) => (
                  <article key={person.name || person.role}>
                    {person.photo ? (
                      <Photo src={person.photo} alt={person.name || person.role} ratio="4/5" />
                    ) : (
                      <div className="flex aspect-[4/5] w-full items-center justify-center rounded-xl bg-surface text-base text-ink">
                        Photo coming soon
                      </div>
                    )}
                    <p className="mt-4 text-sm font-medium text-ink">{person.role}</p>
                    <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">
                      {person.name || person.role}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-ink">
                      {person.contribution}
                    </p>
                    {person.link && (
                      <a href={person.link} className="link-more mt-3">
                        Learn more <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 max-w-3xl border-t border-line pt-6">
            <h3 className="text-xl font-semibold leading-tight tracking-tight">Fiscal sponsor</h3>
            <p className="mt-2 text-base leading-relaxed text-ink">
              Project Digital Divide is a nonprofit project fiscally sponsored by{' '}
              <a
                href="https://hackclub.com/hcb"
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                HCB
              </a>
              . Money gifts go through HCB and pay for parts and supplies.{' '}
              <Link to="/get-involved#give" className="link-accent">
                Chip in for parts
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
