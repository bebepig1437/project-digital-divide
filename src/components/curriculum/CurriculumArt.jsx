import './curriculum-art.css'

const cx = (...parts) => parts.filter(Boolean).join(' ')

const LED = {
  red: 'ca-fill-red',
  yellow: 'ca-fill-yellow',
  green: 'ca-fill-green',
}

const BREADBOARD_HOLES = Array.from({ length: 8 }, (_, g) =>
  Array.from({ length: 5 }, (_, i) => 322 + g * 30 + i * 5),
).flat()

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

function HeroLed({ x, color, ledClass }) {
  return (
    <g transform={`translate(${x} 302)`}>
      <path d="M -6 7 V 48" />
      <path d="M 6 7 V 48" />
      <rect x="-14.5" y="18" width="17" height="16" rx="4.5" className="ca-fill-surface" />
      <path d="M -12.5 22.5 H -1.5 M -12.5 26.5 H -1.5" className="ca-stroke-red" strokeWidth="2.2" />
      <path d="M -12.5 30.5 H -1.5" className="ca-stroke-brown" strokeWidth="2.2" />
      <g className={ledClass}>
        <path d="M -13 0 A 13 13 0 0 1 13 0 V 7 H -13 Z" className={color} />
        <path d="M -13 7 H 13" />
        <path d="M -7 -6 Q -4 -10.5 1 -11.5" className="ca-stroke-white" strokeOpacity="0.65" />
      </g>
    </g>
  )
}

