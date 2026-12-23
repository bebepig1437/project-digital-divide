export default function StatGrid({ items, className = '' }) {
  return (
    <ul className={`grid grid-cols-2 items-stretch gap-4 sm:grid-cols-4 sm:gap-5 ${className}`}>
      {items.map((item) => (
        <li key={item.label} className="stat-card">
          <p
            className={
              item.compact
                ? 'font-display text-2xl font-extrabold leading-tight tracking-tight text-brand-teal dark:text-brand-cyan sm:text-3xl'
                : 'stat-value'
            }
          >
            {item.value}
          </p>
          <span className="stat-bar" aria-hidden="true" />
          <p className="text-sm leading-snug text-muted">{item.label}</p>
        </li>
      ))}
    </ul>
  )
}
