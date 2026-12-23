import { useEffect, useRef, useState } from 'react'
import WeekDot from './WeekDot'
import WeekPanel from './WeekPanel'

const tabBase =
  'group flex w-auto shrink-0 snap-start items-center gap-3 rounded-[14px] border-[1.5px] px-3.5 py-2.5 text-left transition duration-150 active:scale-[0.98] motion-reduce:transform-none lg:w-full lg:gap-3.5 lg:px-4 lg:py-3'
const tabActive =
  'border-brand-teal bg-surface lg:shadow-[6px_6px_0_rgb(var(--c-frame-shadow))] dark:border-brand-cyan'
const tabIdle =
  'border-line bg-wash hover:border-brand-teal hover:bg-surface dark:hover:border-brand-cyan'

const pad = (number) => String(number).padStart(2, '0')

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => setIsDesktop(event.matches)
    setIsDesktop(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export default function WeekExplorer({ weeks, activeWeek, onSelect }) {
  const isDesktop = useIsDesktop()
  const tabRefs = useRef({})
  const listRef = useRef(null)

  useEffect(() => {
    if (isDesktop) return
    const list = listRef.current
    const node = tabRefs.current[activeWeek]
    if (!list || !node) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const listRect = list.getBoundingClientRect()
    const nodeRect = node.getBoundingClientRect()
    const target =
      list.scrollLeft + (nodeRect.left - listRect.left) - (list.clientWidth - nodeRect.width) / 2
    list.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [activeWeek, isDesktop])

  function handleKeyDown(event, number) {
    let next = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = number === weeks.length ? 1 : number + 1
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = number === 1 ? weeks.length : number - 1
    } else if (event.key === 'Home') {
      next = 1
    } else if (event.key === 'End') {
      next = weeks.length
    }
    if (next === null) return
    event.preventDefault()
    onSelect(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <div
        ref={listRef}
        role="tablist"
        aria-label="Choose a workshop week"
        aria-orientation={isDesktop ? 'vertical' : 'horizontal'}
        className="week-tabs -mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:gap-2.5 lg:self-start lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {weeks.map((week) => {
          const isActive = week.number === activeWeek
          return (
            <button
              key={week.number}
              ref={(node) => {
                tabRefs.current[week.number] = node
              }}
              id={`week-tab-${week.number}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`week-${week.number}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelect(week.number)}
              onKeyDown={(event) => handleKeyDown(event, week.number)}
              className={[tabBase, isActive ? tabActive : tabIdle].join(' ')}
            >
              <span
                className={`flex flex-none items-center gap-1.5 ${
                  isActive ? 'text-heading' : 'text-muted/70 group-hover:text-heading'
                }`}
              >
                <span className="font-display text-2xl font-extrabold leading-none tracking-tight tabular-nums">
                  {pad(week.number)}
                </span>
                <WeekDot
                  lit={isActive}
                  className={isActive ? '' : 'group-hover:bg-brand-cyan'}
                />
              </span>
              <span className="min-w-0">
                <span
                  className={`hidden font-mono text-[10.5px] font-semibold leading-none lg:block ${
                    isActive ? 'text-brand-slate dark:text-brand-cyan' : 'text-muted'
                  }`}
                >
                  Week {week.number}
                </span>
                <span
                  className={`block whitespace-nowrap font-display text-sm font-bold leading-tight tracking-tight lg:mt-1 lg:whitespace-normal ${
                    isActive ? 'text-heading' : 'text-ink'
                  }`}
                >
                  {week.title}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 min-w-0 lg:mt-0">
        {weeks.map((week) => {
          const isActive = week.number === activeWeek
          return (
            <div
              key={`${week.number}-${isActive ? 'active' : 'idle'}`}
              id={`week-${week.number}`}
              role="tabpanel"
              aria-labelledby={`week-tab-${week.number}`}
              hidden={!isActive}
              tabIndex={0}
              className="week-panel min-w-0 scroll-mt-24 overflow-hidden rounded-[18px] border-[1.5px] border-line bg-surface focus-visible:outline-offset-4"
            >
              <WeekPanel
                week={week}
                prev={weeks[week.number - 2] ?? null}
                next={weeks[week.number] ?? null}
                onSelect={onSelect}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