export function HeroBenchArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 460"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={cx('ca-hero-art', className)}
    >
      <g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" strokeWidth="3">
        {/* soft sticker backdrop */}
        <path
          d="M 76 250 C 58 138 185 54 336 66 C 486 78 602 150 594 272 C 586 388 470 432 322 426 C 178 420 94 370 76 250 Z"
          className="ca-fill-soft"
          fillOpacity="0.26"
          stroke="none"
        />
        <path
          d="M 40 120 C 80 70 140 40 210 34"
          className="ca-stroke-accent"
          strokeWidth="2.4"
          strokeDasharray="2 10"
          opacity="0.8"
        />

        {/* sparkles */}
        <Sparkle x={598} y={72} s={0.9} />
        <Sparkle x={58} y={100} s={0.7} soft />
        <Sparkle x={608} y={250} s={0.7} />
        <Sparkle x={250} y={50} s={0.6} soft />
        <circle cx="32" cy="210" r="3.4" className="ca-fill-accent" stroke="none" />
        <circle cx="268" cy="44" r="4" className="ca-fill-accent" stroke="none" />
        <circle cx="624" cy="330" r="3.4" className="ca-fill-accent" stroke="none" />
        <circle cx="20" cy="318" r="3" className="ca-fill-soft" stroke="none" />

        {/* USB cable loop, plug and power badge */}
        <path
          d="M 72 172 C 36 166 14 200 30 232 C 44 260 88 256 82 292 C 76 324 34 322 26 352"
          strokeWidth="4.2"
        />
        <g transform="rotate(22 48 360)">
          <rect x="28" y="353" width="30" height="15" rx="6.5" className="ca-fill-soft" />
          <path d="M 50 357.5 H 58 M 50 363.5 H 58" strokeWidth="2.2" />
        </g>
        <circle cx="78" cy="272" r="15" className="ca-fill-soft" stroke="none" />
        <path d="M 81 261 L 72 275 H 78 L 74 285 L 85 270 H 79 Z" className="ca-fill-accent" stroke="none" />

        {/* Arduino board */}
        <g transform="rotate(-4 222 196)">
          <rect x="74" y="152" width="42" height="40" rx="8" className="ca-fill-accent" />
          <rect x="82" y="160" width="16" height="24" rx="3.5" className="ca-fill-surface" strokeWidth="2.4" />
          <path d="M 87 166 H 93 M 87 178 H 93" strokeWidth="2" />

          <rect x="110" y="120" width="244" height="172" rx="20" className="ca-fill-accent" fillOpacity="0.22" stroke="none" />
          <rect x="100" y="110" width="244" height="172" rx="18" className="ca-fill-surface" />

          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={`bp-${i}`}
              x={118 + i * 18}
              y="267"
              width="8"
              height="9"
              rx="2"
              className="ca-fill-accent"
              stroke="none"
            />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={`rp-${i}`}
              x="324"
              y={128 + i * 15}
              width="9"
              height="8"
              rx="2"
              className="ca-fill-accent"
              stroke="none"
            />
          ))}

          <path d="M 118 226 H 184 V 168" className="ca-stroke-accent" strokeWidth="2.6" />
          <path d="M 290 130 V 146 H 310" className="ca-stroke-accent" strokeWidth="2.6" />
          <path d="M 118 134 H 140 V 120" className="ca-stroke-accent" strokeWidth="2.6" />

          <path
            d="M 204 150 V 142 M 218 150 V 142 M 232 150 V 142 M 246 150 V 142 M 260 150 V 142 M 204 200 V 208 M 218 200 V 208 M 232 200 V 208 M 246 200 V 208 M 260 200 V 208"
            className="ca-stroke-accent"
            strokeWidth="3"
          />
          <rect x="192" y="150" width="84" height="50" rx="8" className="ca-fill-accent" />
          <circle cx="264" cy="162" r="3" className="ca-fill-soft" stroke="none" />
          <path d="M 202 168 H 230 M 202 176 H 220" className="ca-stroke-soft" strokeWidth="2.4" />

          <circle cx="138" cy="140" r="10" className="ca-fill-soft" />
          <circle cx="138" cy="140" r="4" className="ca-fill-accent" stroke="none" />
          <circle cx="164" cy="132" r="5" className="ca-fill-red" />
          <circle cx="178" cy="132" r="4" className="ca-fill-soft" />

          <rect x="118" y="238" width="42" height="16" rx="8" className="ca-fill-soft" />
          <circle cx="128" cy="246" r="3" className="ca-fill-accent" stroke="none" />
          <circle cx="139" cy="246" r="3" className="ca-fill-accent" stroke="none" />
          <circle cx="150" cy="246" r="3" className="ca-fill-accent" stroke="none" />
        </g>

        {/* dotted signal from board to buzzer */}
        <path
          d="M 348 196 C 362 196 358 168 372 152"
          className="ca-stroke-accent"
          strokeWidth="2.6"
          strokeDasharray="1 8"
        />

        {/* piezo buzzer */}
        <g>
          <circle cx="398" cy="132" r="30" className="ca-fill-surface" />
          <circle cx="398" cy="132" r="11" className="ca-fill-accent" stroke="none" />
          <circle cx="394" cy="128" r="2.6" className="ca-fill-soft" stroke="none" />
          <path d="M 378 114 A 26 26 0 0 1 394 105" className="ca-stroke-accent" strokeWidth="2.6" />
          <path d="M 374 106 H 382 M 378 102 V 110" className="ca-stroke-accent" strokeWidth="2.4" />
          <path className="ca-wave" d="M 432 120 Q 443 132 432 144" strokeWidth="3" />
          <path className="ca-wave ca-wave--2" d="M 442 110 Q 458 132 442 154" strokeWidth="3" />
        </g>

        {/* micro servo with three wires back to the board */}
        <g>
          <path
            d="M 500 182 C 496 210 460 212 430 208 C 406 205 382 198 350 188"
            className="ca-stroke-yellow"
            strokeWidth="2.8"
          />
          <path
            d="M 515 182 C 512 218 470 222 432 218 C 404 215 380 206 350 196"
            className="ca-stroke-red"
            strokeWidth="2.8"
          />
          <path
            d="M 530 182 C 528 226 478 232 434 228 C 404 224 378 214 350 204"
            className="ca-stroke-brown"
            strokeWidth="2.8"
          />

          <rect x="464" y="112" width="14" height="16" rx="3" className="ca-fill-surface" />
          <circle cx="471" cy="120" r="2.6" />
          <rect x="552" y="112" width="14" height="16" rx="3" className="ca-fill-surface" />
          <circle cx="559" cy="120" r="2.6" />

          <rect x="488" y="96" width="76" height="96" rx="12" className="ca-fill-accent" fillOpacity="0.22" stroke="none" />
          <rect x="480" y="86" width="76" height="96" rx="12" className="ca-fill-surface" />
          <rect x="492" y="130" width="52" height="24" rx="9" className="ca-fill-wash" />
          <path d="M 502 142 H 522" className="ca-stroke-accent" strokeWidth="2.6" />
          <circle cx="532" cy="142" r="3" className="ca-fill-accent" stroke="none" />

          <g transform="rotate(-32 515 94)">
            <rect x="509" y="42" width="12" height="48" rx="6" className="ca-fill-soft" />
            <circle cx="515" cy="50" r="2.8" className="ca-fill-accent" stroke="none" />
          </g>
          <circle cx="515" cy="94" r="16" className="ca-fill-surface" />
          <circle cx="515" cy="94" r="13" className="ca-fill-soft" stroke="none" />
          <circle cx="515" cy="94" r="4.5" className="ca-fill-accent" stroke="none" />
        </g>

        {/* breadboard */}
        <g>
          <rect x="302" y="340" width="286" height="96" rx="16" className="ca-fill-accent" fillOpacity="0.22" stroke="none" />
          <rect x="294" y="330" width="286" height="96" rx="14" className="ca-fill-surface" />
          <path d="M 310 338 H 566" className="ca-stroke-accent" strokeWidth="1.8" strokeDasharray="2 7" />
          <path d="M 310 418 H 566" className="ca-stroke-accent" strokeWidth="1.8" strokeDasharray="2 7" />
          <rect x="310" y="373" width="254" height="11" rx="5.5" className="ca-fill-wash" stroke="none" />
          {BREADBOARD_HOLES.map((x) => (
            <g key={x}>
              <circle cx={x} cy="352" r="1.9" className="ca-hole" stroke="none" />
              <circle cx={x} cy="405" r="1.9" className="ca-hole" stroke="none" />
            </g>
          ))}
          <path d="M 302 345 H 314 M 308 339 V 351" className="ca-stroke-accent" strokeWidth="2" />
          <path d="M 303 412 H 313" className="ca-stroke-accent" strokeWidth="2" />
        </g>

        {/* jumper wires from breadboard to board */}
        <path d="M 322 352 C 312 322 292 310 298 278" className="ca-stroke-accent" strokeWidth="3.8" />
        <path d="M 332 352 C 326 318 310 300 312 276" className="ca-stroke-accent" strokeWidth="3.8" />
        <path d="M 342 352 C 340 314 328 296 326 274" className="ca-stroke-accent" strokeWidth="3.8" />

        {/* three LEDs, each with its own resistor */}
        <HeroLed x={357} color={LED.red} ledClass="ca-hero-led ca-hero-led--red" />
        <HeroLed x={427} color={LED.yellow} ledClass="ca-hero-led ca-hero-led--yellow" />
        <HeroLed x={509} color={LED.green} ledClass="ca-hero-led ca-hero-led--green" />
      </g>
    </svg>
  )
}

