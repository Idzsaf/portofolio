import { useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { toolLogoSrc, toolMonogram, tools, type Tool } from '@/data/tools'
import { strings } from '@/data/strings'

function ToolChip({ tool }: { tool: Tool }) {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <div className="flex flex-none items-center gap-3 rounded-2xl border border-black/6 bg-white px-5.5 py-3.5 shadow-[0_2px_10px_rgba(58,40,24,.05)]">
      <span
        className="relative grid size-10 flex-none place-items-center overflow-hidden rounded-[11px]"
        style={{ background: tool.tint }}
      >
        {logoFailed ? (
          <span className="font-display text-sm font-bold" style={{ color: `#${tool.hex}` }}>
            {toolMonogram(tool)}
          </span>
        ) : (
          <img
            src={toolLogoSrc(tool)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setLogoFailed(true)}
            className="size-[26px] object-contain"
          />
        )}
      </span>
      <span className="font-display text-[15px] font-medium whitespace-nowrap text-ink">{tool.name}</span>
    </div>
  )
}

/** Satu baris marquee. Daftar digandakan agar loop `translateX(-50%)` mulus. */
function MarqueeRow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <div
      className={`flex w-max gap-3.5 px-1 py-1.5 group-hover:[animation-play-state:paused] ${
        direction === 'left' ? 'animate-marquee-l' : 'animate-marquee-r'
      }`}
    >
      {[0, 1].map((copy) => (
        // Salinan kedua murni dekoratif — sembunyikan dari screen reader.
        <div key={copy} className="flex gap-3.5" aria-hidden={copy === 1 ? 'true' : undefined}>
          {tools.map((tool) => (
            <ToolChip key={tool.name} tool={tool} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function Tools() {
  return (
    <section className="px-gutter mx-auto max-w-[1320px] py-[70px]">
      <SectionHeading eyebrow={strings.toolsEyebrow} title={strings.toolsTitle} className="mb-10" />

      <div className="group relative -mx-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-2 w-[90px] bg-linear-[90deg,var(--color-bg),transparent]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-2 w-[90px] bg-linear-[270deg,var(--color-bg),transparent]" />

        <MarqueeRow direction="left" />
        <div className="mt-3.5">
          <MarqueeRow direction="right" />
        </div>
      </div>
    </section>
  )
}
