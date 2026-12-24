import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { team } from '../data/team'
import PhotoPlaceholder from './PhotoPlaceholder'

// The About roster shows active leads only; inactive members stay out.
// Three portrait cards sit side by side. Clicking a card opens one native
// <dialog> drawer with the full bio and the baby-photo toggle inside it.
export default function TeamGrid() {
  const roster = team.filter((m) => m.active !== false)
  const [openMember, setOpenMember] = useState(null)
  const [altShown, setAltShown] = useState(false)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)

  const open = (member, trigger) => {
    triggerRef.current = trigger
    setAltShown(false)
    setOpenMember(member)
  }

  const close = () => {
    dialogRef.current?.close()
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (openMember && !dialog.open) {
      dialog.showModal()
      // Grow the dialog from the card that was clicked.
      const box = dialog.getBoundingClientRect()
      const trigger = triggerRef.current?.getBoundingClientRect()
      if (trigger && box.width && box.height) {
        const x = Math.round(((trigger.left + trigger.width / 2 - box.left) / box.width) * 100)
        const y = Math.round(((trigger.top + trigger.height / 2 - box.top) / box.height) * 100)
        dialog.style.setProperty('--leader-origin-x', `${x}%`)
        dialog.style.setProperty('--leader-origin-y', `${y}%`)
      }
    }
  }, [openMember])

  const member = openMember
  const isAlt = Boolean(altShown && member?.altPhoto)

  return (
    <section className="py-16 sm:py-24" aria-labelledby="team-heading">
      <div className="container-content">
        <h2 id="team-heading" className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]">
          Three leads, one bench.
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
          {roster.map((m) => (
            <article
              key={m.name}
              className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-3 transition duration-200 hover:-translate-y-1 hover:shadow-md group-active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
            >
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-[6px] border border-line object-cover"
                />
              ) : (
                <PhotoPlaceholder
                  label={`${m.name.split(' ')[0]} photo`}
                  className="aspect-[4/5] w-full"
                  rounded="rounded-[6px]"
                />
              )}
              <div className="flex flex-1 flex-col items-start px-1.5 pb-1 pt-4">
                <span className="role-pill">{m.focus}</span>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight">{m.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.hook}</p>
                <span className="link-accent mt-auto pt-4 text-sm font-semibold">
                  Read more +
                </span>
              </div>
              <button
                type="button"
                className="absolute inset-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-haspopup="dialog"
                aria-label={`Read more about ${m.name}`}
                onClick={(e) => open(m, e.currentTarget)}
              />
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="leader-dialog m-auto w-[calc(100%-2rem)] max-w-3xl p-0"
        aria-labelledby="leader-dialog-name"
        onClose={() => setOpenMember(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close()
        }}
      >
        {member && (
          <div className="relative grid max-h-[86dvh] overflow-y-auto sm:grid-cols-[0.85fr_1.15fr]">
            <button
              type="button"
              onClick={close}
              aria-label="Close bio"
              className="absolute right-3 top-3 z-10 rounded-lg border border-white/60 bg-white/70 p-2 text-heading transition duration-150 hover:bg-white active:scale-95 motion-reduce:transform-none dark:border-white/25 dark:bg-white/10 dark:text-heading dark:hover:bg-white/20"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="p-4 sm:p-5">
              {member.photo ? (
                <img
                  src={isAlt ? member.altPhoto : member.photo}
                  alt={isAlt ? `${member.name} as a young child` : member.name}
                  className="aspect-[4/5] w-full rounded-[6px] border border-line object-cover"
                />
              ) : (
                <PhotoPlaceholder
                  label={`${member.name.split(' ')[0]} photo`}
                  className="aspect-[4/5] w-full"
                  rounded="rounded-[6px]"
                />
              )}
              {member.altPhoto && (
                <button
                  type="button"
                  aria-pressed={isAlt}
                  onClick={() => setAltShown((v) => !v)}
                  className="btn-secondary mt-4 w-full px-4 py-2 text-sm"
                >
                  {isAlt
                    ? 'Show current photo'
                    : `Show ${member.altPhotoLabel?.toLowerCase() || 'baby photo'}`}
                </button>
              )}
            </div>

            <div className="p-5 sm:p-7">
              <span className="role-pill">{member.focus}</span>
              <h2 id="leader-dialog-name" className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight">
                {member.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">{member.bio}</p>
              <p className="mt-6 text-xs text-muted">Click outside or press Esc to close.</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
