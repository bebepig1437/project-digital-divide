export default function StatGrid({ items, className = '' }) {
  const three = items.length === 3
  return (
    <ul
      className={[
        'grid divide-line',
        three
          ? 'grid-cols-3 divide-x'
          : 'grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 sm:gap-x-0 sm:gap-y-0 sm:divide-x',
        className,
      ].join(' ')}
    >
      {items.map((item, i) => (
        <li
          key={item.label}
          className={[
            'flex flex-col items-start',
            three
              ? 'px-3 first:pl-0 last:pr-0 sm:px-6'
              : [
                  'sm:px-6 sm:first:pl-0 sm:last:pr-0',
                  i % 2 === 1 ? 'max-sm:border-l max-sm:border-line max-sm:pl-5' : '',
                  i >= 2 ? 'max-sm:border-t max-sm:border-line max-sm:pt-6' : '',
                ]
                  .filter(Boolean)
                  .join(' '),
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <p
            className={
              item.compact
                ? 'min-h-[2.25rem] font-display text-2xl font-extrabold leading-[1.08] tracking-tight tabular-nums text-heading sm:min-h-[2.375rem] sm:text-3xl sm:leading-[1.08]'
                : three
                  ? 'font-display text-3xl font-extrabold leading-[1.08] tracking-tight tabular-nums text-heading sm:text-4xl sm:leading-[1.08]'
                  : 'min-h-[2.25rem] font-display text-4xl font-extrabold leading-[1.08] tracking-tight tabular-nums text-heading sm:min-h-[2.375rem]'
            }
          >
            {item.value}
          </p>
          <p className="mt-2 text-sm leading-snug text-muted">{item.label}</p>
        </li>
      ))}
    </ul>
  )
}
