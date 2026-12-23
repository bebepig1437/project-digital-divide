import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import useTheme from '../hooks/useTheme'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/numbers', label: 'Numbers' },
  { to: '/donate', label: 'Donate' },
]

const navActive =
  'font-semibold text-heading underline decoration-brand-accent decoration-2 underline-offset-[7px]'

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
        'sticky top-0 z-50 border-b border-line backdrop-blur-md transition-colors duration-200',
        scrolled ? 'bg-canvas/95' : 'bg-canvas/85',
      ].join(' ')}
    >
      <nav className="container-content flex h-16 items-center justify-between md:h-[72px]" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <img src="/PDD2048light.jpg" alt="" className="h-8 w-8 rounded-[8px] object-cover md:h-9 md:w-9 dark:hidden" />
          <img src="/PDD2048dark.jpeg" alt="" className="hidden h-8 w-8 rounded-[8px] object-cover md:h-9 md:w-9 dark:block" />
          <span className="font-display text-[15px] font-bold leading-none tracking-tight text-heading sm:text-lg">
            Project Digital Divide
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                [
                  'px-3 py-2 text-sm transition-colors duration-150',
                  isActive ? navActive : 'font-medium text-ink hover:text-heading',
                ].join(' ')
              }
            >
              {l.label}
            </NavLink>
          ))}
          <span className="ml-2 flex items-center gap-1.5">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <Link to="/volunteer" className="btn-primary px-4 py-2">
              Volunteer
            </Link>
          </span>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2.5 text-heading transition duration-150 hover:bg-wash active:scale-95 motion-reduce:transform-none"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas lg:hidden">
          <div className="container-content flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  [
                    'px-1 py-2.5 font-display text-lg font-semibold tracking-tight transition-colors duration-150',
                    isActive
                      ? 'text-heading underline decoration-brand-accent decoration-2 underline-offset-4'
                      : 'text-ink hover:text-heading',
                  ].join(' ')
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/volunteer" className="btn-primary mt-3 w-full">
              Volunteer
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
