import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'
import { hardwareGallery } from '../data/photos'
import {
  inventoryUpdated,
  inventoryTotals,
  valueTotals,
  inventoryItems,
  basisNote,
  valueNotes,
  chargerCodeNote,
  batches,
} from '../data/inventory'

const num = (n) => n.toLocaleString('en-US')
const usd = (n) => `$${num(n)}`

export default function Hardware() {
  return (
    <>
      <Seo {...seo.hardware} />

      {/* ---- Header ---- */}
      <section className="border-b border-line/15">
        <div className="container-content py-16 sm:py-24">
          <p className="kicker">Hardware</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            What we&apos;ve collected.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {num(inventoryTotals.items)} items from two school districts: {inventoryTotals.laptops} laptops and{' '}
            {inventoryTotals.chargers} chargers. Every item came to us retired from its school district.
          </p>
          <p className="mt-6 font-mono text-xs text-muted sm:text-[13px]">Last updated {inventoryUpdated}</p>
        </div>
      </section>

      {/* ---- Value summary ---- */}
      <section className="border-t border-line/15 bg-wash">
        <div className="container-content py-16 sm:py-20">
          <div className="grid divide-y divide-line/15 md:grid-cols-2 md:divide-x md:divide-y-0">
            {valueTotals.map((r, i) => (
              <div
                key={r.id}
                className={[
                  'py-7 first:pt-0 last:pb-0 md:py-0',
                  i === 0 ? 'md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14',
                ].join(' ')}
              >
                <p className="font-mono text-xs text-muted sm:text-[13px]">{r.basis}</p>
                <p className="mt-3 font-display text-4xl font-extrabold leading-none tracking-tight tabular-nums text-heading sm:text-5xl lg:text-[3.5rem]">
                  {usd(r.value)}
                </p>
                <p className="mt-3 text-base font-medium text-ink">{r.name}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl border-t border-line/15 pt-5 text-sm leading-relaxed text-muted">
            {basisNote}
          </p>
        </div>
      </section>

      {/* ---- Breakdown table ---- */}
      <section className="border-t border-line/15">
        <div className="container-content py-16 sm:py-24">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">Breakdown by item</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            {inventoryItems[0]?.count ?? 100} units of each item. Each figure is the low-end total for all 100 units.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Estimated value of the 400 collected items by category, comparing very used resale value with brand
                new retail replacement value.
              </caption>
              <thead>
                <tr className="border-b border-line/25">
                  <th scope="col" className="pb-3 pr-6 font-mono text-xs font-medium text-muted">
                    Item, 100 units each
                  </th>
                  <th scope="col" className="pb-3 pr-6 font-mono text-xs font-medium text-muted">
                    Very used (eBay / surplus)
                  </th>
                  <th scope="col" className="pb-3 font-mono text-xs font-medium text-muted">
                    Brand new (retail ref.)
                  </th>
                </tr>
              </thead>
              <tbody>
                {inventoryItems.map((item) => (
                  <tr key={item.name} className="border-b border-line/15 align-top">
                    <th scope="row" className="py-5 pr-6 text-left">
                      <span className="block font-display text-base font-bold leading-snug tracking-tight text-heading sm:text-lg">
                        {item.name}
                      </span>
                    </th>
                    <td className="py-5 pr-6">
                      <span className="block font-mono text-sm font-medium tabular-nums text-ink">
                        {usd(item.used.value)}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-muted">{item.used.each}</span>
                    </td>
                    <td className="py-5">
                      <span className="block font-mono text-sm font-medium tabular-nums text-ink">
                        {usd(item.retail.value)}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-muted">{item.retail.each}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-line/30">
                  <th scope="row" className="py-5 pr-6 text-left font-display text-base font-bold tracking-tight text-heading">
                    Total, {num(inventoryTotals.items)} items
                  </th>
                  <td className="py-5 pr-6 font-mono text-base font-semibold tabular-nums text-heading">
                    {usd(inventoryTotals.usedValue)}
                  </td>
                  <td className="py-5 font-mono text-base font-semibold tabular-nums text-heading">
                    {usd(inventoryTotals.retailValue)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* ---- Why the used range is tight ---- */}
      <section className="border-t border-line/15">
        <div className="container-content py-16 sm:py-24">
          <h2 className="max-w-2xl text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            Why the used range is tight
          </h2>

          <div className="mt-10 max-w-3xl">
            {valueNotes.map((note) => (
              <div
                key={note.title}
                className="grid gap-2 border-t border-line/15 py-6 sm:grid-cols-[0.8fr_1.2fr] sm:gap-8"
              >
                <h3 className="text-lg font-bold leading-snug tracking-tight text-heading">{note.title}</h3>
                <p className="text-base leading-relaxed text-muted">{note.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 max-w-3xl border-l-2 border-brand-teal pl-5 dark:border-brand-cyan">
            <p className="font-mono text-xs text-muted">Charger code note</p>
            <p className="mt-1 font-mono text-sm font-medium text-heading">{chargerCodeNote.code}</p>
            <p className="mt-2 text-base leading-relaxed text-ink">{chargerCodeNote.body}</p>
          </div>
        </div>
      </section>

      {/* ---- Where it came from ---- */}
      <section className="border-t border-line/15">
        <div className="container-content py-16 sm:py-24">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">Where it came from</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Two districts, two batches, both collected.
          </p>

          <div className="mt-10 border-y border-line/15">
            {batches.map((batch) => (
              <div
                key={batch.district}
                className="grid gap-4 border-b border-line/15 py-6 last:border-b-0 sm:grid-cols-[9rem_1fr_auto] sm:items-start sm:gap-8"
              >
                <div className="flex items-center sm:pt-1">
                  <img
                    src={batch.logo}
                    alt={batch.district}
                    loading="lazy"
                    className="h-8 w-auto max-w-[8rem] object-contain object-left"
                  />
                </div>
                <div>
                  <p className="font-display text-xl font-bold leading-tight tracking-tight text-heading">
                    {batch.district}
                  </p>
                  <p className="mt-1 font-medium text-ink">{batch.model}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{batch.detail}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-2 sm:pt-1">
                  <span
                    className={[
                      'status-tag',
                      batch.status === 'Collected' ? 'status-done' : 'status-open',
                    ].join(' ')}
                  >
                    {batch.status}
                  </span>
                  <span className="font-mono text-xs text-muted">{batch.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Photo log ---- */}
      <section className="border-t border-line/15">
        <div className="container-content py-16 sm:py-24">
          <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">Photo log</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Pickups and stacks from both districts.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {hardwareGallery.map((p) => (
              <figure key={p.src}>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded-[4px] border border-line/15 object-cover"
                />
                <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Closing links ---- */}
      <section className="border-t border-line/15">
        <div className="container-content flex flex-col gap-6 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20">
          <div>
            <h2 className="max-w-xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              Follow the batches from pickup to the bench.
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
              Read how the Klein ISD batch was picked up, or join us on the bench.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/newsletter/klein-isd-pickup" className="btn-secondary">
              Read the Klein ISD pickup story
            </Link>
            <Link to="/volunteer" className="btn-primary">
              Volunteer
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
