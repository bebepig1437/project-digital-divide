export default function WeekDot({ lit = false, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'inline-block h-2.5 w-2.5 flex-none rounded-full transition-colors duration-150',
        lit ? 'bg-brand-accent ring-4 ring-brand-accent/20' : 'bg-line',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}
