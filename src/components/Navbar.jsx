import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import useTheme from '../hooks/useTheme'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/hardware', label: 'Hardware' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={[
        'sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-200',
        scrolled ? 'border-line/20 bg-canvas/95' : 'border-line/10 bg-canvas/80',
      ].join(' ')}
    >
      <nav className="container-content flex h-16 items-center justify-between md:h-[72px]" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <img src="/PDD2048light.jpg" alt="" className="h-8 w-8 rounded-[4px] object-cover md:h-9 md:w-9 dark:hidden" />
          <img src="/PDD2048dark.jpeg" alt="" className="hidden h-8 w-8 rounded-[4px] object-cover md:h-9 md:w-9 dark:block" />
          <span className="font-display text-[15px] font-bold leading-none tracking-tight text-heading sm:text-lg">
            Project Digital Divide
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                [
                  'text-sm transition-colors duration-150',
                  isActive
                    ? 'font-semibold text-heading underline decoration-brand-teal decoration-2 underline-offset-[6px] dark:decoration-brand-cyan'
                    : 'font-medium text-ink/70 hover:text-heading',
                ].join(' ')
              }
            >
              {l.label}
            </NavLink>
          ))}
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <Link to="/volunteer" className="btn-primary px-4 py-2">
            Volunteer
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2.5 text-heading transition duration-150 hover:bg-line/10 active:scale-95 motion-reduce:transform-none"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line/15 bg-canvas md:hidden">
          <div className="container-content flex flex-col py-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  [
                    'border-b border-line/10 py-3 font-display text-lg font-semibold tracking-tight transition-colors',
                    isActive
                      ? 'text-teal-700 dark:text-brand-cyan'
                      : 'text-heading hover:text-teal-700 dark:hover:text-brand-cyan',
                  ].join(' ')
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/volunteer" className="btn-primary mt-4 w-full">
              Volunteer
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
