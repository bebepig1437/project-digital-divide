const routes = [
  {
    label: 'Build It, Keep It',
    detail:
      'Students open the case, install the drive, and set up their own operating system in a three-hour workshop.',
  },
  {
    label: 'Counselor referrals',
    detail: 'Partner school staff route finished laptops to the students who need them most.',
  },
  {
    label: 'Community lending',
    detail: 'Laptops rotate through a library or community center on two-week loans.',
  },
]

export default function WhatWeDo() {
  return (
    <section className="border-y border-line bg-wash py-16 sm:py-24">
      <div className="container-content grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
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

        <div>
          <span className="accent-bar block h-1.5 w-12 rounded-full" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            From pickup to a student&apos;s desk
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            We pick up retired laptops from school districts, clean them, check the screens,
            keyboards, and ports, and install light software that runs well on older machines. Then
            each one is placed through one of three routes.
          </p>

          <h3 className="mt-8 text-lg font-bold tracking-tight text-heading">
            Three ways to place a laptop
          </h3>
          <ul className="mt-4 grid gap-3">
            {routes.map((route) => (
              <li
                key={route.label}
                className="rounded-[14px] border-[1.5px] border-line bg-surface p-4 sm:p-5"
              >
                <p className="font-display text-lg font-bold leading-snug tracking-tight text-heading">
                  {route.label}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{route.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
