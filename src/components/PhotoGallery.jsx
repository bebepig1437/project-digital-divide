import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

// About gallery: three framed photos. Clicking a photo opens one native
// <dialog> (the shared glass material) with Previous / Next stepping and
// keyboard arrows; Esc, backdrop click, or the close button closes it.
export default function PhotoGallery({ photos }) {
  const [index, setIndex] = useState(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const current = index === null ? null : photos[index]

  const openAt = (i, button) => {
    openerRef.current = button
    setIndex(i)
  }

  const close = () => dialogRef.current?.close()

  const show = (delta) =>
    setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length))

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (index !== null && !dialog.open) dialog.showModal()
  }, [index])

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-3">
        {photos.map((p, i) => (
          <figure
            key={p.src}
            className={[
              'photo-frame',
              i === 0 ? 'tilt-l' : i === 2 ? 'tilt-r' : '',
            ].join(' ')}
          >
            <button
              type="button"
              className="relative block w-full cursor-zoom-in rounded-[6px] text-left"
              aria-haspopup="dialog"
              aria-label={`Enlarge photo: ${p.caption}`}
              onClick={(e) => openAt(i, e.currentTarget)}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 rounded-md border border-line bg-canvas/90 p-1.5 text-muted"
              >
                <Maximize2 size={14} />
              </span>
            </button>
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="leader-dialog m-auto w-[calc(100%-2rem)] max-w-2xl p-0"
        aria-labelledby="photo-dialog-caption"
        onClose={() => {
          setIndex(null)
          openerRef.current?.focus()
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            show(-1)
          } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            show(1)
          }
        }}
      >
        {current && (
          <div className="relative max-h-[86dvh] overflow-y-auto p-3 sm:p-4">
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 rounded-lg border border-white/60 bg-white/70 p-2 text-heading transition duration-150 hover:bg-white active:scale-95 motion-reduce:transform-none dark:border-white/25 dark:bg-white/10 dark:text-heading dark:hover:bg-white/20"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <figure className="rounded-[10px] border border-line bg-surface p-2 sm:p-2.5">
              <img
                src={current.src}
                alt={current.alt}
                className="mx-auto block max-h-[58dvh] w-auto max-w-full rounded-[6px] object-contain"
              />
              <figcaption
                id="photo-dialog-caption"
                className="px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-muted"
              >
                {current.caption}
              </figcaption>
            </figure>

            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <button
                type="button"
                onClick={() => show(-1)}
                aria-label="Previous photo"
                className="btn-secondary px-3 py-2"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                Previous
              </button>
              <span aria-live="polite" className="font-mono text-xs text-muted">
                {index + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => show(1)}
                aria-label="Next photo"
                className="btn-secondary px-3 py-2"
              >
                Next
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
