import { useState } from 'react'
import { Icon } from '@/components/Icon'
import { SectionHeading } from '@/components/SectionHeading'
import { services } from '@/data/services'
import { strings } from '@/data/strings'
import { useLang } from '@/i18n/lang'

/**
 * Akordeon horizontal: kartu aktif melebar (flex 3.2) dan menampilkan
 * deskripsi, kartu lain menyusut dengan judul vertikal.
 *
 * Di layar sempit (<860px) susunannya menjadi vertikal dan semua kartu terbuka,
 * karena akordeon horizontal tidak terbaca pada lebar tersebut.
 */
export function Services() {
  const { t } = useLang()
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="px-gutter mx-auto max-w-[1320px] py-[70px]">
      <SectionHeading
        eyebrow={strings.servEyebrow}
        title={strings.servTitle}
        helper={strings.servHelper}
        className="mb-11 max-w-[640px]"
      />

      <div className="flex flex-col gap-3 min-[860px]:h-[250px] min-[860px]:max-w-[1040px] min-[860px]:flex-row">
        {services.map((service, i) => {
          const open = i === active

          return (
            <button
              key={service.num}
              type="button"
              data-reveal
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-expanded={open}
              className={[
                'relative min-w-0 cursor-pointer overflow-hidden rounded-[20px] border text-left',
                'transition-[flex,background,box-shadow,border-color] duration-[800ms] ease-(--ease-out-quint)',
                'min-[860px]:[transition-duration:1s]',
                open
                  ? 'border-brand-400/20 bg-linear-[165deg,#ffffff,#F6EEE1] shadow-[0_18px_46px_rgba(138,90,46,.13)] min-[860px]:flex-[3.2_1_0]'
                  : 'border-black/8 bg-white shadow-[0_2px_6px_rgba(0,0,0,.04)] min-[860px]:flex-[1_1_0]',
              ].join(' ')}
            >
              <div className="relative z-1 flex h-full flex-col justify-between p-5.5">
                <div className="flex items-center justify-between">
                  <div
                    className={[
                      'grid size-[42px] flex-none place-items-center rounded-xl border transition-all duration-700',
                      open
                        ? 'bg-brand-gradient border-transparent text-white shadow-[0_8px_20px_rgba(138,90,46,.3)]'
                        : 'border-brand-400/14 bg-linear-[135deg,rgba(138,90,46,.1),rgba(205,155,99,.08)] text-brand-400',
                    ].join(' ')}
                  >
                    <Icon name={service.icon} />
                  </div>
                  <span
                    className={`font-display text-sm font-medium tracking-[.06em] text-brand-400/40 transition-opacity duration-600 ${
                      open ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {service.num}
                  </span>
                </div>

                <div
                  className={[
                    'transition-[opacity,transform] duration-700 ease-(--ease-out-quint)',
                    'max-[859px]:opacity-100! max-[859px]:translate-y-0!',
                    open
                      ? 'translate-y-0 opacity-100 delay-200'
                      : 'pointer-events-none translate-y-3.5 opacity-0 delay-0',
                  ].join(' ')}
                >
                  <h3 className="font-display m-0 mb-2 text-[19px] font-medium tracking-[-.01em] whitespace-nowrap text-ink">
                    {t(service.title)}
                  </h3>
                  <p className="m-0 max-w-[280px] text-[13px] leading-[1.6] text-muted">
                    {t(service.desc)}
                  </p>
                </div>
              </div>

              {/* Judul vertikal hanya relevan saat kartu menyusut di layar lebar. */}
              <div
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute inset-x-0 top-[78px] bottom-5.5 z-1 hidden items-center justify-center',
                  'font-display text-[15px] font-medium tracking-[.02em] whitespace-nowrap text-muted',
                  '[writing-mode:vertical-rl] [transform:rotate(180deg)]',
                  'transition-opacity duration-500 min-[860px]:flex',
                  open ? 'opacity-0 delay-0' : 'opacity-100 delay-[250ms]',
                ].join(' ')}
              >
                {t(service.title)}
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
