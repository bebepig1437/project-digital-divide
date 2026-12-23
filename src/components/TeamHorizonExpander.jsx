import { useState } from 'react'
import { team } from '../data/team'
import PhotoPlaceholder from './PhotoPlaceholder'

// The About roster shows active leads only; inactive members stay out.
// Leads render as alternating photo/text rows with a per-member baby-photo toggle.
export default function TeamHorizonExpander() {
  const roster = team.filter((m) => m.active !== false)
  const [altShown, setAltShown] = useState({})

  return (
    <section className="border-t border-line/15 py-16 sm:py-24" aria-labelledby="team-heading">
      <div className="container-content">
        <h2 id="team-heading" className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
          Three leads, one bench.
        </h2>

        <div className="mt-10 sm:mt-14">
          {roster.map((member, i) => {
            const isAlt = Boolean(altShown[member.name] && member.altPhoto)
            const photoOnRight = i % 2 === 1

            return (
              <article
                key={member.name}
                className="grid gap-6 border-t border-line/15 py-10 first:border-t-0 first:pt-0 sm:gap-8 sm:py-14 lg:grid-cols-12 lg:items-start lg:gap-14"
              >
                <div
                  className={[
                    'lg:row-start-1',
                    photoOnRight ? 'lg:col-start-8 lg:col-end-13' : 'lg:col-start-1 lg:col-end-6',
                  ].join(' ')}
                >
                  {member.photo ? (
                    <img
                      src={isAlt ? member.altPhoto : member.photo}
                      alt={isAlt ? `${member.name} as a young child` : member.name}
                      loading="lazy"
                      className="aspect-[4/5] w-full rounded-[4px] border border-line/15 object-cover"
                    />
                  ) : (
                    <PhotoPlaceholder
                      label={`${member.name.split(' ')[0]} photo`}
                      className="aspect-[4/5] w-full"
                    />
                  )}
                </div>

                <div
                  className={[
                    'lg:row-start-1',
                    photoOnRight ? 'lg:col-start-1 lg:col-end-7' : 'lg:col-start-7 lg:col-end-13',
                  ].join(' ')}
                >
                  <p className="font-mono text-xs font-medium tracking-wide text-teal-700 dark:text-brand-cyan">
                    {member.role || member.focus}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    {member.name}
                  </h3>
                  <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted sm:text-lg">
                    {member.bio}
                  </p>
                  {member.altPhoto && (
                    <button
                      type="button"
                      aria-pressed={isAlt}
                      onClick={() => setAltShown((s) => ({ ...s, [member.name]: !s[member.name] }))}
                      className="btn-secondary mt-6 px-3.5 py-2 text-xs"
                    >
                      {isAlt
                        ? 'Show current photo'
                        : `Show ${member.altPhotoLabel?.toLowerCase() || 'alternate photo'}`}
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
