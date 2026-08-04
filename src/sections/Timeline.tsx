import { Icon, type IconName } from '@/components/Icon'
import { education, workExperience, type TimelineEntry } from '@/data/experience'
import { strings } from '@/data/strings'
import { useLang } from '@/i18n/lang'
import type { Text } from '@/i18n/lang'

function Entry({ entry, last }: { entry: TimelineEntry; last: boolean }) {
  const { t } = useLang()

  return (
    <li className={`relative pl-[58px] ${last ? 'pb-0' : 'pb-10'}`}>
      {!last && (
        <span className="absolute top-2.5 -bottom-0.5 left-6.5 w-0.5 bg-linear-[180deg,rgba(205,155,99,.55),rgba(205,155,99,.1)]" />
      )}
      <span
        className={`absolute top-1 left-[17px] grid size-5 place-items-center rounded-full border-2 bg-brand-900 ${
          entry.current
            ? 'border-brand-50 shadow-[0_0_0_4px_rgba(226,187,132,.14),0_0_18px_rgba(226,187,132,.45)]'
            : 'border-brand-100/40'
        }`}
      >
        <span
          className={`size-[7px] rounded-full ${entry.current ? 'bg-brand-50' : 'bg-transparent'}`}
        />
      </span>

      <div className="flex flex-wrap items-start justify-between gap-4.5">
        <div className="min-w-0">
          <h3 className="font-display m-0 text-[clamp(19px,2vw,23px)] font-bold tracking-[-.015em] text-white">
            {t(entry.role)}
          </h3>
          <div className="mt-1.5 text-[15px] font-medium text-brand-ink">{entry.org}</div>
        </div>
        <span
          className={`font-mono flex-none rounded-[10px] border bg-white/5 px-3.5 py-[7px] text-[12.5px] tracking-[.02em] whitespace-nowrap ${
            entry.current ? 'border-brand-50/35 text-brand-50' : 'border-brand-100/18 text-brand-ink'
          }`}
        >
          {t(entry.date)}
        </span>
      </div>

      <p className="mt-4 max-w-[660px] text-[15px] leading-[1.7] text-white/50">{t(entry.desc)}</p>
    </li>
  )
}

type PanelProps = {
  id: string
  icon: IconName
  title: Text
  sub: Text
  entries: TimelineEntry[]
  className?: string
}

/** Panel gelap dengan grid halus dan glow — dipakai Experience & Education. */
function TimelinePanel({ id, icon, title, sub, entries, className = '' }: PanelProps) {
  const { t } = useLang()

  return (
    <section id={id} className={`px-gutter mx-auto max-w-[1200px] ${className}`}>
      <div
        data-reveal
        className="shadow-panel relative overflow-hidden rounded-[32px] border border-brand-100/16 px-[clamp(22px,4vw,56px)] py-[clamp(36px,5vw,60px)] [background:radial-gradient(120%_90%_at_50%_-18%,#3A2515_0%,#1C140C_60%)]"
      >
        <div className="pointer-events-none absolute top-[-32%] left-[52%] h-[82%] w-[72%] -translate-x-1/2 blur-[64px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(205,155,99,.3),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(205,155,99,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(205,155,99,.055)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_82%_72%_at_50%_26%,#000,transparent_86%)]" />

        <div className="relative z-1">
          <div className="flex items-center gap-4">
            <span className="grid size-[54px] flex-none place-items-center rounded-2xl border border-brand-100/30 bg-brand-100/12 text-brand-50">
              <Icon name={icon} size={22} />
            </span>
            <h2 className="font-display m-0 text-[clamp(30px,4.4vw,52px)] leading-none font-bold tracking-[-.03em] text-white">
              {t(title)}
            </h2>
          </div>

          <p className="mt-5 mb-11.5 max-w-[620px] text-base leading-[1.65] text-white/55 min-[560px]:pl-[70px]">
            {t(sub)}
          </p>

          <ol className="m-0 flex list-none flex-col p-0">
            {entries.map((entry, i) => (
              <Entry key={entry.org + t(entry.date)} entry={entry} last={i === entries.length - 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <TimelinePanel
      id="experience"
      icon="briefcase"
      title={strings.experienceTitle}
      sub={strings.experienceSub}
      entries={workExperience}
      className="py-15"
    />
  )
}

export function Education() {
  return (
    <TimelinePanel
      id="education"
      icon="cap"
      title={strings.eduTitle}
      sub={strings.eduSub}
      entries={education}
      className="pt-5 pb-15"
    />
  )
}
