import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { education, workExperience } from '@/data/experience'
import {
  industriesDetail,
  resumeLanguages,
  resumeProfile,
  resumeToolChips,
} from '@/data/industries'
import { expertise, site } from '@/data/site'
import { strings } from '@/data/strings'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useLang } from '@/i18n/lang'
import type { Text } from '@/i18n/lang'

function Heading({ children }: { children: Text }) {
  const { t } = useLang()
  return (
    <h2 className="font-display mt-7 mb-3 border-b border-black/10 pb-1.5 text-[13px] font-bold tracking-[.14em] text-ink uppercase print:mt-5">
      {t(children)}
    </h2>
  )
}

/**
 * Versi cetak dari portofolio. Layout-nya satu kolom lebar A4 dengan aturan
 * `@media print` sehingga tombol aksi hilang dan margin menyesuaikan halaman.
 */
export default function Resume() {
  const { t } = useLang()
  useDocumentMeta(`${t(strings.resumeTitle)} — ${site.name}`, t(resumeProfile))

  return (
    <div className="min-h-screen bg-[#EDE6DB] py-7 print:bg-white print:py-0">
      <div className="px-gutter mx-auto mb-5 flex max-w-[820px] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-brand-400">
          <Icon name="arrowLeft" size={15} strokeWidth={2.2} />
          {t(strings.resumeBack)}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-none bg-ink px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,.2)]"
        >
          <Icon name="print" size={15} strokeWidth={2} />
          {t(strings.resumePrint)}
        </button>
      </div>

      <article className="mx-auto max-w-[820px] rounded-md bg-white px-[clamp(24px,6vw,60px)] py-14 text-[#2A1E12] shadow-[0_10px_40px_rgba(0,0,0,.12)] print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        {/* ── Kepala ────────────────────────────────────────────────────── */}
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-[#2A1E12] pb-5.5">
          <div>
            <h1 className="font-display m-0 text-[34px] font-bold tracking-[-.02em]">{site.name}</h1>
            <p className="mt-1.5 text-[15px] font-semibold tracking-[.01em] text-brand-400">
              {site.role} · Product Designer
            </p>
          </div>
          <div className="text-[12.5px] leading-[1.9] text-[#4A4034] sm:text-right">
            <a href={`mailto:${site.email}`} className="text-[#4A4034]">
              {site.email}
            </a>
            <br />
            <a href={site.linkedin} className="text-[#4A4034]">
              LinkedIn
            </a>{' '}
            ·{' '}
            <a href={site.dribbble} className="text-[#4A4034]">
              Dribbble
            </a>{' '}
            ·{' '}
            <a href={site.behance} className="text-[#4A4034]">
              Behance
            </a>
          </div>
        </header>

        {/* ── Profil ────────────────────────────────────────────────────── */}
        <Heading>{strings.resumeProfile}</Heading>
        <p className="m-0 text-[13.5px] leading-[1.7]">{t(resumeProfile)}</p>

        {/* ── Pengalaman ────────────────────────────────────────────────── */}
        <Heading>{strings.resumeExperience}</Heading>
        <div className="flex flex-col gap-4">
          {workExperience.map((job) => (
            <div key={job.org + t(job.date)} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-[14.5px] font-bold">
                  {t(job.role)} <span className="font-normal text-[#7A6E5E]">· {job.org}</span>
                </span>
                <span className="font-mono text-[12px] text-[#7A6E5E]">{t(job.date)}</span>
              </div>
              <p className="mt-1 text-[13px] leading-[1.65] text-[#4A4034]">{t(job.desc)}</p>
            </div>
          ))}
        </div>

        {/* ── Pendidikan ────────────────────────────────────────────────── */}
        <Heading>{strings.resumeEducation}</Heading>
        <div className="flex flex-col gap-3">
          {education.map((item) => (
            <div key={item.org} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-display text-[14.5px] font-bold">
                  {t(item.role)} <span className="font-normal text-[#7A6E5E]">· {item.org}</span>
                </span>
                <span className="font-mono text-[12px] text-[#7A6E5E]">{t(item.date)}</span>
              </div>
              <p className="mt-1 text-[13px] leading-[1.65] text-[#4A4034]">{t(item.desc)}</p>
            </div>
          ))}
        </div>

        {/* ── Industri & proyek ─────────────────────────────────────────── */}
        <Heading>{strings.resumeIndustries}</Heading>
        <div className="flex flex-col gap-2">
          {industriesDetail.map((industry) => (
            <p key={t(industry.title)} className="m-0 text-[12.5px] leading-[1.6] break-inside-avoid">
              <span className="font-semibold text-[#2A1E12]">{t(industry.title)} · </span>
              <span className="text-[#6B5F51]">{industry.projects.join('; ')}.</span>
            </p>
          ))}
        </div>

        {/* ── Keahlian ──────────────────────────────────────────────────── */}
        <Heading>{strings.resumeSkills}</Heading>
        <div className="flex flex-col gap-2">
          {expertise.map((group) => (
            <p key={group.title} className="m-0 text-[13px] leading-[1.65]">
              <span className="font-semibold">{group.title}: </span>
              <span className="text-[#4A4034]">{group.skills.join(', ')}</span>
            </p>
          ))}
        </div>

        <Heading>{strings.resumeTools}</Heading>
        <div className="flex flex-wrap gap-1.5">
          {resumeToolChips.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-black/10 bg-[#F7F3EC] px-2.5 py-1 text-[11.5px] font-medium"
            >
              {tool}
            </span>
          ))}
        </div>

        <Heading>{strings.navAbout}</Heading>
        <p className="m-0 text-[13px] leading-[1.65]">{t(resumeLanguages)}</p>
      </article>
    </div>
  )
}