const WEEK_ART = {
  blink: (
    <>
      <rect x="26" y="58" width="58" height="42" rx="8" className="ca-fill-surface" />
      <rect x="44" y="70" width="24" height="15" rx="3" className="ca-fill-accent" stroke="none" />
      <path d="M 34 58 V 52 M 40 58 V 52 M 46 58 V 52 M 52 58 V 52" />
      <path d="M 34 100 V 106 M 40 100 V 106 M 46 100 V 106 M 52 100 V 106" />
      <circle cx="32" cy="69" r="2.4" className="ca-fill-soft" stroke="none" />
      <circle cx="32" cy="88" r="2.4" className="ca-fill-soft" stroke="none" />

      <path d="M 84 80 C 91 80 92 84 100 84" className="ca-stroke-accent" strokeWidth="2.8" />
      <path d="M 100 80 V 104 M 112 80 V 104" />
      <rect x="95" y="88" width="10" height="9" rx="3" className="ca-fill-surface" />
      <path d="M 97 91.5 H 103 M 97 94.5 H 103" className="ca-stroke-red" strokeWidth="1.8" />
      <g className="ca-target">
        <path d="M 93 74 A 13 13 0 0 1 119 74 L 119 80 H 93 Z" className="ca-fill-red" />
        <path d="M 99 71 Q 102 67 107 67" className="ca-stroke-white" strokeOpacity="0.7" />
      </g>

      <circle cx="84" cy="36" r="2.6" className="ca-fill-accent" stroke="none" />
      <rect x="91" y="33.7" width="14" height="4.6" rx="2.3" className="ca-fill-accent" stroke="none" />
      <circle cx="113" cy="36" r="2.6" className="ca-fill-accent" stroke="none" />
      <circle cx="122" cy="36" r="2.6" className="ca-fill-accent" stroke="none" />
      <rect x="129" y="33.7" width="14" height="4.6" rx="2.3" className="ca-fill-accent" stroke="none" />

      <circle cx="44" cy="112" r="5.5" className="ca-fill-yellow" opacity="0.5" stroke="none" />
      <circle cx="60" cy="116" r="4.5" className="ca-fill-green" opacity="0.5" stroke="none" />
      <Sparkle x={134} y={102} s={0.6} />
    </>
  ),

  buzzer: (
    <>
      <g transform="rotate(-6 80 32)">
        <rect x="50" y="10" width="60" height="44" rx="9" className="ca-fill-surface" />
        <path d="M 74 28 C 74 20 88 20 88 28 C 88 34 81 34 81 40" strokeWidth="2.8" />
        <circle cx="81" cy="46" r="2" fill="currentColor" stroke="none" />
      </g>

      <path d="M 44 72 V 86 M 116 72 V 86" />
      <g className="ca-target">
        <path d="M 38 68 A 6 6 0 0 1 50 68 L 50 72 H 38 Z" className="ca-fill-red" />
      </g>
      <g className="ca-target ca-target--late">
        <path d="M 110 68 A 6 6 0 0 1 122 68 L 122 72 H 110 Z" className="ca-fill-yellow" />
      </g>

      <circle cx="44" cy="104" r="18" className="ca-fill-surface" />
      <circle cx="44" cy="104" r="12" className="ca-fill-accent" />
      <path d="M 37 99 A 9 9 0 0 1 45 95" className="ca-stroke-white" strokeOpacity="0.65" />
      <circle cx="116" cy="104" r="18" className="ca-fill-surface" />
      <circle cx="116" cy="104" r="12" className="ca-fill-accent" />
      <path d="M 109 99 A 9 9 0 0 1 117 95" className="ca-stroke-white" strokeOpacity="0.65" />

      <circle cx="80" cy="108" r="11" className="ca-fill-surface" />
      <circle cx="80" cy="108" r="4" className="ca-fill-accent" stroke="none" />
      <path d="M 72 92 Q 80 82 88 92" className="ca-stroke-accent ca-wave" />
      <path d="M 67 85 Q 80 69 93 85" className="ca-stroke-accent ca-wave ca-wave--2" />

      <Sparkle x={22} y={36} s={0.6} soft />
      <Sparkle x={142} y={34} s={0.5} />
    </>
  ),

  tripwire: (
    <>
      <rect x="26" y="48" width="13" height="56" rx="5" className="ca-fill-surface" />
      <rect x="18" y="102" width="29" height="9" rx="4.5" className="ca-fill-accent" stroke="none" />
      <circle cx="32.5" cy="62" r="3.2" className="ca-fill-red" stroke="none" />
      <rect x="121" y="48" width="13" height="56" rx="5" className="ca-fill-surface" />
      <rect x="113" y="102" width="29" height="9" rx="4.5" className="ca-fill-accent" stroke="none" />
      <circle cx="127.5" cy="62" r="3.2" className="ca-fill-accent" stroke="none" />

      <path d="M 40 62 H 121" className="ca-stroke-red ca-beam" strokeWidth="2.6" />

      <rect x="69" y="24" width="15" height="46" rx="7.5" className="ca-fill-surface" />
      <rect x="53" y="18" width="13" height="19" rx="6.5" className="ca-fill-surface" />
      <rect x="57" y="7" width="43" height="27" rx="13" className="ca-fill-surface" />
      <path d="M 76.5 38 V 58" strokeWidth="1.8" opacity="0.5" />
      <path d="M 62 52 L 67 47 M 95 52 L 90 47" className="ca-stroke-accent" />

      <circle cx="62" cy="112" r="10.5" className="ca-fill-soft" />
      <path d="M 53.5 112 q 2.1 -4 4.2 0 t 4.2 0 t 4.2 0 t 4.2 0" className="ca-stroke-accent" strokeWidth="2" />
      <path d="M 58 122 C 56 127 54 129 52 132 M 66 122 C 68 127 70 129 72 132" />

      <g className="ca-target">
        <path d="M 92 112 A 6 6 0 0 1 104 112 L 104 116 H 92 Z" className="ca-fill-red" />
        <path d="M 95 109.5 Q 97 106.5 101 106.5" className="ca-stroke-white" strokeOpacity="0.7" />
      </g>
      <path d="M 96 116 V 130 M 100 116 V 130" />
      <path d="M 108 104 L 113 100 M 107 117 L 113 119 M 88 104 L 84 100" />

      <Sparkle x={24} y={30} s={0.6} soft />
      <Sparkle x={144} y={30} s={0.55} />
    </>
  ),

  vault: (
    <>
      <rect x="26" y="98" width="76" height="18" rx="6" className="ca-fill-wash" />
      <path d="M 34 104 L 40 110 M 46 104 L 52 110" className="ca-stroke-soft" strokeWidth="2" />

      <rect x="44" y="76" width="40" height="26" rx="6" className="ca-fill-surface" />
      <rect x="40" y="82" width="5" height="9" rx="2" className="ca-fill-soft" />
      <rect x="83" y="82" width="5" height="9" rx="2" className="ca-fill-soft" />

      <g transform="rotate(16 64 78)">
        <rect x="59" y="22" width="10" height="58" rx="5" className="ca-fill-soft" />
        <path d="M 59 34 H 69 M 59 66 H 69" className="ca-stroke-accent" strokeWidth="2" />
        <circle cx="64" cy="28" r="2.2" className="ca-fill-accent" stroke="none" />
      </g>
      <circle cx="64" cy="78" r="8" className="ca-fill-soft" />
      <circle cx="64" cy="78" r="2.6" className="ca-fill-accent" stroke="none" />

      <path d="M 24 36 Q 31 42 24 48" className="ca-stroke-accent ca-wave" />
      <path d="M 15 30 Q 26 42 15 54" className="ca-stroke-accent ca-wave ca-wave--2" />
      <path d="M 33 45 Q 38 49 33 53" className="ca-stroke-accent" />

      <circle cx="126" cy="34" r="13" className="ca-fill-soft" />
      <circle cx="126" cy="31" r="3.3" className="ca-fill-accent" stroke="none" />
      <path d="M 124.4 33 L 127.6 33 L 129 41 L 123 41 Z" className="ca-fill-accent" stroke="none" />

      <g className="ca-target">
        <path d="M 88 90 A 6 6 0 0 1 100 90 L 100 94 H 88 Z" className="ca-fill-green" />
      </g>
      <path d="M 92 94 V 98 M 96 94 V 98" />
      <Sparkle x={22} y={22} s={0.55} soft />
    </>
  ),

  theremin: (
    <>
      <rect x="64" y="6" width="9" height="28" rx="4.5" className="ca-fill-surface" />
      <rect x="75" y="2" width="9" height="32" rx="4.5" className="ca-fill-surface" />
      <rect x="86" y="8" width="9" height="26" rx="4.5" className="ca-fill-surface" />
      <rect x="97" y="16" width="9" height="20" rx="4.5" className="ca-fill-surface" />
      <rect x="46" y="24" width="14" height="30" rx="7" transform="rotate(-28 53 39)" className="ca-fill-surface" />
      <rect x="54" y="24" width="50" height="32" rx="14" className="ca-fill-surface" />
      <path d="M 62 62 H 72 M 88 62 H 98" className="ca-stroke-accent" />

      <circle cx="76" cy="96" r="26" className="ca-fill-soft ca-glow" fillOpacity="0.5" stroke="none" />
      <circle cx="76" cy="96" r="15" className="ca-fill-surface" />
      <path d="M 65 96 q 2.75 -5 5.5 0 t 5.5 0 t 5.5 0 t 5.5 0" className="ca-stroke-accent" strokeWidth="2" />
      <path d="M 70 110 C 68 118 66 122 62 128 M 82 110 C 84 118 86 122 90 128" />
      <rect x="54" y="128" width="44" height="7" rx="3.5" className="ca-fill-accent" stroke="none" />

      <path d="M 102 82 Q 112 96 102 110" className="ca-stroke-accent ca-wave" strokeWidth="2.6" />
      <path d="M 110 74 Q 126 96 110 118" className="ca-stroke-accent ca-wave ca-wave--2" strokeWidth="2.6" />

      <g className="ca-stroke-accent">
        <circle cx="28" cy="48" r="4" className="ca-fill-accent" stroke="none" />
        <path d="M 32 48 V 30 C 36 31 39 34 38 39" />
      </g>
      <g className="ca-stroke-accent">
        <circle cx="42" cy="28" r="3.4" className="ca-fill-accent" stroke="none" />
        <path d="M 45.4 28 V 14" />
      </g>

      <circle cx="132" cy="112" r="10" className="ca-fill-surface" />
      <circle cx="132" cy="112" r="3.4" className="ca-fill-accent" stroke="none" />
      <path d="M 124 103 Q 129 96 134 103" className="ca-stroke-accent ca-wave" strokeWidth="2.2" />
    </>
  ),

  arcade: (
    <>
      <path d="M 34 46 H 124" className="ca-stroke-soft" strokeWidth="3" strokeDasharray="1 7" />
      <circle cx="34" cy="46" r="8" className="ca-fill-wash" />
      <circle cx="64" cy="46" r="8" className="ca-fill-wash" />
      <circle cx="94" cy="46" r="13" className="ca-fill-green ca-glow" fillOpacity="0.25" stroke="none" />
      <g className="ca-target">
        <circle cx="94" cy="46" r="8" className="ca-fill-green" />
        <circle cx="91.5" cy="43.5" r="1.6" className="ca-fill-white" fillOpacity="0.6" stroke="none" />
      </g>
      <circle cx="124" cy="46" r="8" className="ca-fill-wash" />

      <path d="M 36 68 Q 79 82 122 68" className="ca-stroke-accent" />
      <path d="M 42 62 L 33 68 L 43 73" className="ca-stroke-accent" />
      <path d="M 116 62 L 125 68 L 115 73" className="ca-stroke-accent" />

      <circle cx="46" cy="104" r="17" className="ca-fill-surface" />
      <circle cx="46" cy="104" r="11" className="ca-fill-accent" />
      <path d="M 39 99 A 8 8 0 0 1 47 95" className="ca-stroke-white" strokeOpacity="0.65" />

      <path d="M 130 88 V 126" />
      <path d="M 130 88 L 149 95 L 130 102 Z" className="ca-fill-soft" />
      <circle cx="102" cy="106" r="2.6" className="ca-fill-accent" stroke="none" />
      <circle cx="114" cy="116" r="2.2" className="ca-fill-yellow" stroke="none" />
      <Sparkle x={22} y={26} s={0.6} soft />
    </>
  ),

  remix: (
    <>
      <circle cx="26" cy="34" r="9" className="ca-fill-surface" />
      <circle cx="26" cy="34" r="5" className="ca-fill-accent" stroke="none" />

      <circle cx="24" cy="64" r="8.5" className="ca-fill-soft" />
      <path d="M 17 64 q 1.75 -3.5 3.5 0 t 3.5 0 t 3.5 0 t 3.5 0" className="ca-stroke-accent" strokeWidth="1.8" />

      <rect x="40" y="16" width="22" height="16" rx="4" className="ca-fill-surface" />
      <path d="M 51 22 L 58 15" />
      <circle cx="51" cy="22" r="2.4" className="ca-fill-soft" stroke="none" />

      <path d="M 22 104 V 118 M 32 104 V 118" />
      <path d="M 16 100 A 6 6 0 0 1 28 100 L 28 104 H 16 Z" className="ca-fill-red" />

      <circle cx="47" cy="92" r="8" className="ca-fill-surface" />
      <circle cx="47" cy="92" r="2.8" className="ca-fill-accent" stroke="none" />

      <path d="M 62 54 C 72 54 78 62 86 66" className="ca-stroke-accent" />
      <path d="M 80 58 L 89 68 L 78 69" className="ca-stroke-accent" />
      <path d="M 58 84 C 68 84 76 82 86 79" className="ca-stroke-accent" />
      <path d="M 79 71 L 89 79 L 79 84" className="ca-stroke-accent" />

      <rect x="92" y="56" width="48" height="48" rx="8" className="ca-fill-wash" />
      <rect x="108" y="51" width="16" height="10" rx="3" className="ca-fill-soft" />
      <path d="M 134 56 V 42" />
      <path d="M 134 42 L 146 46 L 134 50 Z" className="ca-fill-accent" />
      <circle cx="105" cy="74" r="4.5" className="ca-fill-accent" stroke="none" />
      <circle cx="125" cy="74" r="3.6" className="ca-fill-red" stroke="none" />
      <path d="M 102 92 H 130" strokeDasharray="1 6" strokeWidth="2.4" />

      <path d="M 118 5 V 9 M 107 9 L 110 12 M 129 9 L 126 12" strokeWidth="2.2" />
      <circle cx="118" cy="24" r="9" className="ca-fill-soft" />
      <path d="M 114 25 Q 118 20 122 25" className="ca-stroke-accent" strokeWidth="2" />
      <rect x="114" y="32" width="8" height="5" rx="2" className="ca-fill-surface" />

      <Sparkle x={148} y={24} s={0.55} />
    </>
  ),

  demo: (
    <>
      <g transform="rotate(-5 48 42)">
        <rect x="26" y="24" width="46" height="34" rx="7" className="ca-fill-surface" />
        <path d="M 44 34 L 55 41 L 44 48 Z" className="ca-fill-accent" />
      </g>

      <path d="M 118 54 L 111 72 M 132 54 L 139 72" className="ca-stroke-accent" strokeWidth="5" />
      <circle cx="125" cy="40" r="14" className="ca-fill-soft" />
      <circle cx="125" cy="40" r="8" className="ca-fill-accent" stroke="none" />
      <path
        d="M 125 34.5 L 126.8 38.4 L 131 38.9 L 127.9 41.8 L 128.7 46 L 125 43.9 L 121.3 46 L 122.1 41.8 L 119 38.9 L 123.2 38.4 Z"
        className="ca-fill-accent"
        stroke="none"
      />

      <ellipse cx="80" cy="128" rx="48" ry="5" className="ca-fill-soft" fillOpacity="0.4" stroke="none" />
      <path d="M 38 97 V 124 M 122 97 V 124" strokeWidth="3.2" />
      <rect x="22" y="86" width="116" height="11" rx="5.5" className="ca-fill-accent" stroke="none" />

      <rect x="42" y="62" width="48" height="24" rx="5" className="ca-fill-surface" />
      <rect x="55" y="69" width="16" height="10" rx="2.5" className="ca-fill-accent" stroke="none" />
      <circle cx="80" cy="70" r="3.6" className="ca-fill-red" stroke="none" />
      <path d="M 48 62 V 57 M 54 62 V 57 M 60 62 V 57" strokeWidth="2.2" />
      <path d="M 90 74 C 96 74 98 66 104 61" className="ca-stroke-accent" />
      <circle cx="104" cy="59" r="2.6" className="ca-fill-accent" stroke="none" />

      <rect x="92" y="18" width="5" height="9" rx="2" className="ca-fill-accent" stroke="none" transform="rotate(25 94 22)" />
      <circle cx="104" cy="34" r="2.4" className="ca-fill-yellow" stroke="none" />
      <circle cx="148" cy="30" r="2.6" className="ca-fill-red" stroke="none" />
      <rect x="11" y="60" width="8" height="4" rx="2" className="ca-fill-accent" stroke="none" transform="rotate(-30 15 62)" />
      <circle cx="146" cy="82" r="2.2" className="ca-fill-accent" stroke="none" />
      <circle cx="71" cy="16" r="2" className="ca-fill-soft" stroke="none" />
    </>
  ),

  capstone: (
    <>
      <ellipse cx="80" cy="128" rx="54" ry="4.5" className="ca-fill-soft" fillOpacity="0.4" stroke="none" />

      <path d="M 39 34 H 73 V 48 C 73 62 65 70 56 72 C 47 70 39 62 39 48 Z" className="ca-fill-soft" />
      <path d="M 39 39 C 28 39 28 55 40 56" />
      <path d="M 73 39 C 84 39 84 55 72 56" />
      <path d="M 46 42 V 50" className="ca-stroke-white" strokeOpacity="0.6" />
      <path
        d="M 56 43 L 58.8 48.8 L 65 49.5 L 60.4 53.8 L 61.6 60 L 56 56.9 L 50.4 60 L 51.6 53.8 L 47 49.5 L 53.2 48.8 Z"
        className="ca-fill-accent"
        stroke="none"
      />
      <path d="M 56 72 V 84" />
      <rect x="41" y="84" width="30" height="8" rx="3.5" className="ca-fill-accent" stroke="none" />
      <path d="M 50 92 L 42 108 L 49 104 L 53 110 L 55 92 Z" className="ca-fill-accent" strokeWidth="2.2" />
      <path d="M 58 92 L 66 108 L 59 104 L 55 110 L 56 92 Z" className="ca-fill-soft" strokeWidth="2.2" />

      <g transform="rotate(6 116 74)">
        <rect x="96" y="44" width="46" height="60" rx="7" className="ca-fill-surface" />
        <path d="M 104 58 H 134 M 104 66 H 128 M 104 74 H 122" className="ca-stroke-accent" strokeWidth="2.4" />
        <circle cx="128" cy="86" r="7.5" className="ca-fill-yellow" />
        <circle cx="128" cy="86" r="3" className="ca-fill-accent" stroke="none" />
        <path d="M 124 93 L 121 104 M 132 93 L 135 104" className="ca-stroke-accent" strokeWidth="2.4" />
      </g>

      <circle cx="24" cy="24" r="3.2" className="ca-fill-accent" stroke="none" />
      <circle cx="88" cy="18" r="2.6" className="ca-fill-yellow" stroke="none" />
      <circle cx="150" cy="26" r="2.6" className="ca-fill-red" stroke="none" />
      <rect x="20" y="64" width="8" height="4" rx="2" className="ca-fill-accent" stroke="none" transform="rotate(28 24 66)" />
      <circle cx="148" cy="116" r="2.4" className="ca-fill-accent" stroke="none" />
      <circle cx="74" cy="120" r="2.2" className="ca-fill-red" stroke="none" />
      <Sparkle x={94} y={30} s={0.55} soft />
    </>
  ),
}

export function WeekArt({ art, className = '' }) {
  const body = WEEK_ART[art]
  if (!body) return null
  return (
    <svg
      viewBox="0 0 160 140"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={cx('ca-week-art', className)}
    >
      <path
        d="M 22 66 C 18 32 48 14 82 16 C 118 18 144 38 142 72 C 140 104 112 124 78 124 C 44 124 26 102 22 66 Z"
        className="ca-fill-soft"
        fillOpacity="0.28"
        stroke="none"
      />
      <g strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="currentColor" strokeWidth="2.4">
        {body}
      </g>
    </svg>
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
