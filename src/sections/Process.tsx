import { Icon } from '@/components/Icon'
import { SectionHeading } from '@/components/SectionHeading'
import { processSteps, stepLabel } from '@/data/services'
import { strings } from '@/data/strings'
import { useAutoRotate } from '@/hooks/useAutoRotate'
import { useLang } from '@/i18n/lang'

/**
 * Timeline 6 langkah yang berjalan otomatis tiap 3.2 detik dan berhenti saat
 * kursor menyentuh area timeline. Garis progres di belakang node hanya tampil
 * pada layar ≥760px, tempat keenam node berbaris dalam satu baris.
 */
export function Process() {
  const { t } = useLang()
  const { index: active, setIndex, hoverProps } = useAutoRotate(processSteps.length, 3200)

  // Node pertama & terakhir ada di tengah kolom 1/6 dan 6/6 → 8.33% dari tepi.
  const fill = (active / (processSteps.length - 1)) * 83.34

  return (
    <section className="px-gutter mx-auto max-w-[1320px] py-[70px]">
      <SectionHeading eyebrow={strings.procEyebrow} title={strings.procTitle} className="mb-11" />

      <div className="relative" {...hoverProps}>
        <div className="hidden min-[760px]:block" aria-hidden="true">
          <div className="absolute top-8 right-[8.33%] left-[8.33%] h-[3px] rounded-sm bg-black/8" />
          <div
            className="bg-brand-gradient absolute top-8 left-[8.33%] h-[3px] rounded-sm transition-[width] duration-800 ease-(--ease-out-quint)"
            style={{ width: `${fill}%` }}
          />
        </div>

        <ol className="relative grid list-none grid-cols-3 gap-x-3 gap-y-[30px] p-0 min-[760px]:grid-cols-6 min-[760px]:gap-3">
          {processSteps.map((step, i) => {
            const open = i === active
            const done = i < active

            return (
              <li key={step.num} data-reveal className="px-1 text-center">
                <button
                  type="button"
                  onMouseEnter={() => setIndex(i)}
                  onFocus={() => setIndex(i)}
                  onClick={() => setIndex(i)}
                  aria-current={open ? 'step' : undefined}
                  className="w-full cursor-pointer border-none bg-transparent p-0 text-center"
                >
                  <span
                    className={[
                      'font-display relative z-1 mx-auto grid size-16 place-items-center rounded-full text-base font-bold',
                      'transition-all duration-600 ease-(--ease-out-quint)',
                      open
                        ? 'bg-brand-gradient scale-[1.06] border-2 border-transparent text-white shadow-[0_12px_28px_rgba(138,90,46,.4)]'
                        : done
                          ? 'border-2 border-brand-400 bg-white text-brand-400 shadow-[0_6px_16px_rgba(138,90,46,.12)]'
                          : 'border-[1.5px] border-black/12 bg-white text-faint',
                    ].join(' ')}
                  >
                    {done ? (
                      <Icon name="check" size={19} strokeWidth={2.2} />
                    ) : open ? (
                      <Icon name={step.icon} size={19} />
                    ) : (
                      step.num
                    )}
                  </span>

                  <span
                    className={`font-display mt-4 block text-[15px] font-medium tracking-[-.01em] transition-colors duration-500 ${
                      open ? 'text-ink' : done ? 'text-ink-soft' : 'text-muted-soft'
                    }`}
                  >
                    {step.title}
                  </span>
                  <span
                    className={`font-display mt-1 block text-[11px] font-medium tracking-[.12em] transition-colors duration-500 ${
                      open ? 'text-brand-400' : 'text-faint-soft'
                    }`}
                  >
                    {t(stepLabel(step.num))}
                  </span>

                  <span
                    className={[
                      'mx-auto block max-w-[220px] overflow-hidden text-[12.5px] leading-[1.55] text-muted',
                      'transition-[opacity,max-height,margin-top] duration-600',
                      open ? 'mt-3 max-h-[120px] opacity-100 delay-150' : 'mt-0 max-h-0 opacity-0 delay-0',
                    ].join(' ')}
                  >
                    {t(step.desc)}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
