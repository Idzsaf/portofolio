import { L, type Text } from '@/i18n/lang'

export type TimelineEntry = {
  role: Text
  org: string
  date: Text
  desc: Text
  /** Menandai posisi saat ini — node timeline-nya menyala. */
  current?: boolean
}

export const workExperience: TimelineEntry[] = [
  {
    role: 'Junior Project Manager',
    org: 'PT Zen Multimedia Indonesia',
    date: L('2025 — Sekarang', '2025 — Present'),
    current: true,
    desc: L(
      'Menjembatani tim desain, developer, dan klien — memastikan setiap produk digital dikirim tepat waktu, selaras dengan tujuan bisnis, dan tetap berpusat pada pengguna.',
      'Bridging design, engineering, and clients — making sure every digital product ships on time, aligns with business goals, and stays genuinely user-centered.',
    ),
  },
  {
    role: 'UI/UX Designer',
    org: 'PT Zen Multimedia Indonesia',
    date: '2023 — 2025',
    desc: L(
      'Merancang 20+ produk web & mobile end-to-end untuk pemerintahan, enterprise, hingga platform internasional — dari riset dan wireframe sampai design system yang siap dikembangkan.',
      'Designed 20+ web & mobile products end-to-end across government, enterprise, and international platforms — from research and wireframes to development-ready design systems.',
    ),
  },
  {
    role: 'Junior UI/UX Designer',
    org: 'CV. Langit TeknoKarya',
    date: '2023',
    desc: L(
      'Langkah profesional pertama saya — mengubah wireframe menjadi antarmuka high-fidelity dan mengasah kemampuan menerjemahkan kebutuhan klien menjadi solusi visual yang rapi.',
      'My first professional step — turning wireframes into high-fidelity interfaces and sharpening my ability to translate client needs into clean visual solutions.',
    ),
  },
]

export const education: TimelineEntry[] = [
  {
    role: L('Bootcamp UI/UX Design', 'UI/UX Design Bootcamp'),
    org: 'Alterra Academy',
    date: '2023',
    current: true,
    desc: L(
      'Pendalaman intensif proses desain produk — dari user research dan prototyping hingga usability testing berbasis studi kasus nyata.',
      'An intensive deep-dive into the product design process — from user research and prototyping to usability testing on real case studies.',
    ),
  },
  {
    role: L('Bootcamp UI/UX Design', 'UI/UX Design Bootcamp'),
    org: 'Binar Academy',
    date: '2022',
    desc: L(
      'Titik awal karier desain saya — membangun fondasi UX, design thinking, dan kolaborasi tim lintas peran.',
      'Where my design career began — building my foundation in UX, design thinking, and cross-functional collaboration.',
    ),
  },
]

export type Testimonial = {
  quote: Text
  name: string
  role: Text
  initials: string
  /** Gradien avatar. */
  bg: string
}

export const testimonials: Testimonial[] = [
  {
    quote: L(
      'Maruf punya kemampuan langka menerjemahkan alur bisnis yang rumit menjadi antarmuka yang benar-benar mudah dipakai tim kami. Handoff-nya rapi dan detail.',
      'Maruf has a rare ability to translate complex business flows into interfaces our team genuinely finds easy to use. His handoffs are clean and detailed.',
    ),
    name: 'Andi Prasetyo',
    role: 'Product Manager, HealthTech',
    initials: 'AP',
    bg: 'linear-gradient(135deg,#9A6634,#CD9B63)',
  },
  {
    quote: L(
      'Kolaborasi yang sangat lancar. Design system yang ia bangun mempercepat pengembangan kami secara signifikan dan menjaga konsistensi produk.',
      'A very smooth collaboration. The design system he built significantly sped up our development and kept the product consistent.',
    ),
    name: 'Sarah Lim',
    role: 'Founder, PropTech Startup',
    initials: 'SL',
    bg: 'linear-gradient(135deg,#B07A3C,#E2BB84)',
  },
  {
    quote: L(
      'Proses berpikirnya jelas dan berbasis riset. Ia tidak hanya membuat tampilan indah, tapi solusi yang menyelesaikan masalah nyata pengguna.',
      "His thinking is clear and research-driven. He doesn't just make things look good — he solves real user problems.",
    ),
    name: 'David Chen',
    role: 'CTO, Enterprise Software House',
    initials: 'DC',
    bg: 'linear-gradient(135deg,#9A6634,#7E5326)',
  },
  {
    quote: L(
      'Detailnya luar biasa. Setiap keputusan desain punya alasan yang jelas, dan hasilnya membuat produk kami terasa jauh lebih matang dan profesional.',
      'The attention to detail is remarkable. Every design decision has a clear rationale, and the result made our product feel far more mature and professional.',
    ),
    name: 'Rani Wijaya',
    role: 'Head of Product, Fintech',
    initials: 'RW',
    bg: 'linear-gradient(135deg,#8A5A2E,#CD9B63)',
  },
  {
    quote: L(
      'Cepat memahami kebutuhan, komunikatif, dan selalu tepat waktu. Bekerja dengan Maruf membuat proses desain terasa mudah dan menyenangkan.',
      'He grasps requirements quickly, communicates well, and always delivers on time. Working with Maruf made the whole design process feel easy and enjoyable.',
    ),
    name: 'Michael Tan',
    role: 'Engineering Lead, SaaS',
    initials: 'MT',
    bg: 'linear-gradient(135deg,#B07A3C,#7E5326)',
  },
]
