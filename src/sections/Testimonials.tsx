import { QuoteMark } from '@/components/Icon'
import { testimonials } from '@/data/experience'
import { strings } from '@/data/strings'
import { useAutoRotate } from '@/hooks/useAutoRotate'
import { useLang } from '@/i18n/lang'

/**
 * Jarak antar kartu dari titik tengah, dalam persen lebar kartu. Kartu ke-n di
 * kiri/kanan digeser `rel * OFFSET` sehingga membentuk tumpukan 3D.
 */
const OFFSET = 66

export function Testimonials() {
  const { t } = useLang()
  const total = testimonials.length
  const { index: active, setIndex, hoverProps } = useAutoRotate(total, 2300)

  return (
    <section className="px-gutter relative overflow-hidden pt-24 pb-20">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-55 [background-image:radial-gradient(rgba(138,90,46,.16)_1.3px,transparent_1.6px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_72%_62%_at_50%_44%,#000,transparent_80%)]" />

      <div className="relative z-1 mx-auto max-w-[1320px]">
        <div data-reveal className="mx-auto max-w-[720px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-[7px] text-[13px] font-semibold text-ink shadow-[0_4px_14px_rgba(58,40,24,.05)]">
            <span className="bg-brand-gradient size-[7px] rounded-[2px]" />
            {t(strings.tEyebrow)}
          </span>
          <h2 className="font-display mt-5.5 text-[clamp(32px,4.6vw,58px)] leading-[1.02] font-bold tracking-[-.03em] text-ink">
            {t(strings.tTitle1)} <span className="text-faint">{t(strings.tTitle2)}</span>
          </h2>
          <p className="mx-auto mt-4.5 max-w-[540px] text-base leading-[1.65] text-muted-soft">
            {t(strings.tSub)}
          </p>
        </div>

        <div
          className="relative mt-11 h-[360px] min-[760px]:h-[300px]"
          aria-live="polite"
          {...hoverProps}
        >
          {testimonials.map((item, i) => {
            // Jarak melingkar terpendek dari kartu aktif: −2 … +2.
            let rel = i - active
            if (rel > total / 2) rel -= total
            if (rel < -total / 2) rel += total

            const distance = Math.abs(rel)
            const isCenter = rel === 0
            const scale = isCenter ? 1 : distance === 1 ? 0.84 : 0.7
            const opacity = isCenter ? 1 : distance === 1 ? 0.45 : 0
            const reachable = distance <= 1

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(i)}
                tabIndex={reachable ? 0 : -1}
                aria-hidden={reachable ? undefined : 'true'}
                className="absolute top-0 left-1/2 h-full w-[min(430px,88vw)] cursor-pointer border-none bg-transparent p-0 text-left transition-[transform,opacity] duration-[750ms] ease-(--ease-out-quint) will-change-transform"
                style={{
                  transform: `translateX(${-50 + rel * OFFSET}%) scale(${scale})`,
                  opacity,
                  zIndex: 5 - distance,
                  pointerEvents: reachable ? 'auto' : 'none',
                }}
              >
                <div
                  className={[
                    'relative flex h-full flex-col rounded-[22px] border p-6.5 px-7',
                    'transition-[background,box-shadow,border-color] duration-500',
                    isCenter
                      ? 'border-brand-400/16 bg-linear-[168deg,#ffffff_0%,#FBF6EE_100%] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_2px_6px_rgba(58,40,24,.06),0_20px_44px_rgba(58,40,24,.14)]'
                      : 'border-black/5 bg-white/55 shadow-[0_8px_22px_rgba(58,40,24,.05)]',
                  ].join(' ')}
                >
                  <QuoteMark className="absolute top-5 right-5" />
                  <p className="m-0 mb-5 flex-1 text-[15px] leading-[1.65] text-ink-soft">
                    {t(item.quote)}
                  </p>
                  <div className="font-display text-base font-bold tracking-[-.01em] text-ink">
                    {item.name}
                  </div>
                  <div className="mt-[3px] text-[13px] text-muted-soft">{t(item.role)}</div>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-11 flex items-start justify-center gap-4.5">
          {testimonials.map((item, i) => {
            const isActive = i === active
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={item.name}
                aria-pressed={isActive}
                className="relative flex cursor-pointer items-center justify-center border-none bg-transparent p-0"
              >
                <span
                  className={`pointer-events-none absolute bottom-[calc(100%+14px)] left-1/2 -translate-x-1/2 rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_rgba(58,40,24,.28)] transition-[opacity,transform] duration-400 ${
                    isActive ? 'translate-y-0 opacity-100' : 'translate-y-[5px] opacity-0'
                  }`}
                >
                  {item.name}
                </span>
                <span
                  className={`font-display grid size-13 place-items-center rounded-full text-base font-bold text-white transition-[transform,opacity,box-shadow] duration-500 ease-(--ease-out-quint) ${
                    isActive
                      ? 'scale-[1.14] shadow-[0_0_0_3px_var(--color-bg),0_0_0_5px_#9A6634,0_10px_22px_rgba(138,90,46,.35)]'
                      : 'scale-100 opacity-50 saturate-[.55]'
                  }`}
                  style={{ background: item.bg }}
                >
                  {item.initials}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
