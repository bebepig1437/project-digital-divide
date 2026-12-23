const models = [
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

export default function HardwareAcceptanceMatrix() {
  return (
    <section className="border-t border-line/15 py-20 sm:py-28">
      <div className="container-content">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <figure>
            <img
              src="/bench-joshua.jpg"
              alt="Joshua de Leon testing laptops at the bench"
              width="1600"
              height="1066"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[4px] border border-line/15 object-cover object-[50%_40%]"
            />
            <figcaption className="mt-2 max-w-xl font-mono text-xs leading-relaxed text-muted">
              Joshua at the bench, testing Lubuntu, Linux Mint, Raspberry Pi, ChromeOS, and mini
              Windows 11.
            </figcaption>
          </figure>

          <div>
            <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
              From pickup to a student's desk
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              We pick up retired laptops from school districts, clean them, check the screens,
              keyboards, and ports, and install light software that runs well on older machines. Then
              each one is placed through one of three routes.
            </p>

            <h3 className="mt-8 font-mono text-xs font-medium text-muted">
              Three ways to place a laptop
            </h3>
            <ul className="mt-3 border-t border-line/15">
              {models.map((m) => (
                <li key={m.label} className="border-b border-line/15 py-4">
                  <p className="font-display text-lg font-bold leading-snug tracking-tight text-heading">
                    {m.label}
                  </p>
                  <p className="mt-1 max-w-lg text-base leading-relaxed text-muted">{m.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
