import type { IconName } from '@/components/Icon'
import { L, type Text } from '@/i18n/lang'

export type Service = {
  num: string
  title: Text
  desc: Text
  icon: IconName
  /** Gradien latar kartu saat aktif. */
  bg: string
}

export const services: Service[] = [
  {
    num: '01',
    title: 'UI/UX Design',
    desc: L(
      'Merancang antarmuka dan pengalaman yang intuitif untuk web maupun aplikasi mobile — dari konsep, wireframe, hingga UI high-fidelity.',
      'Designing intuitive interfaces and experiences for web and mobile apps — from concept and wireframes to high-fidelity UI.',
    ),
    icon: 'layers',
    bg: 'linear-gradient(150deg,#4E3218,#9A6634)',
  },
  {
    num: '02',
    title: 'Web Design',
    desc: L(
      'Membangun website yang modern, responsif, dan berorientasi konversi dengan estetika yang bersih dan performa yang baik.',
      'Building modern, responsive, conversion-focused websites with clean aesthetics and solid performance.',
    ),
    icon: 'browser',
    bg: 'linear-gradient(150deg,#6B4622,#CD9B63)',
  },
  {
    num: '03',
    title: 'UX Research',
    desc: L(
      'Menggali kebutuhan pengguna melalui riset, wawancara, dan usability testing sebagai dasar setiap keputusan desain.',
      'Uncovering user needs through research, interviews, and usability testing to ground every design decision.',
    ),
    icon: 'searchPlus',
    bg: 'linear-gradient(150deg,#573716,#B07A3C)',
  },
  {
    num: '04',
    title: L('Analisis & Desain', 'Analysis & Design'),
    desc: L(
      'Menerjemahkan kebutuhan bisnis yang kompleks menjadi alur, arsitektur informasi, dan solusi desain yang terukur.',
      'Translating complex business needs into flows, information architecture, and measurable design solutions.',
    ),
    icon: 'chart',
    bg: 'linear-gradient(150deg,#664424,#E2BB84)',
  },
  {
    num: '05',
    title: 'Branding Design',
    desc: L(
      'Merancang identitas visual yang konsisten — logo, palet warna, dan sistem desain yang memperkuat karakter brand.',
      'Crafting a consistent visual identity — logo, color palette, and a design system that strengthens the brand.',
    ),
    icon: 'star',
    bg: 'linear-gradient(150deg,#5A3A1C,#7E5326)',
  },
]

export type ProcessStep = {
  num: string
  title: string
  output: Text
  desc: Text
  icon: IconName
}

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    title: 'Discover',
    output: L('Insight Pengguna', 'User Insights'),
    desc: L(
      'Menggali kebutuhan lewat riset, wawancara pengguna, dan pemahaman konteks bisnis secara mendalam.',
      'Digging into needs through research, user interviews, and a deep understanding of the business context.',
    ),
    icon: 'search',
  },
  {
    num: '02',
    title: 'Define',
    output: 'Problem Statement',
    desc: L(
      'Merumuskan masalah inti dan menyusun scope yang jelas agar tim fokus pada solusi yang tepat.',
      'Framing the core problem and setting a clear scope so the team focuses on the right solution.',
    ),
    icon: 'clipboardCheck',
  },
  {
    num: '03',
    title: 'Ideate',
    output: L('Flow & IA', 'Flows & IA'),
    desc: L(
      'Mengeksplorasi ide, menyusun user flow, dan merancang arsitektur informasi yang logis.',
      'Exploring ideas, mapping user flows, and shaping a logical information architecture.',
    ),
    icon: 'bulb',
  },
  {
    num: '04',
    title: 'Design',
    output: 'UI & Prototype',
    desc: L(
      'Membangun dari wireframe hingga UI high-fidelity dan prototype yang siap diuji.',
      'Building from wireframes to high-fidelity UI and a testable prototype.',
    ),
    icon: 'pen',
  },
  {
    num: '05',
    title: 'Validate',
    output: L('Desain Teruji', 'Validated Design'),
    desc: L(
      'Melakukan usability testing, mengukur hasil, dan iterasi berdasarkan feedback nyata.',
      'Running usability testing, measuring results, and iterating on real feedback.',
    ),
    icon: 'shieldCheck',
  },
  {
    num: '06',
    title: 'Deliver',
    output: L('Handoff & Docs', 'Handoff & Docs'),
    desc: L(
      'Melakukan handoff ke developer disertai dokumentasi dan design system yang rapi.',
      'Handing off to developers with clean documentation and a maintainable design system.',
    ),
    icon: 'grid',
  },
]

/** Label "LANGKAH 01" / "STEP 01" untuk tiap node proses. */
export const stepLabel = (num: string) => L(`LANGKAH ${num}`, `STEP ${num}`)
