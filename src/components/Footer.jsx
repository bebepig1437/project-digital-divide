import { Link } from 'react-router-dom'
import { Mail, Instagram, Github } from 'lucide-react'
import { site } from '../config'
import ContactForm from './ContactForm'
import Reveal from './Reveal'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/newsletter', label: 'Newsletter' },
  { to: '/hardware', label: 'Hardware' },
  { to: '/volunteer', label: 'Volunteer' },
]

const socialLink =
  'rounded-[4px] border border-white/15 p-2 text-white/80 transition duration-150 hover:border-white/40 hover:text-white active:scale-95 motion-reduce:transform-none'

export default function Footer({ showContact = true }) {
  return (
    <>
      {showContact && (
        <section id="contact" className="border-t border-line/15 bg-wash py-20 sm:py-28">
          <div className="container-content grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <p className="kicker">Get in touch</p>
              <h2 className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">Send us a note</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink sm:text-lg">
                Donate a laptop or supplies, or request a device for a student. Tell us what you have or
                need and we will reply by email. If you would rather pick something specific, our{' '}
                <a
                  href="https://www.amazon.com/hz/wishlist/ls/2BSB1I7207W2K?ref_=wl_share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-teal-700 underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:decoration-teal-700 dark:text-brand-cyan dark:decoration-brand-cyan/40"
                >
                  Amazon wishlist
                </a>{' '}
                has the small supplies we go through fastest.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                We are a nonprofit project fiscally sponsored by{' '}
                <a
                  href="https://hackclub.com/hcb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-heading underline decoration-line/30 underline-offset-4 transition-colors hover:decoration-teal-700 dark:hover:decoration-brand-cyan"
                >
                  HCB
                </a>
                .
              </p>
              <p className="mt-6 font-mono text-sm">
                <a
                  href={`mailto:${site.email}`}
                  className="text-heading underline decoration-line/30 underline-offset-4 transition-colors hover:decoration-teal-700 dark:hover:decoration-brand-cyan"
                >
                  {site.email}
                </a>
              </p>
            </Reveal>
            <Reveal delay={80}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      )}

      <footer className="bg-[#0D2B36] text-[#F3F0E9] dark:bg-[#091318] dark:text-[#E8E9E2]">
        <div className="container-content grid gap-10 py-14 md:grid-cols-[1.3fr_0.7fr_auto] md:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <img src="/PDD2048light.jpg" alt="" className="h-10 w-10 rounded-[4px] object-cover dark:hidden" />
              <img src="/PDD2048dark.jpeg" alt="" className="hidden h-10 w-10 rounded-[4px] object-cover dark:block" />
              <p className="font-display text-lg font-bold tracking-tight text-white dark:text-[#F3F1EA]">
                Project Digital Divide
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Student-led in Pearland, Texas. Retired school laptops, fixed up and placed with students
              across Greater Houston at no cost to families.
            </p>
            <p className="mt-2 text-sm text-white/55">Fiscally sponsored by HCB.</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5 text-sm">
            {footerLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="w-fit text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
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
              href="https://github.com/bebepig1437/project-digital-divide"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={socialLink}
            >
              <Github size={16} />
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-content flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Project Digital Divide.</p>
            <p>Pearland, Texas · Houston area</p>
          </div>
        </div>
      </footer>
    </>
  )
}
