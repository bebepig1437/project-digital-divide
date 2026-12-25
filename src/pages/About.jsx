import { useRef, useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import TeamGrid from '../components/TeamGrid'
import WiderCircle from '../components/WiderCircle'
import Testimonials from '../components/Testimonials'
import Photo from '../components/Photo'
import { photos } from '../data/photos'
import { aboutTestimonials } from '../data/testimonials'
import { inventoryTotals, pilotStatus } from '../data/inventory'

export default function About() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  return (
    <>
      <Seo {...seo.about} />

      <section className="container-content pb-12 pt-12 sm:pb-16 sm:pt-20">
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]">
          Three students, two districts.
        </h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div className="space-y-5">
            <p className="max-w-2xl text-lg leading-relaxed text-ink sm:text-xl">
              We&apos;re three high schoolers in Pearland, Texas. We got tired of seeing good laptops sit in
              closets, so we clean them up and get them ready for kids who need one.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ink">
              Alvin ISD and Klein ISD retired the hardware. We handle the pickup and the bench work,
              and we are getting the laptops ready for students.
            </p>
          </div>
          <figure className="overflow-hidden rounded-xl">
            <Photo src={photos.kleinWarehouse.src} alt={photos.kleinWarehouse.alt} ratio="3/2" loading="eager" />
          </figure>
        </div>
      </section>

      <TeamGrid />

      <section className="border-y border-line bg-wash py-16 sm:py-20" aria-label="First-meeting video">
        <div className="container-content grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
              First meeting, 2026.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
              Thirty-two seconds from our first meeting.
            </p>
            <Link to="/newsletter" className="link-more mt-5">
              Read the newsletter
            </Link>
          </div>

          <figure className="relative">
            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster="/media/first-meeting-poster.jpg"
              className="aspect-video w-full rounded-xl"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            >
              <source src="/media/first-meeting.mp4" type="video/mp4" />
            </video>
            {!playing && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-[#0E1A1F]/25">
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
          </figure>
        </div>
      </section>

      <WiderCircle />

      <Testimonials items={aboutTestimonials} title="What school staff say" className="py-16 sm:py-24" />

      <section className="border-t border-line py-12 sm:py-16">
        <div className="container-content flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]">
              See the numbers behind the work.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
              {inventoryTotals.laptops} laptops, {inventoryTotals.chargers} chargers, and{' '}
              {pilotStatus.devicesDeployed === 0
                ? 'none placed with students yet'
                : `${pilotStatus.devicesDeployed} placed with students so far`}
              . We list every figure and how we estimated values.
            </p>
          </div>
          <Link to="/numbers" className="btn-secondary w-fit">
            See the numbers
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
