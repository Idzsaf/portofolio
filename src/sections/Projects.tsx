import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { Eyebrow } from '@/components/SectionHeading'
import { projects } from '@/data/projects'
import { strings } from '@/data/strings'
import { useLang } from '@/i18n/lang'

export function Projects() {
  const { t } = useLang()

  return (
    <section id="work" className="px-gutter mx-auto max-w-[1320px] py-20">
      <div data-reveal className="mb-11 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>{t(strings.projEyebrow)}</Eyebrow>
          <h2 className="font-display mt-3.5 text-[clamp(30px,4vw,50px)] font-bold tracking-[-.025em] text-ink">
            {t(strings.projTitle)}
          </h2>
        </div>
        <p className="max-w-[340px] text-sm leading-[1.6] text-muted-soft">{t(strings.projHelper)}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 min-[760px]:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            data-reveal
            className="shadow-card hover:shadow-card-hover relative overflow-hidden rounded-[26px] border border-black/7 bg-white transition-[transform,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1.5"
          >
            <div className="relative aspect-[16/10] overflow-hidden" style={{ background: project.thumb }}>
              {project.thumbImage && (
                <img
                  src={project.thumbImage}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-contain"
                />
              )}
              <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-black/6 bg-white/85 px-3 py-1.5 text-[11.5px] font-medium text-ink backdrop-blur-[10px]">
                {t(project.category)}
              </span>
              <span className="pointer-events-none absolute top-4 right-4 rounded-full border border-black/6 bg-white/85 px-3 py-1.5 text-[11.5px] font-medium text-muted backdrop-blur-[10px]">
                {project.year}
              </span>
            </div>

            <div className="px-6.5 py-6 transition-colors hover:bg-black/[.015]">
              <h3 className="font-display m-0 text-[22px] font-medium tracking-[-.015em] text-ink">
                {/* Link menutupi seluruh kartu supaya area kliknya lebar,
                    tapi teksnya tetap satu tautan yang bermakna. */}
                <Link to={`/case/${project.id}`} className="text-ink after:absolute after:inset-0 hover:text-ink">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2.5 text-sm leading-[1.6] text-muted">{t(project.description)}</p>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12.5px] text-faint">
                  {t(strings.lblRole)} · {project.role}
                </span>
                <span className="inline-flex items-center gap-[7px] text-[13px] font-medium text-brand-400">
                  {t(strings.lblViewCase)}
                  <Icon name="arrowRight" size={14} strokeWidth={2.2} />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
