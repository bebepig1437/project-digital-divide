import { Link } from 'react-router-dom'
import { photos } from '../data/photos'

// 48 px blurred copy of the trunk photo. It paints as the image background at
// once, so the hero shows the photo while the full file downloads.
const heroPlaceholder =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAGQAY5AAD//gAPTGF2YzYxLjMuMTAwAP/bAEMACAwMDgwOEBAQEBAQExITFBQUExMTExQUFBUVFRkZGRUVFRQUFRUYGBkZGxwbGhoZGhwcHh4eJCQiIioqKzMzPv/EAHEAAQEBAQEBAQAAAAAAAAAAAAUHBgQCAQMBAQEBAAAAAAAAAAAAAAAAAAIDARAAAQMCBAUFAQEBAAAAAAAAAQIABAMREjFBBlGRIgUhgeFxYROxMlIRAAICAwEBAQAAAAAAAAAAAAABAhEhEgNBIjH/wAARCAAgADADASIAAhEAAxEA/9oADAMBAAIRAxEAPwDj3bOKSiKFXI6l/LwEJaqNVNXCo2N8mhKxTZlRa1eb6tOkFG4te3h10vHhl0rvIuNyJHSUHg8lVWgrV12x+bedfLVRTpnF0i9zoxpdMqqDCMkjT6co8Y838r9E+jmsn60YhllSUEEpSTaxyHo9rtpZhy1xKlrLDL2+n85aceIA9OXEavnl1VUO8LINsJtyDo07CqoPmRqsaZVBSf8AR0adFZCBm71I7fElnEumlR4sw9ghHJJHw6KSA0SCnUCU5P1+l0ZDLg6sduQz/wB8/Z/Rt2InVfP2a3QNWShEhdLqSPI+mSpMjuM4VMFiq2Xw7iOwwxmCfVoUO3xIpxIpgHjn/WXJMaVH/9k='

export default function HomeHero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#0E1A1F] lg:h-[85svh] lg:min-h-[34rem]"
      aria-labelledby="home-hero-title"
    >
      <img
        src={photos.kleinTrunk.src}
        alt={photos.kleinTrunk.alt}
        width="800"
        height="531"
        fetchPriority="high"
        style={{ backgroundImage: `url("${heroPlaceholder}")` }}
        className="block aspect-[3/2] w-full bg-cover bg-center bg-no-repeat object-cover object-center lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:bg-bottom lg:object-bottom"
      />
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0 hidden lg:block"
      />
      <div className="bg-canvas text-heading lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:bg-transparent lg:text-white">
        <div className="container-content py-7 sm:py-9 lg:pb-12 lg:pt-0">
          <h1
            id="home-hero-title"
            className="text-[clamp(2.125rem,4.5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-heading [text-wrap:balance] lg:leading-[1.02] lg:text-white"
          >
            Free laptops for Houston students, fixed up by three high schoolers
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
            <Link
              to="/request"
              className="btn-primary lg:bg-white lg:text-[#14191C] lg:hover:bg-brand-cyan lg:focus-visible:ring-white dark:lg:focus-visible:ring-white lg:focus-visible:ring-offset-[#0E1A1F]"
            >
              Request a laptop
            </Link>
            <Link
              to="/volunteer"
              className="text-base font-semibold text-heading underline decoration-brand-teal decoration-2 underline-offset-4 transition-colors hover:decoration-brand-slate focus-visible:outline-brand-slate dark:focus-visible:outline-brand-teal lg:text-white lg:decoration-white/55 lg:hover:decoration-white lg:focus-visible:outline-white dark:lg:focus-visible:outline-white"
            >
              Volunteer
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
