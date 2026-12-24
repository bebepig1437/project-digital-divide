import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { contributors, partners, sponsors } from '../data/contributors'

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
            <h2
              id="wider-circle-title"
              className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]"
            >
              Outreach &amp; volunteers
            </h2>
          </div>

          {contributors.length > 0 && (
            <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
              {contributors.map((person) => (
                <article key={person.name || person.role}>
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt={person.name || person.role}
                      loading="lazy"
                      className="aspect-[4/5] w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-xl bg-surface text-base text-ink">
                      Photo coming soon
                    </div>
                  )}
                  <p className="mt-4 text-sm font-medium text-ink">{person.role}</p>
                  <h3 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight">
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

        <div className="mt-16 border-t border-line pt-10 sm:mt-20 sm:pt-14">
          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
            Districts &amp; sponsors
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
            Two districts have donated retired devices.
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
                        className="font-display text-base font-bold tracking-tight text-heading"
                      >
                        {partner.short || partner.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  {partner.status && (
                    <span className="text-sm font-medium text-ink">{partner.status}</span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-extrabold leading-tight tracking-tight">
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
                  <h3 className="mt-1 text-xl font-extrabold leading-tight tracking-tight">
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
                <h3 className="text-xl font-extrabold leading-tight tracking-tight">
                  Be our first sponsor
                </h3>
                <p className="mt-1 max-w-[58ch] text-base leading-relaxed text-ink">
                  Cover parts or shipping, or fund a batch of laptops.
                </p>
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
