import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// Scrolls to the top on route changes, or to the target section when the URL
// carries a hash (e.g. /get-involved#give from an old /donate link).
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      const header = document.querySelector('header')
      const offset = (header?.offsetHeight ?? 72) + 24
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'auto' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div
      className={[
        'flex min-h-screen flex-col',
        pathname === '/workshop' ? 'curriculum-page' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-slate focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-brand-teal dark:focus:text-[#0E1A1F]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <div aria-hidden="true" className="grain" />
    </div>
  )
}
