import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'

export default function NotFound() {
  return (
    <>
      <Seo {...seo.notFound} noindex />
      <section className="container-content py-24 sm:py-32">
        <span className="accent-bar block h-1.5 w-16 rounded-full" aria-hidden="true" />
        <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-heading sm:text-6xl">
          That page isn't here.
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          The link may be old, or the page may have moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-primary">
            Home
          </Link>
          <Link to="/numbers" className="btn-secondary">
            Numbers
          </Link>
          <Link to="/donate" className="btn-secondary">
            Donate
          </Link>
        </div>
      </section>
    </>
  )
}
