import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { Visual } from '@/components/Visual'
import { Footer } from '@/sections/Contact'
import { getNextProject, getProject, isProjectId, type CaseDetail, type Project } from '@/data/projects'
import { site } from '@/data/site'
import { strings } from '@/data/strings'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useReveal } from '@/hooks/useReveal'
import { useLang } from '@/i18n/lang'
import type { Text } from '@/i18n/lang'

// ── Potongan tata letak ────────────────────────────────────────────────────

function Block({ title, children }: { title: Text; children: ReactNode }) {
  const { t } = useLang()
  return (
    <section data-reveal>
      <div className="mb-4.5 flex items-center gap-3">
        <span className="font-display text-[13px] font-medium tracking-[.08em] text-brand-400">
          {t(title)}
        </span>
        <span className="h-px flex-1 bg-black/10" />
      </div>
      {children}
    </section>
  )
}

function MetaCell({ label, value }: { label: Text; value: ReactNode }) {
  const { t } = useLang()
  return (
    <div className="bg-white p-5.5">
      <div className="text-[11px] tracking-[.1em] text-brand-400 uppercase">{t(label)}</div>
      <div className="font-display mt-2 text-[15.5px] leading-[1.45] font-medium text-ink">{value}</div>
    </div>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-black/9 bg-bg px-3.5 py-2 text-[13px] font-medium text-ink-soft">
      {children}
    </span>
  )
}

// ── Halaman ────────────────────────────────────────────────────────────────

