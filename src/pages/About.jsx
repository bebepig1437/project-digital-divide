import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { aboutGallery } from '../data/photos'
import TeamHorizonExpander from '../components/TeamHorizonExpander'
import WiderCircle from '../components/WiderCircle'
import Testimonials from '../components/Testimonials'
import { aboutTestimonials } from '../data/testimonials'

export default function About() {
  return (
    <>
      <Seo {...seo.about} />

      <section className="container-content pb-14 pt-12 sm:pb-20 sm:pt-20">
        <p className="kicker">About</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-heading sm:text-6xl">
          Three students, one bench, two districts.
        </h1>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <p className="max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            We're three high schoolers in Pearland, Texas. We got tired of seeing good laptops sit in
            closets, so we clean them up and get them to kids who need one.
          </p>
          <p className="max-w-md text-base leading-relaxed text-muted lg:justify-self-end">
            Alvin ISD and Klein ISD retired the hardware. We handle the pickup, the bench work, and the
            handoff to students.
          </p>
        </div>
      </section>

      <section className="container-content pb-16 sm:pb-24" aria-label="Photos from pickups and build sessions">
        <div className="grid gap-5 sm:grid-cols-3">
          {aboutGallery.map((p) => (
            <figure key={p.src}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/2] w-full rounded-[4px] border border-line/15 object-cover"
              />
              <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container-content pb-16 sm:pb-24" aria-label="First-meeting video">
        <figure>
          <video
            controls
            playsInline
            preload="metadata"
            poster="/media/first-meeting-poster.jpg"
            className="aspect-video w-full rounded-[4px] border border-line/15"
          >
            <source src="/media/first-meeting.mp4" type="video/mp4" />
          </video>
          <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
            First meeting, 2026.
          </figcaption>
        </figure>
      </section>

      <TeamHorizonExpander />

      <WiderCircle />

      <Testimonials items={aboutTestimonials} title="What school staff say" />
    </>
  )
}
