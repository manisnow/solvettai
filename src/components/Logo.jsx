/**
 * SolvettaiLogo – சொல் வேட்டை SVG logo
 *
 * A 3×3 word-search grid with the middle row highlighted
 * (ச · ொ · ல்) and a magnifying glass in the bottom-right,
 * on an orange gradient background.
 */
import React from 'react'

export default function SolvettaiLogo({ size = 72 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="சொல் வேட்டை"
    >
      <defs>
        <linearGradient id="sv-bg" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#e85d04" />
          <stop offset="100%" stopColor="#f77f00" />
        </linearGradient>
        {/* Shine overlay */}
        <linearGradient id="sv-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.00" />
        </linearGradient>
      </defs>

      {/* ── Background ── */}
      <rect width="72" height="72" rx="16" fill="url(#sv-bg)" />
      <rect width="72" height="36" rx="16" fill="url(#sv-shine)" />

      {/* ── 3×3 grid ─────────────────────────────────────────────
          tile size 17×17, gap 4px → col starts: 5, 26, 47
          row starts: 5, 26, 47 (fits inside 72px)             */}

      {/* Row 0 – dim */}
      <rect x="5"  y="5"  width="17" height="17" rx="4" fill="rgba(255,255,255,0.18)" />
      <rect x="26" y="5"  width="17" height="17" rx="4" fill="rgba(255,255,255,0.18)" />
      <rect x="47" y="5"  width="17" height="17" rx="4" fill="rgba(255,255,255,0.18)" />

      {/* Row 1 – highlighted (found word) */}
      <rect x="5"  y="26" width="17" height="17" rx="4" fill="rgba(255,255,255,0.92)" />
      <rect x="26" y="26" width="17" height="17" rx="4" fill="rgba(255,255,255,0.92)" />
      <rect x="47" y="26" width="17" height="17" rx="4" fill="rgba(255,255,255,0.92)" />

      {/* Row 2 – dim */}
      <rect x="5"  y="47" width="17" height="17" rx="4" fill="rgba(255,255,255,0.18)" />
      <rect x="26" y="47" width="17" height="17" rx="4" fill="rgba(255,255,255,0.18)" />
      {/* bottom-right left intentionally empty for magnifier */}

      {/* ── Tamil letters ───────────────────────────────────────── */}

      {/* Highlighted row: ச  ொ  ல் */}
      <text x="13.5" y="34.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="12" fontWeight="900" fill="#e85d04">ச</text>
      <text x="34.5" y="34.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="12" fontWeight="900" fill="#e85d04">ொ</text>
      <text x="55.5" y="34.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="11" fontWeight="900" fill="#e85d04">ல்</text>

      {/* Dim rows: scattered Tamil letters */}
      <text x="13.5" y="13.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.70)">க</text>
      <text x="34.5" y="13.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.70)">வ</text>
      <text x="55.5" y="13.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.70)">ட</text>

      <text x="13.5" y="55.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.70)">ம</text>
      <text x="34.5" y="55.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="Noto Sans Tamil, Latha, serif"
            fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.70)">ப</text>

      {/* ── Magnifying glass (bottom-right) ─────────────────────── */}
      <circle cx="56" cy="56" r="9"
              fill="rgba(255,255,255,0.18)"
              stroke="rgba(255,255,255,0.92)" strokeWidth="3" />
      <line x1="62.4" y1="62.4" x2="68" y2="68"
            stroke="rgba(255,255,255,0.92)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}
