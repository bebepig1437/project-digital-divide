import { Link } from 'react-router-dom'

const routes = [
  {
    label: 'Build It, Keep It',
    detail:
      'Students open the case, install the drive, and set up their own operating system in a three-hour workshop.',
    link: { to: '/curriculum', label: 'See the workshop curriculum' },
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
    <section className="border-y border-line bg-wash py-16 sm:py-24">
      <div className="container-content">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
              How a laptop gets to a student
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              We pick up retired laptops from school districts, clean them, check the screens,
              keyboards, and ports, and install light software that runs well on older machines. Then
              each one is placed through one of three routes.
            </p>
          </div>

          <figure className="photo-frame">
            <img
              src="/photos/joshua-working-laptop.jpg"
              alt="Joshua working on a Dell laptop at a table during a build session"
              width="800"
              height="533"
              loading="lazy"
              className="aspect-[4/3] object-[50%_40%]"
            />
            <figcaption>Joshua working through one of the Dell Latitudes.</figcaption>
          </figure>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
          {routes.map((route) => (
            <li
              key={route.label}
              className="flex h-full flex-col rounded-xl border border-line bg-surface p-5 sm:p-6"
            >
              <p className="font-display text-lg font-extrabold leading-snug tracking-tight text-heading">
                {route.label}
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{route.detail}</p>
              {route.link ? (
                <Link
                  to={route.link.to}
                  className="link-accent mt-auto inline-flex w-fit pt-3 text-sm font-semibold"
                >
                  {route.link.label}
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
