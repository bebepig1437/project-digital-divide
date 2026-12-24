import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { seo } from '../lib/seo'

export default function NotFound() {
  return (
    <>
      <Seo {...seo.notFound} noindex />
      <section className="container-content py-24 sm:py-32">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-heading sm:text-6xl sm:leading-[1.08]">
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
