import { useState } from 'react'
import { team } from '../data/team'
import PhotoPlaceholder from './PhotoPlaceholder'

export default function TeamHorizonExpander() {
  // The About roster shows active leads only; inactive members stay out.
  const roster = team.filter((m) => m.active !== false)
  const [active, setActive] = useState(1) // Default to Joseph Hu (index 1)
  // Per-member photo choice: toggling one lead never changes another's photo.
  const [altShown, setAltShown] = useState({})

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl">
        {/* Panoramic Horizontal Expander */}
        <div className="flex w-full flex-col gap-4 sm:gap-5 overflow-hidden rounded-3xl border border-line/15 bg-surface p-3 shadow-sm md:h-[620px] md:flex-row md:gap-3.5 md:p-3.5">
          {roster.map((member, i) => {
            const isExpanded = active === i

            return (
              <div
                key={member.name}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                  isExpanded
                    ? 'md:flex-[6] bg-brand-slate/30 ring-1 ring-brand-cyan/40'
                    : 'h-[64px] md:h-auto md:flex-[1] bg-brand-slate/10 hover:bg-brand-slate/20'
                }`}
              >
                {/* Background Image / Placeholder */}
                <div className="absolute inset-0">
                  {member.photo ? (
                    <img
                      src={altShown[member.name] && member.altPhoto ? member.altPhoto : member.photo}
                      alt={member.name}
                      className={`h-full w-full object-cover transition-all duration-700 ${
                        isExpanded ? 'scale-100 filter-none' : 'scale-105 opacity-60 grayscale hover:opacity-80'
                      }`}
                    />
                  ) : (
                    <PhotoPlaceholder
                      label={`${member.name.split(' ')[0]} photo`}
                      className={`h-full w-full rounded-2xl transition-all duration-500 ${
                        isExpanded ? 'opacity-100' : 'opacity-40'
                      }`}
                    />
                  )}
                  {/* Subtle dark gradient overlay for text legibility when expanded */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-brand-slate/95 via-brand-slate/60 to-transparent transition-opacity duration-500 ${
                      isExpanded ? 'opacity-95' : 'opacity-50'
                    }`}
                  />
                </div>

                {/* Collapsed State: Vertical Name Label */}
                <div
                  className={`absolute inset-0 flex items-end p-4 transition-opacity duration-300 ${
                    isExpanded ? 'pointer-events-none opacity-0' : 'opacity-100'
                  }`}
                >
                  <p className="font-display text-sm font-bold tracking-wide text-white md:[writing-mode:vertical-rl] md:rotate-180">
                    {member.name}
                  </p>
                </div>

                {/* Expanded State: Full Bio & Details */}
                <div
                  className={`relative z-10 flex min-h-full flex-col justify-end p-6 text-white transition-all duration-500 sm:p-8 md:p-10 ${
                    isExpanded
                      ? 'translate-y-0 opacity-100 delay-100'
                      : 'pointer-events-none translate-y-6 opacity-0'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                      {member.role || member.focus}
                    </p>
                  </div>
                  <h3 className="mt-2 sm:mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                    {member.name}
                  </h3>
                  <p className="mt-4 sm:mt-5 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base sm:leading-relaxed">
                    {member.bio}
                  </p>
                  {member.altPhoto && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setAltShown((s) => ({ ...s, [member.name]: !s[member.name] }))
                      }}
                      className="mt-4 self-start rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      {altShown[member.name] ? 'Show current photo' : `Show ${member.altPhotoLabel?.toLowerCase() || 'alternate photo'}`}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
