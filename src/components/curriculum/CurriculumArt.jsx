import './curriculum-art.css'

const cx = (...parts) => parts.filter(Boolean).join(' ')

function Sparkle({ x, y, s = 1, soft = false }) {
  return (
    <path
      d="M 0 -10 L 2.4 -2.4 L 10 0 L 2.4 2.4 L 0 10 L -2.4 2.4 L -10 0 L -2.4 -2.4 Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      className={soft ? 'ca-fill-soft' : 'ca-fill-accent'}
      stroke="none"
    />
  )
}

const SAFETY_ICONS = {
  usb: (
    <>
      <rect x="28" y="8" width="14" height="16" rx="4" className="ca-fill-surface" />
      <path d="M 32.5 13 V 18 M 37.5 13 V 18" strokeWidth="2" />
      <circle cx="35" cy="21" r="1" fill="currentColor" stroke="none" />
      <path d="M 41.5 9.5 L 28.5 22.5" className="ca-stroke-red" strokeWidth="2.6" />

      <path d="M 10 29.75 C 4 29.75 4 39 11 39 C 15 39 17 37 21 37" />
      <circle cx="22" cy="36.8" r="1.6" fill="currentColor" stroke="none" />
      <rect x="10" y="25" width="15" height="9.5" rx="4" className="ca-fill-surface" />
      <path d="M 25 28 H 28 M 25 31.5 H 28" strokeWidth="1.9" />
    </>
  ),

  unplug: (
    <>
      <path d="M 7 25 H 4" />
      <rect x="7" y="19" width="13" height="12" rx="3.5" className="ca-fill-surface" />
      <path d="M 20 22.5 H 24 M 20 27.5 H 24" />
      <path d="M 41 25 H 44" />
      <rect x="28" y="19" width="13" height="12" rx="3.5" className="ca-fill-surface" />
      <path d="M 26 22.5 H 28 M 26 27.5 H 28" />
      <path d="M 25.5 10 L 22.8 14.5 H 25.4 L 22.6 19.5" className="ca-stroke-red" strokeWidth="2.3" />
      <circle cx="23.6" cy="34" r="1.2" className="ca-fill-yellow" stroke="none" />
      <circle cx="26.4" cy="37" r="1" className="ca-fill-yellow" stroke="none" />
    </>
  ),

  resistor: (
    <>
      <g className="ca-target">
        <path d="M 31 22 A 6.5 6.5 0 0 1 44 22 V 27 H 31 Z" className="ca-fill-red" />
        <path d="M 34 19.5 Q 36 17 39 17" className="ca-stroke-white" strokeOpacity="0.7" />
      </g>
      <path d="M 34 27 V 39 M 41 27 V 39" />
      <rect x="10" y="28" width="18" height="10" rx="4" className="ca-fill-surface" />
      <path d="M 14 28.5 V 37.5 M 17 28.5 V 37.5" className="ca-stroke-red" strokeWidth="2.2" />
      <path d="M 20 28.5 V 37.5" className="ca-stroke-brown" strokeWidth="2.2" />
      <path d="M 6 33 H 10 M 28 33 H 34" />
      <circle cx="6" cy="33" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),

  servo: (
    <>
      <rect x="8" y="13" width="17" height="21" rx="4.5" className="ca-fill-surface" />
      <rect x="5" y="19" width="3.5" height="6" rx="1.5" className="ca-fill-soft" stroke="none" />
      <rect x="24.5" y="19" width="3.5" height="6" rx="1.5" className="ca-fill-soft" stroke="none" />
      <circle cx="16.5" cy="15" r="4.5" className="ca-fill-soft" />
      <path d="M 16.5 15 L 25 9" />
      <circle cx="25.8" cy="8.6" r="2" fill="currentColor" stroke="none" />

      <circle cx="34.5" cy="31" r="7.5" className="ca-fill-surface" />
      <circle cx="34.5" cy="31" r="2.6" className="ca-fill-accent" stroke="none" />
      <path d="M 43.6 27 Q 45.6 31 43.6 35" className="ca-stroke-accent" />
      <path d="M 28 39.5 Q 34.5 42.5 41 39.5" className="ca-stroke-accent" strokeWidth="1.8" />
    </>
  ),
}

export function SafetyIcon({ name, className = '' }) {
  const body = SAFETY_ICONS[name]
  if (!body) return null
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={cx('ca-safety-icon', className)}
    >
      <rect x="4" y="4" width="40" height="40" rx="13" className="ca-fill-soft" fillOpacity="0.28" stroke="none" />
      <g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" strokeWidth="2">
        {body}
      </g>
    </svg>
  )
}