function CaseStudyView({ project }: { project: Project }) {
  const { t, lang } = useLang()
  const [variantIndex, setVariantIndex] = useState(0)

  const variants = project.variants
  const activeVariant = variants?.[variantIndex]
  const detail: CaseDetail = activeVariant?.data ?? project.detail
  const next = getNextProject(project.id)

  useDocumentMeta(`${t(detail.name)} — ${site.name}`, t(detail.desc))
  useReveal([lang, project.id, variantIndex])

  // Mulai dari atas setiap kali pindah proyek.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setVariantIndex(0)
  }, [project.id])

  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-0 [background:radial-gradient(1100px_600px_at_82%_-8%,rgba(138,90,46,.08),transparent_60%)]" />

      <div className="relative z-1">
        {/* Header ringkas — halaman ini tidak butuh navigasi seksi. */}
        <nav className="px-gutter sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-black/6 bg-bg/85 py-3.5 backdrop-blur-[20px]">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={site.logo} alt="" className="block h-8 w-auto" />
            <span className="font-display text-lg font-bold tracking-[-.02em] text-ink">
              {site.shortName}
            </span>
          </Link>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-brand-400"
          >
            <Icon name="arrowLeft" size={15} strokeWidth={2.2} />
            {t(strings.csBack)}
          </Link>
        </nav>

        <main className="px-gutter mx-auto max-w-[1120px] pt-12 pb-16">
          {/* ── Judul & ringkasan ───────────────────────────────────────── */}
          <header data-reveal>
            <div className="mb-4 flex flex-wrap gap-2.5">
              <Chip>{t(project.category)}</Chip>
              <Chip>{detail.date}</Chip>
              <Chip>{t(detail.type)}</Chip>
            </div>

            <h1 className="font-display m-0 text-[clamp(34px,5vw,56px)] leading-[1.05] font-bold tracking-[-.03em] text-ink">
              {t(detail.name)}
            </h1>
            <p className="mt-4 max-w-[680px] text-[17px] leading-[1.65] text-muted">{t(detail.desc)}</p>
          </header>

          <div
            data-reveal
            className="mt-8 overflow-hidden rounded-[26px] border border-black/8"
            style={{ background: project.thumb }}
          >
            {detail.hero ? (
              <img
                src={detail.hero}
                alt={t(detail.name)}
                className={`aspect-[16/9] w-full ${
                  detail.heroFit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />
            ) : (
              <div className="aspect-[16/9] w-full" />
            )}
          </div>

          {/* ── Tab varian daerah (khusus proyek pemerintahan) ──────────── */}
          {variants && (
            <div
              data-reveal
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label={t(strings.csEyebrow)}
            >
              {variants.map((variant, i) => {
                const selected = i === variantIndex
                return (
                  <button
                    key={variant.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setVariantIndex(i)}
                    className={`cursor-pointer rounded-2xl border px-4.5 py-2.5 text-left transition-colors ${
                      selected
                        ? 'border-transparent bg-ink text-white'
                        : 'border-black/9 bg-white text-ink hover:border-brand-400/40'
                    }`}
                  >
                    <span className="font-display block text-sm font-bold tracking-[-.01em]">
                      {t(variant.label)}
                    </span>
                    <span className="block text-[11.5px] opacity-72">{t(variant.sub)}</span>
                  </button>
                )
              })}
            </div>
          )}

          <div className="mt-14 flex flex-col gap-13">
            {/* ── Strip metadata ────────────────────────────────────────── */}
            <div
              data-reveal
              className="grid gap-px overflow-hidden rounded-[20px] border border-black/8 bg-black/8 [grid-template-columns:repeat(auto-fit,minmax(190px,1fr))]"
            >
              <MetaCell label={strings.csClient} value={t(detail.client)} />
              <MetaCell label={strings.csRole} value={project.role} />
              <MetaCell label={strings.csYear} value={detail.date} />
              {detail.platform && <MetaCell label={strings.csPlatform} value={t(detail.platform)} />}
            </div>

            {/* ── Ringkasan ─────────────────────────────────────────────── */}
            <Block title={strings.csOverview}>
              <p className="m-0 max-w-[760px] text-base leading-[1.75] text-ink-soft">
                {t(detail.overview)}
              </p>
            </Block>

            {/* ── Masalah & tujuan ──────────────────────────────────────── */}
            <div data-reveal className="grid gap-5 min-[720px]:grid-cols-2">
              <div className="rounded-[20px] border border-brand-400/15 bg-brand-400/5 p-7">
                <h2 className="font-display m-0 mb-4 text-lg font-medium text-brand-400">
                  {t(strings.csProblem)}
                </h2>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {detail.problem.map((item) => (
                    <li key={t(item)} className="flex gap-2.5 text-sm leading-[1.55] text-ink-soft">
                      <span aria-hidden="true" className="text-brand-400">
                        —
                      </span>
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] border border-brand-100/16 bg-brand-100/5 p-7">
                <h2 className="font-display m-0 mb-4 text-lg font-medium text-brand-400">
                  {t(strings.csGoals)}
                </h2>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {detail.objective.map((item) => (
                    <li key={t(item)} className="flex gap-2.5 text-sm leading-[1.55] text-ink-soft">
                      <Icon
                        name="check"
                        size={15}
                        strokeWidth={2.4}
                        className="mt-[3px] flex-none text-brand-100"
                      />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── Pengguna ──────────────────────────────────────────────── */}
            {detail.users && (
              <Block title={strings.csUsers}>
                <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
                  {detail.users.map((user) => (
                    <div
                      key={t(user.role)}
                      className="flex gap-3.5 rounded-2xl border border-black/8 bg-white p-5 shadow-[0_2px_6px_rgba(58,40,24,.04)]"
                    >
                      <span
                        className="grid size-10 flex-none place-items-center rounded-xl"
                        style={{ background: user.tint, color: user.ink }}
                      >
                        <Icon name={user.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-base font-bold tracking-[-.01em] text-ink">
                            {t(user.role)}
                          </span>
                          <span
                            className="rounded-full px-2.5 py-[3px] text-[11px] font-semibold tracking-[.04em] uppercase"
                            style={{ background: user.tint, color: user.ink }}
                          >
                            {t(user.side)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">{t(user.desc)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Block>
            )}

            {/* ── Design system ─────────────────────────────────────────── */}
            {detail.palette && detail.colors && (
              <Block title={strings.csSystem}>
                {detail.designSystem && (
                  <p className="mb-5 max-w-[680px] text-[15px] leading-[1.7] text-muted">
                    {t(detail.designSystem)}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4.5 rounded-[20px] border border-black/8 bg-white p-6">
                  <div
                    className="font-display grid size-16 place-items-center rounded-[18px] text-[26px] font-bold text-white"
                    style={{ background: project.color }}
                  >
                    Aa
                  </div>
                  <div>
                    <div className="font-display text-[19px] font-bold tracking-[-.01em] text-ink">
                      {project.typo}
                    </div>
                    <div className="mt-1 text-[13.5px] text-muted-soft">{t(strings.csTypeNote)}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="font-display text-[19px] font-bold tracking-[-.01em] text-ink">
                      {project.color}
                    </div>
                    <div className="mt-1 text-[13.5px] text-muted-soft">{t(strings.csPrimaryNote)}</div>
                  </div>
                </div>

                <div className="mt-3.5 flex overflow-hidden rounded-2xl border border-black/8">
                  {detail.palette.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="grid h-16 flex-1 place-items-center text-[11px] font-semibold"
                      style={{
                        background: swatch.hex,
                        // Angka 50–300 berlatar terang, sisanya gelap.
                        color: Number(swatch.name) <= 300 ? '#00564C' : 'rgba(255,255,255,.9)',
                      }}
                    >
                      {swatch.name}
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]">
                  {detail.colors.map((color) => (
                    <div
                      key={color.hex}
                      className="flex items-start gap-3.5 rounded-2xl border border-black/8 bg-white p-4"
                    >
                      <span
                        className="size-9 flex-none rounded-[10px] border border-black/8"
                        style={{ background: color.hex }}
                      />
                      <div>
                        <div className="font-display text-sm font-bold text-ink">
                          {t(color.name)} <span className="font-normal text-muted-soft">{color.hex}</span>
                        </div>
                        <div className="mt-1 text-[12.5px] leading-[1.5] text-muted-soft">
                          {t(color.use)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Block>
            )}

            {/* ── Naratif proses ────────────────────────────────────────── */}
            {detail.sections.map((section) => (
              <section key={section.tag + t(section.title)} data-reveal>
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-display text-[13px] font-medium tracking-[.08em] text-brand-400">
                    {section.tag}
                  </span>
                  <span className="h-px flex-1 bg-black/10" />
                </div>
                <h2 className="font-display m-0 mb-3 text-2xl font-medium tracking-[-.02em] text-ink">
                  {t(section.title)}
                </h2>
                <p className="m-0 mb-5 max-w-[680px] text-[15px] leading-[1.7] text-muted">
                  {t(section.body)}
                </p>
                <Visual label={t(section.label)} />
              </section>
            ))}

            {/* ── Fitur utama ───────────────────────────────────────────── */}
            <Block title={strings.csFeatures}>
              <ul className="m-0 grid list-none gap-3 p-0 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
                {detail.features.map((feature) => (
                  <li
                    key={t(feature)}
                    className="flex gap-3 rounded-[18px] border border-brand-400/14 bg-linear-[168deg,#ffffff,#FBF6EE] p-5"
                  >
                    <Icon
                      name="check"
                      size={17}
                      strokeWidth={2.6}
                      className="mt-0.5 flex-none text-brand-100"
                    />
                    <span className="text-sm leading-[1.6] text-ink-soft">{t(feature)}</span>
                  </li>
                ))}
              </ul>
            </Block>

            {/* ── Tools & teknologi ─────────────────────────────────────── */}
            {detail.tech && (
              <Block title={strings.csTech}>
                <div className="flex flex-wrap gap-2.5">
                  {detail.tech.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </Block>
            )}

            {/* ── Hasil ─────────────────────────────────────────────────── */}
            <Block title={strings.csResult}>
              {detail.outcomeNote && (
                <p className="m-0 mb-6 max-w-[760px] text-base leading-[1.75] text-ink-soft">
                  {t(detail.outcomeNote)}
                </p>
              )}
              <dl className="m-0 grid grid-cols-1 border-y border-black/12 min-[560px]:grid-cols-3">
                {detail.outcome.map((item) => (
                  <div
                    key={item.value + t(item.label)}
                    className="border-l border-black/8 px-6 py-6.5 first:border-l-0"
                  >
                    <dd className="font-display m-0 text-[clamp(26px,3.2vw,36px)] leading-none font-bold tracking-[-.02em] text-ink">
                      {item.value}
                    </dd>
                    <dt className="font-display mt-2.5 text-sm font-medium text-ink-soft">
                      {t(item.label)}
                    </dt>
                    {item.note && (
                      <dd className="m-0 mt-1.5 text-[13px] leading-[1.55] text-muted-soft">
                        {t(item.note)}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </Block>

            {/* ── Dokumentasi visual ────────────────────────────────────── */}
            {detail.docs && (
              <Block title={strings.csDocs}>
                <div className="grid gap-5 min-[700px]:grid-cols-2">
                  {detail.docs.map((doc) => (
                    <div key={t(doc.title)}>
                      <Visual
                        src={doc.img}
                        label={t(doc.title)}
                        fit={doc.fit}
                        background={doc.bg}
                        aspect="aspect-[16/9]"
                        className="shadow-card rounded-[22px]"
                      />
                      <div className="font-display mt-3 text-[15px] font-bold text-ink">
                        {t(doc.title)}
                      </div>
                      <div className="mt-1 text-[13px] leading-[1.55] text-muted-soft">{t(doc.note)}</div>
                    </div>
                  ))}
                </div>
              </Block>
            )}
          </div>

          {/* ── Navigasi antar proyek ──────────────────────────────────── */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4.5 border-t border-black/10 pt-8">
            <Link
              to="/#work"
              className="inline-flex items-center gap-2.5 text-[15px] font-medium text-ink hover:text-brand-400"
            >
              <Icon name="arrowLeft" size={16} strokeWidth={2.2} />
              {t(strings.csBack)}
            </Link>

            <Link
              to={`/case/${next.id}`}
              className="inline-flex items-center gap-3.5 rounded-full bg-ink py-2 pr-2 pl-6 text-[15px] font-medium text-white hover:text-white"
            >
              <span className="flex flex-col text-right leading-[1.15]">
                <span className="text-[11px] text-white/60">{t(strings.csNext)}</span>
                <span>{next.name}</span>
              </span>
              <span className="bg-brand-gradient grid size-10 place-items-center rounded-full">
                <Icon name="arrowRight" size={16} strokeWidth={2.4} />
              </span>
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default function CaseStudy() {
  const { id } = useParams<{ id: string }>()
  if (!isProjectId(id)) return <Navigate to="/" replace />

  // `key` memaksa remount saat pindah proyek supaya state tab varian ikut reset.
  return <CaseStudyView key={id} project={getProject(id)} />
}
