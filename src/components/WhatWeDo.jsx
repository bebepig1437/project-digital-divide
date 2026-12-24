import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const routes = [
  {
    label: 'Build It, Keep It',
    status: 'Planned',
    detail:
      'Students open the case, install the drive, and set up their own operating system in a three-hour workshop.',
  },
  {
    label: 'Counselor referrals',
    status: 'Planned',
    detail: 'School counselors match finished laptops with students who need one.',
  },
  {
    label: 'Community lending',
    status: 'Planned',
    detail: 'Laptops rotate through a library or community center on two-week loans.',
  },
]

export default function WhatWeDo() {
  return (
    <section className="border-y border-line bg-wash py-16 sm:py-24">
      <div className="container-content">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              How a laptop gets to a student
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
              We pick up retired laptops from school districts, clean them, check the screens,
              keyboards, and ports, and install light software that runs well on older machines. Then
              we plan to place each one through one of three routes.
            </p>
          </div>

          <figure>
            <img
              src="/photos/joshua-working-laptop.jpg"
              alt="Joshua working on a Dell laptop at a table during a build session"
              width="800"
              height="533"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_40%]"
            />
            <figcaption className="mt-2 text-sm text-ink">
              Joshua testing a Dell Latitude during a build session.
            </figcaption>
          </figure>
        </div>

        <ul className="mt-10 border-t border-line">
          {routes.map((route) => (
            <li
              key={route.label}
              className="border-b border-line py-5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6"
            >
              <p className="font-display text-lg font-extrabold leading-snug tracking-tight text-heading">
                {route.label}
              </p>
              <div>
                <p className="text-sm font-semibold text-ink">{route.status}</p>
                <p className="mt-1 text-base leading-relaxed text-ink">{route.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-base leading-relaxed text-ink">
          None of the three routes has placed a laptop yet.
        </p>

        <div className="mt-10 border-t border-line pt-6">
          <p className="max-w-2xl text-base leading-relaxed text-ink sm:text-[17px]">
            Separate from the laptop program, we wrote an eight-week Arduino workshop for pairs. It
            meets for 60 minutes each week and ends with a 90-minute Demo Day.
          </p>
          <Link to="/curriculum" className="link-more mt-3">
            See the Arduino curriculum
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
