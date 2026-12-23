// Neutral bench drawing for the USB-C chargers inventory card until the
// team shoots the real flat-lay photo. Linework follows the focus token
// (navy in light, accent in dark); no hex values and no animation.
export default function ChargerArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Line drawing of a coiled Dell 65W USB-C charger and Lenovo 45W USB-C charger"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={[
        'block w-full rounded-[6px] border border-line bg-wash text-brand-navy dark:text-brand-accent',
        className,
      ].join(' ')}
    >
      <path d="M36 248 H364" />

      <rect x="70" y="136" width="10" height="26" rx="3" />
      <rect x="104" y="136" width="10" height="26" rx="3" />
      <rect x="52" y="158" width="80" height="84" rx="14" className="fill-surface" />
      <text
        x="92"
        y="198"
        textAnchor="middle"
        stroke="none"
        className="fill-current font-mono text-[13px] font-semibold"
      >
        65W
      </text>
      <path d="M78 212 H106" />
      <rect x="82" y="230" width="20" height="6" rx="3" />

      <rect x="242" y="146" width="9" height="26" rx="3" />
      <rect x="274" y="146" width="9" height="26" rx="3" />
      <rect x="228" y="168" width="70" height="74" rx="13" className="fill-surface" />
      <text
        x="263"
        y="204"
        textAnchor="middle"
        stroke="none"
        className="fill-current font-mono text-[13px] font-semibold"
      >
        45W
      </text>
      <path d="M250 216 H276" />
      <rect x="252" y="230" width="22" height="6" rx="3" />

      <path d="M132 232 C136 238 140 235 142 224" />
      <ellipse cx="153" cy="222" rx="13" ry="21" />
      <ellipse cx="170" cy="222" rx="13" ry="21" />
      <ellipse cx="187" cy="222" rx="13" ry="21" />
      <path d="M200 224 C204 228 205 231 208 231" />
      <rect x="206" y="225" width="20" height="12" rx="4" className="fill-surface" />
      <path d="M214 231 H220" />
    </svg>
  )
}
