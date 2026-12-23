import { Link } from 'react-router-dom'
import { Check, ChevronDown } from 'lucide-react'
import Seo from '../components/Seo'
import StatGrid from '../components/StatGrid'
import PhotoPlaceholder from '../components/PhotoPlaceholder'
import { seo } from '../lib/seo'
import { photos } from '../data/photos'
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

const chip =
  'inline-flex items-center rounded-full border border-line bg-wash px-2.5 py-0.5 text-xs font-medium text-ink'

export default function Numbers() {
  const summary = [
    { value: num(inventoryTotals.items), label: 'items collected' },
    { value: num(inventoryTotals.laptops), label: 'laptops sourced' },
    { value: num(inventoryTotals.districts), label: 'school districts' },
    { value: pilotStatus.devicesDeployed, label: 'devices deployed', compact: true },
  ]

  return (
    <>
      <Seo {...seo.numbers} />

      {/* ---- Header ---- */}
      <section className="hero-wash">
        <div className="container-content pb-10 pt-12 sm:pb-14 sm:pt-16">
          <span className="accent-bar block h-1.5 w-16 rounded-full" aria-hidden="true" />
          <h1 className="mt-5 text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Numbers
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
            {num(inventoryTotals.items)} items from two school districts: {inventoryTotals.laptops}{' '}
            laptops and {inventoryTotals.chargers} chargers. Every item came to us retired from its
            school district.
          </p>
          <p className="mt-5 text-sm text-muted">Last updated {inventoryUpdated}</p>
        </div>
      </section>

      {/* ---- Summary ---- */}
      <section className="pb-14 sm:pb-20" aria-label="Inventory summary">
        <div className="container-content">
          <StatGrid items={summary} />
        </div>
      </section>

      {/* ---- Inventory cards ---- */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            What we collected
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            One card per model, with a real photo where we have one. Values are low-end estimates,
            not appraisals.
          </p>

          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {inventoryCards.map((card) => (
              <li
                key={card.id}
                className="flex h-full flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-3"
              >
                <figure className="photo-frame">
                  {card.photo ? (
                    <img
                      src={card.photo}
                      alt={card.photoAlt}
                      loading="lazy"
                      className="aspect-[4/3] object-cover"
                    />
                  ) : (
                    <PhotoPlaceholder
                      label="Chargers"
                      className="aspect-[4/3] w-full"
                      rounded="rounded-[8px]"
                    />
                  )}
                  <figcaption>{card.photoCaption}</figcaption>
                </figure>

                <div className="flex flex-1 flex-col px-1.5 pb-2 pt-5">
                  <p className="text-sm text-muted">
                    {card.district} · {card.count} units
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-tight tracking-tight">
                    {card.name}
                  </h3>

                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${card.name} specs`}>
                    {card.specs.map((spec) => (
                      <li key={spec} className={chip}>
                        {spec}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <span
                      className={`status-tag ${
                        card.status === 'Collected' ? 'status-done' : 'status-open'
                      }`}
                    >
                      {card.status}
                    </span>
                  </div>

                  <div className="mt-auto pt-7">
                    <p className="font-display text-2xl font-extrabold leading-none tracking-tight tabular-nums text-heading">
                      {usd(card.used.value)}{' '}
                      <span className="font-sans text-base font-semibold text-brand-slate dark:text-brand-cyan">
                        used value
                      </span>
                    </p>
                    <p className="mt-1.5 text-sm text-muted">{card.used.each}</p>
                    <p className="mt-1 text-sm text-muted">
                      Retail replacement: {usd(card.retail.value)} ({card.retail.each})
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink">
            All {num(inventoryTotals.items)} items, low-end estimate:{' '}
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
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            OS notes from the bench
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            What we install and check on the {bench.machine}.
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${bench.machine} specs`}>
            {bench.specs.map((spec) => (
              <li key={spec} className={chip}>
                {spec}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:p-6">
              <h3 className="text-xl font-bold leading-tight tracking-tight">
                Operating systems in testing
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {bench.operatingSystems.map((os) => (
                  <li
                    key={os}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-3.5 py-2.5"
                  >
                    <span className="text-sm font-semibold text-heading">{os}</span>
                    <span className="status-tag status-open text-[11px]">In testing</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:p-6">
              <h3 className="text-xl font-bold leading-tight tracking-tight">What we check</h3>
              <ul className="mt-4 grid gap-2.5">
                {bench.checks.map((check) => (
                  <li key={check} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink">
                    <Check
                      size={16}
                      strokeWidth={2.5}
                      className="mt-1 flex-none text-brand-teal dark:text-brand-cyan"
                      aria-hidden="true"
                    />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">
                {bench.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Where it came from ---- */}
      <section className="py-16 sm:py-20">
        <div className="container-content">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Where it came from
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Two districts, two batches, both collected.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="grid gap-4">
              {batches.map((batch) => (
              <article
                key={batch.district}
                className="flex h-full flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:p-6"
              >
                <div className="flex h-10 items-center">
                  <img
                    src={batch.logo}
                    alt={`${batch.district} logo`}
                    loading="lazy"
                    className="h-9 w-auto max-w-[8rem] object-contain object-left"
                  />
                </div>
                <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight">
                  {batch.district}
                </h3>
                <p className="mt-1 font-medium text-ink">{batch.model}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{batch.detail}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <span
                    className={`status-tag ${
                      batch.status === 'Collected' ? 'status-done' : 'status-open'
                    }`}
                  >
                    {batch.status}
                  </span>
                  <span className="font-mono text-xs text-muted">{batch.date}</span>
                </div>
              </article>
              ))}
            </div>

            <figure className="photo-frame">
              <img
                src={photos.alvinHandTruck.src}
                alt={photos.alvinHandTruck.alt}
                loading="lazy"
                className="aspect-[4/3]"
              />
              <figcaption>{photos.alvinHandTruck.caption}</figcaption>
            </figure>
          </div>

          <Link
            to="/newsletter/klein-isd-pickup"
            className="mt-8 inline-flex text-sm font-semibold text-brand-slate underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-brand-slate dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan"
          >
            Read the Klein ISD pickup story
          </Link>
        </div>
      </section>

      {/* ---- Methodology accordion ---- */}
      <section className="border-t border-line pb-16 sm:pb-24">
        <div className="container-content pt-10 sm:pt-12">
          <details className="group rounded-[16px] border-[1.5px] border-line bg-surface p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-heading sm:text-xl [&::-webkit-details-marker]:hidden">
              How we estimated these values
              <ChevronDown
                size={18}
                className="flex-none text-brand-teal transition-transform duration-200 group-open:rotate-180 dark:text-brand-cyan"
                aria-hidden="true"
              />
            </summary>

            <div className="mt-5 border-t border-line pt-5">
              <p className="max-w-2xl text-base leading-relaxed text-muted">{basisNote}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {valueTotals.map((row) => (
                  <div key={row.id} className="rounded-xl border border-line bg-canvas p-4 sm:p-5">
                    <p className="text-xs font-medium text-muted">{row.basis}</p>
                    <p className="mt-2 font-display text-3xl font-extrabold leading-none tracking-tight tabular-nums text-heading">
                      {usd(row.value)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{row.name}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 max-w-3xl">
                {valueNotes.map((note) => (
                  <div
                    key={note.title}
                    className="grid gap-1.5 border-t border-line py-4 sm:grid-cols-[0.8fr_1.2fr] sm:gap-6"
                  >
                    <h3 className="text-base font-bold leading-snug tracking-tight text-heading">
                      {note.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-muted">{note.body}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm text-muted">
                Total: {usd(inventoryTotals.usedValue)} used / {usd(inventoryTotals.retailValue)}{' '}
                retail replacement.
              </p>
            </div>
          </details>
        </div>
      </section>
    </>
  )
}
