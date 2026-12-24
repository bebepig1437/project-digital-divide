import { Link } from 'react-router-dom'
import { Mail, Instagram, Github } from 'lucide-react'
import { site } from '../config'
import BrandMark from './BrandMark'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/numbers', label: 'Numbers' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/donate', label: 'Donate' },
  { to: '/donate#contact', label: 'Request a laptop' },
]

const socialLink =
  'rounded-lg border border-white/25 p-2.5 text-band-muted transition duration-150 hover:border-white/50 hover:bg-white/10 hover:text-band-text active:scale-95 motion-reduce:transform-none'

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-band text-band-text">
      <div className="container-content grid gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_auto] md:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10" />
            <p className="font-display text-lg font-bold tracking-tight text-band-text">Project Digital Divide</p>
          </div>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-band-muted">
            Student-led in Pearland, Texas. Retired school laptops, cleaned up for students across
            Greater Houston at no cost to families.
          </p>
          <p className="mt-2 text-base text-band-muted">Fiscally sponsored by HCB.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-base">
          {footerLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="w-fit text-band-muted underline-offset-4 transition-colors hover:text-band-text hover:underline"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-start gap-2 md:justify-end">
          <a href={`mailto:${site.email}`} aria-label="Email" className={socialLink}>
            <Mail size={16} />
          </a>
          <a href={site.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialLink}>
            <Instagram size={16} />
          </a>
          <a
            href="https://github.com/projectdigitaldivide/website"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={socialLink}
          >
            <Github size={16} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-content flex flex-col gap-2 py-5 text-sm text-band-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Project Digital Divide.</p>
          <p>Pearland, Texas · Houston area</p>
        </div>
      </div>
    </footer>
  )
}
