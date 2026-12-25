import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import Seo from '../components/Seo'
import StatGrid from '../components/StatGrid'
import Photo from '../components/Photo'
import { seo } from '../lib/seo'
import {
  inventoryUpdated,
  inventoryTotals,
  inventoryCards,
  valueTotals,
  basisNote,
  valueNotes,
  bench,
  batches,
  pilotStatus,
} from '../data/inventory'

const num = (n) => n.toLocaleString('en-US')
const usd = (n) => `$${num(n)}`

export default function Numbers() {
  const summary = [
    { value: num(inventoryTotals.laptops), label: 'laptops sourced' },
    { value: num(inventoryTotals.chargers), label: 'chargers collected' },
    { value: num(inventoryTotals.districts), label: 'school districts' },
    { value: num(pilotStatus.devicesDeployed), label: 'laptops placed with students yet' },
  ]

  return (
    <>
      <Seo {...seo.numbers} />

      {/* ---- Header ---- */}
      <section>
        <div className="container-content pb-10 pt-12 sm:pb-14 sm:pt-16">
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]">
            Numbers
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
            {num(inventoryTotals.laptops)} laptops from Alvin ISD and Klein ISD, plus{' '}
            {num(inventoryTotals.chargers)} chargers. Every item came to us retired from its school
            district.
          </p>
          <p className="mt-5 text-sm text-ink">Last updated {inventoryUpdated}</p>
        </div>
      </section>

      {/* ---- Summary ---- */}
      <section className="pb-14 sm:pb-20" aria-label="Inventory summary">
        <div className="container-content">
          <StatGrid items={summary} />
        </div>
      </section>

      {/* ---- What we collected ---- */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-content">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
            What we collected
          </h2>

          <ul className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {inventoryCards.map((card) => (
              <li key={card.id} className="flex h-full flex-col">
                {card.photo ? (
                  <figure>
                    <Photo src={card.photo} alt={card.photoAlt} ratio="4/3" />
                  </figure>
                ) : null}

                <p className="mt-5 text-sm text-muted">
                  {card.district} · {card.count} units
                </p>
                <h3 className="mt-1 text-xl font-semibold leading-tight tracking-tight">
                  {card.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">{card.specs.join(' · ')}</p>
                <p className="mt-3 text-sm font-medium text-ink">{card.status}</p>

                <p className="mt-3 text-sm font-semibold leading-relaxed text-heading tabular-nums">
                  {usd(card.used.value)} used · {usd(card.retail.value)} retail
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-3xl text-base leading-relaxed text-ink">
            All {num(inventoryTotals.laptops)} laptops and {num(inventoryTotals.chargers)} chargers,
            low-end estimate:{' '}
            <strong className="font-semibold text-heading">
              {usd(inventoryTotals.usedValue)} used value
            </strong>
            . Retail replacement: {usd(inventoryTotals.retailValue)}.
          </p>
        </div>
      </section>

      {/* ---- Bench progress / OS notes ---- */}
      <section className="border-y border-line bg-wash py-16 sm:py-20">
        <div className="container-content">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
            OS notes from the bench
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink sm:text-[17px]">
            What we install and check on the {bench.machine}.
          </p>
          <p className="mt-4 text-sm font-medium leading-relaxed text-ink">
            {bench.specs.join(' · ')}
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="text-xl font-semibold leading-tight tracking-tight">
                Operating systems in testing
              </h3>
              <ul className="mt-4 border-t border-line">
                {bench.operatingSystems.map((os) => (
                  <li key={os} className="border-b border-line py-3 text-base font-medium text-ink">
                    {os}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold leading-tight tracking-tight">What we check</h3>
              <ul className="mt-4 grid gap-3">
                {bench.checks.map((check) => (
                  <li
                    key={check}
                    className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
                  >
                    <Check
                      size={16}
                      strokeWidth={2.5}
                      className="mt-1 flex-none text-brand-teal"
                      aria-hidden="true"
                    />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-base leading-relaxed text-ink">
                {bench.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Where it came from ---- */}
      <section className="py-16 sm:py-20">
        <div className="container-content">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
            Where it came from
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
            Two districts, two batches, both collected.
          </p>

          <ul className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8">
            {batches.map((batch) => (
              <li key={batch.district}>
                <figure className="overflow-hidden rounded-xl">
                  <Photo src={batch.photo} alt={batch.photoAlt} ratio="3/2" />
                </figure>
                <div className="mt-5 flex h-10 items-center">
                  <img
                    src={batch.logo}
                    alt={`${batch.district} logo`}
                    width={batch.logoWidth}
                    height={batch.logoHeight}
                    loading="lazy"
                    className="logo-mark"
                  />
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-tight tracking-tight">
                  {batch.district}
                </h3>
                <p className="mt-1 text-base font-medium text-ink">{batch.model}</p>
                <p className="mt-1 text-base leading-relaxed text-ink">{batch.detail}</p>
                <p className="mt-3 text-sm font-medium text-ink">
                  {batch.status} in {batch.date}
                </p>
              </li>
            ))}
          </ul>

          <Link to="/newsletter/klein-isd-pickup" className="link-more mt-8">
            Read the Klein ISD pickup story
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ---- Methodology accordion ---- */}
      <section className="border-t border-line py-12 sm:py-16">
        <div className="container-content">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold tracking-tight text-heading sm:text-2xl [&::-webkit-details-marker]:hidden">
              How we estimated these values
              <ChevronDown
                size={20}
                className="flex-none text-muted transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="mt-5 border-t border-line pt-6">
              <p className="max-w-2xl text-base leading-relaxed text-ink">{basisNote}</p>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {valueTotals.map((row) => (
                  <div key={row.id}>
                    <p className="text-sm font-medium text-ink">{row.basis}</p>
                    <p className="mt-2 font-sans text-3xl font-extrabold leading-[1.08] tracking-tight tabular-nums text-heading">
                      {usd(row.value)}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-ink">{row.name}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 max-w-3xl">
                {valueNotes.map((note) => (
                  <div
                    key={note.title}
                    className="grid gap-1.5 border-t border-line py-5 sm:grid-cols-[0.8fr_1.2fr] sm:gap-6"
                  >
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-heading">
                      {note.title}
                    </h3>
                    <p className="text-base leading-relaxed text-ink">{note.body}</p>
                  </div>
                ))}
              </div>

              <p className="mt-2 text-sm text-ink">
                Total: {usd(inventoryTotals.usedValue)} used / {usd(inventoryTotals.retailValue)}{' '}
                retail replacement.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ---- Links ---- */}
      <section className="border-t border-line py-12 sm:py-16">
        <div className="container-content">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]">
            Where to go next
          </h2>
          <ul className="mt-8 grid gap-8 border-t border-line pt-8 sm:grid-cols-3 sm:gap-10">
            <li>
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-heading">
                Read the pickup stories
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink">
                Photos and notes from both districts.
              </p>
              <Link to="/newsletter" className="link-more mt-3">
                Newsletter
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-heading">
                Meet the team
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink">
                The three students behind the bench.
              </p>
              <Link to="/about" className="link-more mt-3">
                About
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-heading">
                Help the next step
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink">
                Give parts, volunteer, or ask for a laptop.
              </p>
              <Link to="/get-involved" className="link-more mt-3">
                Get involved
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
