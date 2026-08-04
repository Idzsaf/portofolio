/**
 * Path SVG untuk seluruh ikon, disimpan sebagai peta bernama supaya file data
 * bisa merujuk ikon lewat string (`icon: 'search'`) dan tetap type-safe.
 *
 * Dipisah dari `Icon.tsx` agar file komponen hanya mengekspor komponen — syarat
 * agar React Fast Refresh bekerja.
 */
export const iconPaths = {
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 18l-6-6 6-6" />,
  close: <path d="M18 6L6 18M6 6l12 12" />,
  check: <path d="M20 6L9 17l-5-5" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  download: <path d="M12 3v12M8 11l4 4 4-4M5 21h14" />,
  print: (
    <>
      <path d="M6 9V3h12v6M6 18H4a2 2 0 01-2-2v-4a2 2 0 012-2h16a2 2 0 012 2v4a2 2 0 01-2 2h-2" />
      <rect x="6" y="14" width="12" height="7" rx="1" />
    </>
  ),
  externalLink: <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />,

  // ── Socials ──────────────────────────────────────────────────────────────
  dribbble: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5 6c3.5 3.5 9 5 15 4M3.5 13c5-1 10 .5 13 4.5M9 3.5c3 4 4.5 10 4 17" />
    </>
  ),
  behance: (
    <>
      <path d="M2 7h5.5c1.7 0 3 1 3 2.6 0 1-.5 1.7-1.3 2.1 1.1.3 1.8 1.2 1.8 2.5 0 1.8-1.4 2.8-3.4 2.8H2z" />
      <path d="M15 13.5c0-2 1.4-3.5 3.5-3.5s3.5 1.5 3.5 3.6c0 .3 0 .5-.1.6h-5c.1 1 .8 1.6 1.7 1.6.7 0 1.2-.3 1.5-.8" />
      <path d="M15.5 7.5h4" />
    </>
  ),
  linkedin: (
    <>
      <rect x="2" y="9" width="4" height="12" />
      <path d="M4 4a2 2 0 100 4 2 2 0 000-4z" />
      <path d="M10 9h3.5v1.7a3.8 3.8 0 013.4-1.9c2.6 0 4.1 1.7 4.1 4.7V21h-4v-5.9c0-1.4-.5-2.4-1.8-2.4-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V21h-4z" />
    </>
  ),

  // ── Process ──────────────────────────────────────────────────────────────
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </>
  ),
  clipboardCheck: (
    <>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </>
  ),
  bulb: <path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0012 2z" />,
  pen: (
    <>
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.6 7.6" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M22 11.1V12a10 10 0 11-5.9-9.1" />
      <path d="M22 4L12 14.01l-3-3" />
    </>
  ),
  grid: (
    <>
      <path d="M16 16h5v5" />
      <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z" />
    </>
  ),

  // ── Services ─────────────────────────────────────────────────────────────
  layers: (
    <>
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </>
  ),
  browser: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 4.5v4.5" />
    </>
  ),
  searchPlus: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3M8.5 11h5M11 8.5v5" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 14l3-3 3 3 5-6" />
    </>
  ),
  star: <path d="M12 2l2.4 6.9H22l-6 4.4 2.3 7-6.3-4.5L5.7 20l2.3-7-6-4.4h7.6z" />,

  // ── Timeline & case study ────────────────────────────────────────────────
  briefcase: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
    </>
  ),
  cap: (
    <>
      <path d="M22 10L12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
    </>
  ),
  doc: (
    <>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6M9 15h6M9 11h3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
    </>
  ),
  badge: (
    <>
      <path d="M20 7h-4V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2H4a1 1 0 00-1 1v11a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1z" />
      <path d="M10 7h4" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </>
  ),
  chartUp: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-5 3 3 5-7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V6l8-3z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </>
  ),
} as const

export type IconName = keyof typeof iconPaths
