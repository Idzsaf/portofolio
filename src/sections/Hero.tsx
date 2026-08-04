import { Icon } from '@/components/Icon'
import { site, socials } from '@/data/site'
import { strings } from '@/data/strings'
import { testimonials } from '@/data/experience'
import { useLang } from '@/i18n/lang'
import { useMagnetic } from '@/hooks/useMagnetic'

const heroAvatars = testimonials.slice(0, 3)

function AvailabilityDot() {
  return (
    <span className="relative inline-block size-[9px]">
      <span className="absolute inset-0 rounded-full bg-[#22c55e]" />
      <span className="animate-dot-pulse absolute inset-0 rounded-full bg-[#22c55e]" />
    </span>
  )
}

export function Hero() {
  const { t } = useLang()
  const connect = useMagnetic()

  return (
    <header
      id="top"
      className="px-gutter mx-auto flex min-h-screen max-w-[1400px] items-center pt-[140px] pb-15"
    >
      <div className="grid w-full items-center gap-[clamp(28px,3.4vw,52px)] min-[700px]:grid-cols-2 min-[1000px]:grid-cols-[.95fr_1.12fr_.78fr]">
        {/* ── Kiri: nama & ajakan ─────────────────────────────────────── */}
        <div>
          <p data-reveal className="mb-2.5 text-[clamp(20px,2.2vw,26px)] tracking-[-.01em] text-ink-soft">
            {t(strings.heroHi)}
          </p>
          <h1
            data-reveal
            className="font-display m-0 text-[clamp(48px,6.4vw,94px)] leading-[.92] font-bold tracking-[-.035em]"
          >
            <span className="block text-ink">Maruf Idhar</span>
            <span className="block text-faint">Safawi</span>
          </h1>
          <p
            data-reveal
            className="mt-7 max-w-[400px] text-[clamp(15px,1.4vw,17px)] leading-[1.65] text-muted"
          >
            {t(strings.heroDesc)}
          </p>

          <div data-reveal className="mt-9 flex flex-wrap items-center gap-5">
            <a
              {...connect}
              href="#contact"
              className="bg-brand-gradient shadow-glow inline-flex items-center gap-3.5 rounded-full py-2 pr-2 pl-[26px] text-[15.5px] font-medium text-white hover:text-white"
            >
              {t(strings.heroConnect)}
              <span className="grid size-[42px] place-items-center rounded-full bg-white">
                <Icon name="arrowRight" size={16} strokeWidth={2.4} className="text-ink" />
              </span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-ink hover:text-brand-400"
            >
              {t(strings.heroViewWork)}
              <Icon name="arrowRight" size={15} strokeWidth={2.2} />
            </a>
          </div>
        </div>

        {/* ── Tengah: kartu portrait ──────────────────────────────────── */}
        <div data-reveal className="relative">
          <div className="animate-glow-pulse absolute inset-[-8%_-4%_-4%_-4%] z-0 blur-[40px] [background:radial-gradient(60%_55%_at_50%_35%,rgba(138,90,46,.14),transparent_70%),radial-gradient(50%_50%_at_75%_85%,rgba(205,155,99,.12),transparent_70%)]" />

          <div className="shadow-portrait relative z-1 rounded-[30px] border border-black/6 bg-white p-3.5">
            <div className="relative aspect-[864/1247] w-full overflow-hidden rounded-[22px] bg-placeholder">
              <img
                src={site.portrait}
                alt={t(strings.heroPortraitAlt)}
                className="absolute inset-0 size-full object-cover"
                // Portrait adalah LCP element — jangan di-lazy-load.
                fetchPriority="high"
              />

              <div className="absolute top-5 right-4 z-2 flex flex-col gap-[11px]">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    aria-label={s.name}
                    className="hover:bg-brand-gradient grid size-11 place-items-center rounded-full border border-black/6 bg-white/82 text-ink-soft shadow-[0_6px_16px_rgba(58,40,24,.12)] backdrop-blur-[10px] transition-colors hover:border-transparent hover:text-white"
                  >
                    <Icon name={s.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 pt-4 pb-1.5">
              <AvailabilityDot />
              <span className="text-[14.5px] font-medium text-ink">{t(strings.heroAvailable)}</span>
            </div>
          </div>
        </div>

        {/* ── Kanan: ringkasan sosial-proof ───────────────────────────── */}
        <div
          data-reveal
          className="flex flex-col gap-[30px] max-[999px]:col-span-full min-[700px]:max-[999px]:mt-4"
        >
          <div className="flex gap-3.5">
            <span className="w-0.5 flex-none rounded-sm bg-linear-[180deg,#9A6634,#CD9B63]" />
            <p className="text-[15px] leading-[1.4] font-medium text-ink-soft">{t(strings.rightBadge)}</p>
          </div>

          <h2 className="font-display m-0 text-[clamp(34px,3.6vw,58px)] leading-[.95] font-bold tracking-[-.03em]">
            <span className="block text-faint">{strings.rightTitle1}</span>
            <span className="block text-ink">{strings.rightTitle2}</span>
          </h2>

          <div>
            <div className="mb-4 flex items-center">
              {heroAvatars.map((a) => (
                <span
                  key={a.initials}
                  className="font-display -ml-3 grid size-11 place-items-center rounded-full border-[3px] border-bg text-[15px] font-medium text-white"
                  style={{ background: a.bg }}
                >
                  {a.initials}
                </span>
              ))}
              <span className="font-display -ml-3 grid size-11 place-items-center rounded-full border-[3px] border-bg bg-ink text-[13px] font-medium text-white">
                {strings.rightStatNum}
              </span>
            </div>
            <p className="text-[15px] leading-[1.5] text-muted">
              <span className="font-display text-lg font-bold text-ink">{strings.rightStatNum}</span>{' '}
              {t(strings.rightStatLabel)}
            </p>
            <p className="font-display mt-2 text-[17px] font-medium text-ink">{t(strings.rightTrust)}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
