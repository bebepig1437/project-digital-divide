import Photo from './Photo'
import { team } from '../data/team'

// The About roster shows active leads only; inactive members stay out.
// Each lead appears once, with a portrait photo, role, and full bio inline.
export default function TeamGrid() {
  const roster = team.filter((m) => m.active !== false)

  return (
    <section className="py-16 sm:py-24" aria-labelledby="team-heading">
      <div className="container-content">
        <h2
          id="team-heading"
          className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]"
        >
          The three of us.
        </h2>

        <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {roster.map((m) => (
            <article key={m.name}>
              {m.photo ? (
                <Photo src={m.photo} alt={m.name} ratio="4/5" />
              ) : null}
              <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight">{m.name}</h3>
              <p className="mt-1 text-sm font-medium text-ink">{m.focus}</p>
              <p className="mt-3 text-base leading-relaxed text-ink">{m.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
