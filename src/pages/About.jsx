import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { aboutGallery } from '../data/photos'
import PhotoGallery from '../components/PhotoGallery'
import TeamGrid from '../components/TeamGrid'
import WiderCircle from '../components/WiderCircle'
import Testimonials from '../components/Testimonials'
import { aboutTestimonials } from '../data/testimonials'

export default function About() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  return (
    <>
      <Seo {...seo.about} />

      <section className="container-content pb-12 pt-12 sm:pb-16 sm:pt-20">
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-heading sm:text-6xl sm:leading-[1.08]">
          Three students, one bench, two districts.
        </h1>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <p className="max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
            We&apos;re three high schoolers in Pearland, Texas. We got tired of seeing good laptops sit in
            closets, so we clean them up and get them to kids who need one.
          </p>
          <p className="max-w-md text-base leading-relaxed text-muted lg:justify-self-end">
            Alvin ISD and Klein ISD retired the hardware. We handle the pickup, the bench work, and the
            handoff to students.
          </p>
        </div>
      </section>

      <section
        className="container-content px-6 pb-16 sm:px-10 sm:pb-24"
        aria-label="Photos from pickups and build sessions"
      >
        <PhotoGallery photos={aboutGallery} />
      </section>

      <section className="border-y border-line bg-wash py-16 sm:py-20" aria-label="First-meeting video">
        <div className="container-content grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              First meeting, 2026.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              Thirty-two seconds from our first meeting, recorded in 2026. The rest of the story is in
              the notes from the bench.
            </p>
            <Link
              to="/newsletter"
              className="link-accent mt-5 inline-flex text-sm font-semibold"
            >
              Read the newsletter
            </Link>
          </div>

          <figure className="photo-frame">
            <div className="relative">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster="/media/first-meeting-poster.jpg"
                className="aspect-video"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
              >
                <source src="/media/first-meeting.mp4" type="video/mp4" />
              </video>
              {!playing && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[6px] bg-[#0E1A1F]/25">
                  <button
                    type="button"
                    onClick={() => videoRef.current?.play()}
                    aria-label="Play the first meeting video"
                    className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-slate text-white shadow-lg transition duration-150 hover:bg-brand-slate-hover active:scale-95 motion-reduce:transform-none dark:bg-brand-teal dark:text-[#0E1A1F] dark:hover:bg-brand-cyan"
                  >
                    <Play size={26} className="ml-1" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
            <figcaption>First meeting, 2026.</figcaption>
          </figure>
        </div>
      </section>

      <TeamGrid />

      <WiderCircle />

      <Testimonials items={aboutTestimonials} title="What school staff say" />
    </>
  )
}
