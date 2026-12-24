import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import useTheme from '../hooks/useTheme'
import BrandMark from './BrandMark'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/about', label: 'About' },
  { to: '/numbers', label: 'Numbers' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/donate', label: 'Donate' },
]

const navActive =
  'font-semibold text-heading underline decoration-brand-teal decoration-2 underline-offset-[7px]'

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
        <Link to="/" className="flex min-w-0 items-center gap-1.5 transition-opacity hover:opacity-80 sm:gap-2.5">
          <BrandMark className="h-8 w-9 sm:h-9 sm:w-10" />
          <span className="whitespace-nowrap font-display text-base font-bold leading-none tracking-tight text-brand-slate max-[359px]:text-sm dark:text-heading sm:text-[17px]">
            Project Digital Divide
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                [
                  'px-2.5 py-2 text-sm transition-colors duration-150 xl:px-3',
                  isActive ? navActive : 'font-medium text-ink hover:text-heading',
                ].join(' ')
              }
            >
              {l.label}
            </NavLink>
          ))}
          <span className="ml-2 flex items-center gap-1.5">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <Link to="/donate#contact" className="btn-primary px-4 py-2">
              Request a laptop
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
                className={({ isActive }) =>
                  [
                    'px-1 py-2.5 font-display text-lg font-semibold tracking-tight transition-colors duration-150',
                    isActive
                      ? 'text-heading underline decoration-brand-teal decoration-2 underline-offset-4'
                      : 'text-ink hover:text-heading',
                  ].join(' ')
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/donate#contact" className="btn-primary mt-3 w-full">
              Request a laptop
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
