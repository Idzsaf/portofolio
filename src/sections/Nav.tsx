import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { navLinks, site } from '@/data/site'
import { strings } from '@/data/strings'
import { useLang } from '@/i18n/lang'
import { useMagnetic } from '@/hooks/useMagnetic'

function LangSwitch() {
  const { lang, setLang } = useLang()
  const base =
    'cursor-pointer rounded-full border-none px-3.5 py-1.5 text-xs font-semibold tracking-[.02em] transition-all duration-300'
  return (
    <div
      className="flex gap-0.5 rounded-full border border-black/7 bg-black/5 p-[3px]"
      role="group"
      aria-label="Language"
    >
      {(['id', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`${base} ${lang === code ? 'bg-ink text-white' : 'bg-transparent text-muted-soft'}`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

/**
 * Header tetap di atas halaman.
 *
 * Blueprint hanya menyembunyikan tautan navigasi di bawah 1040px tanpa
 * penggantinya. Di sini ditambahkan menu hamburger agar navigasi tetap bisa
 * dipakai di layar kecil.
 */
export function Nav() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const cta = useMagnetic()

  // Kunci scroll body selama menu mobile terbuka.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <nav className="px-gutter fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 border-b border-black/6 bg-bg/72 py-3.5 backdrop-blur-[20px] backdrop-saturate-[180%]">
      <Link to="/" className="flex flex-none items-center gap-[11px]">
        <img src={site.logo} alt="" className="block h-[34px] w-auto" />
        <span className="font-display text-xl font-bold tracking-[-.02em] text-ink">
          {site.shortName}
        </span>
      </Link>

      <div className="hidden items-center gap-[34px] min-[1040px]:flex">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[15px] font-medium text-muted transition-colors hover:text-ink"
          >
            {t(link.label)}
          </a>
        ))}
      </div>

      <div className="flex flex-none items-center gap-3">
        <LangSwitch />

        <a
          {...cta}
          href="#contact"
          className="hidden items-center gap-3 rounded-full bg-ink py-[7px] pr-[7px] pl-5 text-sm font-medium text-white hover:text-white sm:inline-flex"
        >
          {t(strings.navCta)}
          <span className="bg-brand-gradient grid size-[34px] place-items-center rounded-full">
            <Icon name="arrowRight" size={15} strokeWidth={2.4} className="text-white" />
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={t(open ? strings.navMenuClose : strings.navMenuOpen)}
          className="grid size-10 cursor-pointer place-items-center rounded-full border border-black/8 bg-white text-ink min-[1040px]:hidden"
        >
          {open ? (
            <Icon name="close" size={18} strokeWidth={2.2} />
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Panel mobile. `absolute top-full` diukur dari nav itu sendiri, jadi
          tinggi header tidak perlu di-hardcode kalau padding/logo berubah. */}
      {open && (
        <div className="px-gutter absolute inset-x-0 top-full z-30 flex max-h-[calc(100dvh-100%)] flex-col gap-1 overflow-y-auto border-t border-black/6 bg-bg/97 py-6 backdrop-blur-xl min-[1040px]:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display border-b border-black/6 py-4 text-2xl font-medium text-ink"
            >
              {t(link.label)}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="bg-brand-gradient mt-6 inline-flex items-center justify-center gap-3 rounded-full px-6 py-4 text-[15px] font-medium text-white hover:text-white"
          >
            {t(strings.navCta)}
            <Icon name="arrowRight" size={16} strokeWidth={2.4} />
          </a>
        </div>
      )}
    </nav>
  )
}
