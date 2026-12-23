import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const dark = theme === 'dark'
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className={`rounded-md p-2.5 text-heading transition duration-150 hover:bg-line/10 active:scale-95 motion-reduce:transform-none ${className}`}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
