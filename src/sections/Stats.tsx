import { EyebrowDot } from '@/components/SectionHeading'
import { stats } from '@/data/site'
import { strings } from '@/data/strings'
import { useLang } from '@/i18n/lang'

export function Stats() {
  const { t } = useLang()

  return (
    <section className="px-gutter mx-auto max-w-[1320px] pt-12 pb-6">
      <div
        data-reveal
        className="grid items-start gap-[clamp(28px,5vw,64px)] min-[860px]:grid-cols-[.34fr_1fr]"
      >
        <div>
          <EyebrowDot>{t(strings.numEyebrow)}</EyebrowDot>
        </div>

        <div>
          <h2 className="font-display m-0 max-w-[780px] text-[clamp(30px,3.9vw,52px)] leading-[1.06] font-bold tracking-[-.03em] text-ink">
            {t(strings.numTitle)}
          </h2>
          <p className="mt-5.5 max-w-[640px] text-base leading-[1.7] text-muted">{t(strings.numDesc)}</p>

          <dl className="mt-[clamp(38px,4vw,56px)] grid grid-cols-2 gap-[clamp(20px,3vw,40px)] min-[560px]:grid-cols-5">
            {stats.map((stat) => (
              <div key={stat.value + t(stat.label)}>
                <dt className="sr-only">{t(stat.label)}</dt>
                <dd className="m-0">
                  <span className="font-display text-brand-gradient block text-[clamp(34px,3.6vw,54px)] leading-none font-bold tracking-[-.02em]">
                    {stat.value}
                  </span>
                  <span className="mt-[11px] block text-[13px] leading-[1.45] text-muted-soft">
                    {t(stat.label)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
