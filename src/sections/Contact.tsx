import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon'
import { site, socials } from '@/data/site'
import { strings } from '@/data/strings'
import { useLang } from '@/i18n/lang'
import { useMagnetic } from '@/hooks/useMagnetic'

const ghostButton =
  'inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-white/10 px-7.5 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-white/18 hover:text-white'

export function Contact() {
  const { t } = useLang()
  const email = useMagnetic()
  const linkedin = useMagnetic()
  const resume = useMagnetic()

  return (
    <section id="contact" className="px-gutter mx-auto max-w-[1320px] py-20">
      <div
        data-reveal
        className="relative overflow-hidden rounded-[34px] border border-black/10 bg-ink px-[clamp(28px,5vw,72px)] py-[clamp(40px,7vw,88px)] text-center shadow-[0_30px_70px_rgba(58,40,24,.18)]"
      >
        <div className="pointer-events-none absolute top-[-40%] left-1/2 h-[130%] w-4/5 -translate-x-1/2 blur-[70px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(138,90,46,.4),transparent_70%)]" />

        <div className="relative z-1">
          <h2 className="font-display mx-auto max-w-[800px] text-[clamp(32px,5vw,60px)] leading-[1.05] font-bold tracking-[-.03em] text-white">
            {t(strings.cHead)}
          </h2>
          <p className="mx-auto mt-5.5 max-w-[600px] text-base leading-[1.7] text-white/66">
            {t(strings.cSub)}
          </p>

          <div className="mt-9.5 flex flex-wrap justify-center gap-3.5">
            <a
              {...email}
              href={`mailto:${site.email}`}
              className="bg-brand-gradient shadow-glow-lg inline-flex items-center gap-2.5 rounded-full px-7.5 py-3.5 text-[15px] font-medium text-white hover:text-white"
            >
              <Icon name="mail" size={17} strokeWidth={2} />
              {t(strings.btnEmail)}
            </a>

            <a {...linkedin} href={site.linkedin} target="_blank" rel="noopener noreferrer" className={ghostButton}>
              <Icon name="linkedin" size={16} strokeWidth={2} />
              LinkedIn
            </a>

            <Link {...resume} to="/resume" className={ghostButton}>
              <Icon name="download" size={16} strokeWidth={2} />
              {t(strings.btnResume)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()

  return (
    <footer className="px-gutter border-t border-black/7 py-9">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4.5">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={site.logo} alt="" className="block h-[30px] w-auto" />
          <span className="font-display text-lg font-bold tracking-[-.02em] text-ink">
            {site.shortName}
          </span>
        </Link>

        <span className="text-[13px] text-faint">
          © {site.year} {site.name}. {t(strings.rights)}
        </span>

        <div className="flex gap-2.5">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              title={s.name}
              aria-label={s.name}
              className="grid size-9.5 place-items-center rounded-[10px] border border-black/8 bg-white text-muted transition-colors hover:border-brand-400/40 hover:text-brand-400"
            >
              <Icon name={s.icon} size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
