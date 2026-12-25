import Photo from './Photo'
import { photos } from '../data/photos'

const routes = [
  {
    label: 'Build It, Keep It',
    detail:
      'Students open the case, install the drive, and set up their own operating system in a three-hour workshop.',
  },
  {
    label: 'Counselor referrals',
    detail: 'School counselors match finished laptops with students who need one.',
  },
  {
    label: 'Community lending',
    detail: 'Laptops rotate through a library or community center on two-week loans.',
  },
]

export default function WhatWeDo() {
  return (
    <section className="border-t border-line bg-wash py-16 sm:py-20">
      <div className="container-content">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-14">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
            How a laptop gets to a student
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
            We pick up retired laptops from school districts, clean them, check the screens,
            keyboards, and ports, and install light software that runs well on older machines.
            Next, we will get them to students. None of the routes below has started yet.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Photo src={photos.kleinCar.src} alt={photos.kleinCar.alt} ratio="3/2" />
          <Photo src={photos.joshuaWorking.src} alt={photos.joshuaWorking.alt} ratio="3/2" />
          <Photo src={photos.laptopStacks.src} alt={photos.laptopStacks.alt} ratio="3/2" />
        </div>

        <h3 className="mt-12 text-xl font-semibold leading-snug tracking-tight text-heading sm:text-2xl">
          Three planned routes
        </h3>
        <ul className="mt-4 border-t border-line">
          {routes.map((route) => (
            <li
              key={route.label}
              className="border-b border-line py-5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6"
            >
              <p className="font-display text-lg font-semibold leading-snug tracking-tight text-heading">
                {route.label}
              </p>
              <p className="text-base leading-relaxed text-ink">{route.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
