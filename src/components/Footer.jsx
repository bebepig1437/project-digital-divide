import { Link } from 'react-router-dom'
import { Mail, Instagram, Github } from 'lucide-react'
import { site } from '../config'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/curriculum', label: 'Curriculum' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/numbers', label: 'Numbers' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/donate', label: 'Donate' },
]

const socialLink =
  'rounded-lg border border-white/25 p-2.5 text-white/85 transition duration-150 hover:border-white/50 hover:bg-white/10 hover:text-white active:scale-95 motion-reduce:transform-none'

export default function Footer() {
  return (
    <footer className="bg-brand-navyDeep text-white dark:border-t dark:border-line dark:bg-[#0B171B] dark:text-[#E7ECEE]">
      <div className="container-content grid gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_auto] md:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <img src="/PDD2048light.jpg" alt="" className="h-10 w-10 rounded-[10px] object-cover dark:hidden" />
            <img src="/PDD2048dark.jpeg" alt="" className="hidden h-10 w-10 rounded-[10px] object-cover dark:block" />
            <p className="font-display text-lg font-bold tracking-tight text-white">Project Digital Divide</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            Student-led in Pearland, Texas. Retired school laptops, fixed up and placed with students across
            Greater Houston at no cost to families.
          </p>
          <p className="mt-2 text-sm text-white/80">Fiscally sponsored by HCB.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2.5 text-sm">
          {footerLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="w-fit text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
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
        <div className="container-content flex flex-col gap-2 py-5 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Project Digital Divide.</p>
          <p>Pearland, Texas · Houston area</p>
        </div>
      </div>
    </footer>
  )
}
