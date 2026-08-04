import type { ReactNode } from 'react'
import { useLang } from '@/i18n/lang'
import type { Text } from '@/i18n/lang'

/** Label kecil huruf kapital di atas judul seksi. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-[13px] font-semibold tracking-[.14em] text-brand-400 uppercase">
      {children}
    </span>
  )
}

/** Varian eyebrow dengan bullet gradien — dipakai di seksi angka & testimoni. */
export function EyebrowDot({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono inline-flex items-center gap-[9px] text-xs tracking-[.2em] text-brand-400 uppercase">
      <span className="bg-brand-gradient size-1.5 rounded-[2px]" />
      {children}
    </span>
  )
}

type SectionHeadingProps = {
  eyebrow: Text
  title: Text
  helper?: Text
  className?: string
}

export function SectionHeading({ eyebrow, title, helper, className = '' }: SectionHeadingProps) {
  const { t } = useLang()
  return (
    <div data-reveal className={className}>
      <Eyebrow>{t(eyebrow)}</Eyebrow>
      <h2 className="font-display mt-3.5 text-[clamp(30px,4vw,50px)] font-bold tracking-[-.025em] text-ink">
        {t(title)}
      </h2>
      {helper && <p className="mt-3.5 text-base leading-[1.65] text-muted-soft">{t(helper)}</p>}
    </div>
  )
}
