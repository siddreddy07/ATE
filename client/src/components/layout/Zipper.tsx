import { useState } from "react"

import { BRAND } from "@/brand"
import { BrandLetters } from "@/components/layout/BrandLetters"

// A real-looking zip over a huge wordmark. It starts open; drag the slider (or use the arrow keys) to zip it shut.
export function Zipper() {
  const [at, setAt] = useState(96) // where the slider sits, in percent of the width
  const gap = Math.min(at * 0.55, 46) // how far the two sides have parted at the left edge, in percent of the height
  // Each side runs straight from the left edge and then pinches sharply into the slider, the way a zip does.
  const side = (s: 1 | -1, out = 0) => `M0 ${50 - s * (gap + out)} L${at * 0.84} ${50 - s * (gap * 0.76 + out)} L${at} ${50 - s * out} L100 ${50 - s * out}`
  const sides = [1, -1] as const

  return (
    <div className="relative h-[clamp(120px,24vw,210px)] lg:h-[clamp(170px,40vw,500px)] select-none">
      <p aria-hidden className="absolute inset-0 grid place-content-center pr-[6%] text-[15vw] leading-none lg:text-[22vw] uppercase min-[1600px]:text-[350px]">
        <BrandLetters text={BRAND.name} className="inline-block font-brand" />
      </p>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-hidden">
        {sides.map((s) => (
          <path key={s} d={`${side(s)} V${s === 1 ? 0 : 100} H0 Z`} className="fill-[#181818]" />
        ))}
        {sides.map((s) => (
          <g key={s} fill="none">
            {/* Tape, its stitching, then the metal teeth. The two sides' teeth are offset so they mesh when closed. */}
            <path d={side(s, 3)} vectorEffect="non-scaling-stroke" className="stroke-neutral-800" strokeWidth="22" />
            <path d={side(s, 6)} vectorEffect="non-scaling-stroke" className="stroke-brand" strokeWidth="1.5" strokeDasharray="7 5" />
            <path d={side(s, 0.8)} vectorEffect="non-scaling-stroke" className="stroke-neutral-300" strokeWidth="9" strokeDasharray="4 5" strokeDashoffset={s === 1 ? 0 : 4.5} />
          </g>
        ))}
      </svg>

      <input
        type="range"
        min={4}
        max={96}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label="Zip or unzip the footer"
        className="peer absolute inset-x-0 top-1/2 z-10 h-24 w-full -translate-y-1/2 cursor-grab touch-pan-y opacity-0 active:cursor-grabbing"
      />
      {/* The slider and its pull, drawn where the hidden range input's thumb is. */}
      <span aria-hidden style={{ left: `clamp(1.75rem, ${at}%, 100% - 1.75rem)` }} className="pointer-events-none absolute top-1/2 h-0 w-0 peer-focus-visible:[&>svg]:drop-shadow-[0_0_6px_white]">
        <svg viewBox="0 0 56 120" className="absolute -top-3.5 -left-5 w-10 overflow-visible lg:-top-5 lg:-left-7 lg:w-14 drop-shadow-[0_8px_10px_rgb(0_0_0/0.6)]">
          <defs>
            <linearGradient id="zip-metal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.55" stopColor="#b5b5b5" />
              <stop offset="1" stopColor="#6e6e6e" />
            </linearGradient>
          </defs>
          {/* Body: wide where the two sides come in, narrow where they leave joined. */}
          <path d="M4 2 H18 L46 11 Q52 13 52 20 T46 29 L18 38 H4 Q0 38 0 33 V7 Q0 2 4 2 Z" fill="url(#zip-metal)" />
          <rect x="18" y="14" width="18" height="12" rx="6" fill="#4a4a4a" />
          {/* Pull tab hanging from the loop, with its hole. */}
          <path d="M22 20 Q27 17 32 20 L33 44 H21 Z" fill="url(#zip-metal)" />
          <path fillRule="evenodd" fill="url(#zip-metal)" d="M17 40 H37 Q42 40 43 46 L47 104 Q48 116 36 116 H18 Q6 116 7 104 L11 46 Q12 40 17 40 Z M27 90 a9 11 0 1 0 0.1 0 Z" />
          <text x="27" y="72" textAnchor="middle" className="fill-brand text-[15px] font-bold uppercase">
            {at > 50 ? "zip" : "open"}
          </text>
        </svg>
      </span>
    </div>
  )
}
