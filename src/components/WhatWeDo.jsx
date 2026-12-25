import { inventoryTotals } from '../data/inventory'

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
    <section className="bg-wash py-12 sm:py-16">
      <div className="container-content">
        <p className="text-base font-semibold leading-relaxed text-heading sm:text-lg">
          {inventoryTotals.laptops} laptops from Alvin and Klein ISD so far.
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              How a laptop gets to a student
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
              We pick up retired laptops from school districts, clean them, check the screens,
              keyboards, and ports, and install light software that runs well on older machines.
              Next: getting these to students. We're planning three ways.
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
              <p className="text-base leading-relaxed text-ink">{route.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