const MISSION_ART = {
  'desk-guardian': (
    <>
      <ellipse cx="58" cy="84" rx="32" ry="4" className="ca-fill-soft" fillOpacity="0.4" stroke="none" />
      <path d="M 38 30 C 38 17 58 17 58 30" />
      <rect x="30" y="28" width="46" height="50" rx="15" className="ca-fill-surface" />
      <rect x="40" y="50" width="26" height="20" rx="7" className="ca-fill-wash" />
      <path d="M 40 57 H 66" />
      <circle cx="53" cy="46" r="2.4" className="ca-fill-accent" stroke="none" />

      <path d="M 76 44 C 82 42 82 34 86 30" className="ca-stroke-accent" />
      <circle cx="93" cy="28" r="8" className="ca-fill-soft" />
      <path d="M 87 28 q 1.5 -3 3 0 t 3 0 t 3 0" className="ca-stroke-accent" strokeWidth="1.8" />

      <circle cx="92" cy="60" r="4.6" className="ca-fill-red ca-target" />
      <path d="M 99 54 Q 104 60 99 66" className="ca-stroke-accent ca-wave" />
      <path d="M 104 49 Q 112 60 104 71" className="ca-stroke-accent ca-wave ca-wave--2" />
      <Sparkle x={18} y={22} s={0.5} soft />
    </>
  ),

  'secret-vault': (
    <>
      <rect x="24" y="72" width="72" height="13" rx="4.5" className="ca-fill-wash" />
      <path d="M 32 77 L 37 82 M 43 77 L 48 82" className="ca-stroke-soft" />

      <rect x="42" y="56" width="34" height="18" rx="5" className="ca-fill-surface" />
      <g transform="rotate(14 59 58)">
        <rect x="55" y="18" width="8" height="42" rx="4" className="ca-fill-soft" />
        <path d="M 55 28 H 63 M 55 50 H 63" className="ca-stroke-accent" strokeWidth="1.8" />
      </g>
      <circle cx="59" cy="58" r="6.5" className="ca-fill-soft" />
      <circle cx="59" cy="58" r="2" className="ca-fill-accent" stroke="none" />

      <path d="M 20 34 Q 27 40 20 46" className="ca-stroke-accent ca-wave" />
      <path d="M 13 29 Q 24 40 13 51" className="ca-stroke-accent ca-wave ca-wave--2" />
      <path d="M 28 42 Q 33 46 28 50" className="ca-stroke-accent" />

      <circle cx="94" cy="28" r="10" className="ca-fill-soft" />
      <circle cx="94" cy="26" r="2.6" className="ca-fill-accent" stroke="none" />
      <path d="M 92.8 27.5 L 95.2 27.5 L 96.3 33.5 L 91.7 33.5 Z" className="ca-fill-accent" stroke="none" />

      <path d="M 88 68 V 72" />
      <circle cx="88" cy="64" r="4.2" className="ca-fill-green" />
      <Sparkle x={18} y={18} s={0.5} soft />
    </>
  ),

  'reflex-duel': (
    <>
      <ellipse cx="60" cy="82" rx="44" ry="4" className="ca-fill-soft" fillOpacity="0.4" stroke="none" />

      <g className="ca-target">
        <path d="M 20 27 A 5.5 5.5 0 0 1 31 27 V 31 H 20 Z" className="ca-fill-red" />
      </g>
      <path d="M 26 31 V 50" />
      <circle cx="26" cy="62" r="12" className="ca-fill-surface" />
      <circle cx="26" cy="62" r="7" className="ca-fill-accent" stroke="none" />
      <path d="M 21 58 A 6 6 0 0 1 27 56" className="ca-stroke-white" strokeOpacity="0.65" />

      <g className="ca-target ca-target--late">
        <path d="M 88 27 A 5.5 5.5 0 0 1 99 27 V 31 H 88 Z" className="ca-fill-yellow" />
      </g>
      <path d="M 94 31 V 50" />
      <circle cx="94" cy="62" r="12" className="ca-fill-surface" />
      <circle cx="94" cy="62" r="7" className="ca-fill-accent" stroke="none" />
      <path d="M 89 58 A 6 6 0 0 1 95 56" className="ca-stroke-white" strokeOpacity="0.65" />

      <path d="M 63 11 L 56 22 H 62 L 56 33" className="ca-stroke-red" strokeWidth="2.4" />
      <circle cx="60" cy="46" r="9" className="ca-fill-surface" />
      <circle cx="60" cy="46" r="3" className="ca-fill-accent" stroke="none" />
      <path d="M 38 49 C 43 43 47 41 50 43 M 82 49 C 77 43 73 41 70 43" className="ca-stroke-accent" />
    </>
  ),

  'study-timer': (
    <>
      <ellipse cx="58" cy="84" rx="42" ry="4" className="ca-fill-soft" fillOpacity="0.4" stroke="none" />

      <path d="M 36 28 V 33 M 19 35 L 23 39 M 53 35 L 49 39" />
      <circle cx="36" cy="54" r="19" className="ca-fill-surface" />
      <circle cx="36" cy="54" r="11" className="ca-fill-soft" />
      <path d="M 36 54 L 44 44" strokeWidth="2.6" />

      <path d="M 70 31 V 44 M 86 31 V 44 M 102 31 V 44" className="ca-stroke-soft" strokeWidth="2.2" />
      <g className="ca-target">
        <path d="M 64 27 A 6 6 0 0 1 76 27 V 31 H 64 Z" className="ca-fill-green" />
      </g>
      <path d="M 80 27 A 6 6 0 0 1 92 27 V 31 H 80 Z" className="ca-fill-yellow" fillOpacity="0.6" />
      <path d="M 96 27 A 6 6 0 0 1 108 27 V 31 H 96 Z" className="ca-fill-red" fillOpacity="0.5" />

      <circle cx="86" cy="66" r="9" className="ca-fill-surface" />
      <circle cx="86" cy="66" r="3" className="ca-fill-accent" stroke="none" />
      <path d="M 98 60 Q 104 66 98 72" className="ca-stroke-accent ca-wave" />
      <path d="M 104 54 Q 114 66 104 78" className="ca-stroke-accent ca-wave ca-wave--2" />
    </>
  ),
}

export function MissionArt({ art, className = '' }) {
  const body = MISSION_ART[art]
  if (!body) return null
  return (
    <svg
      viewBox="0 0 120 96"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={cx('ca-mission-art', className)}
    >
      <path
        d="M 10 48 C 8 24 28 8 60 8 C 92 8 112 26 110 50 C 108 76 88 88 58 88 C 30 88 12 74 10 48 Z"
        className="ca-fill-soft"
        fillOpacity="0.26"
        stroke="none"
      />
      <g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" strokeWidth="2.2">
        {body}
      </g>
    </svg>
  )
}
