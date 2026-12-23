import { ImageIcon } from 'lucide-react'

// A clearly-marked stand-in for a real photo.
export default function PhotoPlaceholder({ label = 'Photo', className = '', rounded = 'rounded-[4px]' }) {
  return (
    <div
      className={[
        'flex flex-col items-center justify-center gap-2 border border-dashed border-line/25',
        'bg-wash text-muted',
        rounded,
        className,
      ].join(' ')}
    >
      <ImageIcon size={24} strokeWidth={1.5} />
      <span className="px-3 text-center font-mono text-xs">{label}</span>
    </div>
  )
}
