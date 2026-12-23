import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import {
  inventoryTotals,
  valueTotals,
  basisNote,
  inventoryUpdated,
  pilotStatus,
} from '../data/inventory'

const usd = (n) => `$${n.toLocaleString('en-US')}`

export default function GlassImpactLedger() {
  const figures = [
    {
      label: 'Items collected',
      value: inventoryTotals.items.toLocaleString('en-US'),
      detail: `${inventoryTotals.laptops} laptops and ${inventoryTotals.chargers} chargers`,
    },
    {
      label: 'Laptops sourced',
      value: inventoryTotals.laptops.toLocaleString('en-US'),
      detail: 'From Alvin ISD and Klein ISD',
    },
    {
      label: 'School districts',
      value: inventoryTotals.districts.toLocaleString('en-US'),
      detail: 'Alvin ISD and Klein ISD',
    },
    {
      label: 'Unit cost per laptop',
      value: `$${pilotStatus.laptopUnitCost}`,
      detail: 'Cleaning included',
    },
  ]

  const statusRows = [
    { label: 'Devices deployed', value: pilotStatus.devicesDeployed },
    { label: 'Workshops run', value: pilotStatus.workshopsRun },
  ]

  return (
    <section id="impact" className="border-t border-line/15 bg-wash py-20 sm:py-28">
      <div className="container-content">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">The ledger</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              What we have collected, what it is worth, and what is still in progress.
            </p>
          </div>
          <p className="font-mono text-xs text-muted sm:text-right">Last updated {inventoryUpdated}</p>
        </div>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-[4px] border border-line/15 bg-line/15 sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col bg-wash p-5 sm:p-6">
              <dt className="font-mono text-xs text-muted">{f.label}</dt>
              <dd className="mt-2 font-display text-4xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-5xl">
                {f.value}
              </dd>
              <dd className="mt-3 text-sm leading-relaxed text-muted">{f.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h3 className="text-xl font-bold leading-tight tracking-tight">
              What the {inventoryTotals.items} items are worth
            </h3>
            <div className="mt-4 grid gap-px overflow-hidden rounded-[4px] border border-line/15 bg-line/15 sm:grid-cols-2">
              {valueTotals.map((r) => (
                <div key={r.id} className="bg-wash p-5 sm:p-6">
                  <p className="font-mono text-xs text-muted">{r.basis}</p>
                  <p className="mt-2 font-display text-2xl font-extrabold leading-none tracking-tight text-heading tabular-nums sm:text-3xl">
                    {usd(r.value)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{r.name}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{basisNote}</p>
            <Link
              to="/hardware"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-teal-700 underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-teal-700 dark:text-brand-cyan dark:decoration-brand-cyan/40 dark:hover:decoration-brand-cyan"
            >
              Full breakdown and value notes <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-bold leading-tight tracking-tight">Pilot status</h3>
            <dl className="mt-4 border-t border-line/15">
              {statusRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 border-b border-line/15 py-3.5"
                >
                  <dt className="text-base text-ink">{row.label}</dt>
                  <dd>
                    <span className="status-tag status-open">{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              We only list a number once it is counted. Deployed devices and workshops update as they
              happen.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
