import type { IconName } from '@/components/Icon'
import { L, type Text } from '@/i18n/lang'

export type Industry = {
  icon: IconName
  title: Text
  blurb: Text
  projects: string[]
  tags: string[]
}

/**
 * Rekap industri beserta proyek nyatanya. Dipakai di halaman Resume — di
 * blueprint data ini sudah didefinisikan tapi belum pernah dirender.
 */
export const industriesDetail: Industry[] = [
  {
    icon: 'briefcase',
    title: L('Pemerintahan & Layanan Publik', 'Government & Public Services'),
    blurb: L(
      'Platform digital untuk pelayanan publik, informasi pemerintahan, dan super apps warga.',
      'Digital platforms for public services, government information, and citizen super apps.',
    ),
    projects: [
      'Website Pemkab Bekasi',
      'Website Pemkab Subang',
      'Website Pemkab Purwakarta',
      'Super Apps Pemkab Takalar',
      'Super Apps Pemkab Bekasi',
      'Super Apps Pemkab Subang',
      'Aplikasi Koperasi Desa Merah Putih (KDMP)',
    ],
    tags: ['Government Website', 'Public Service', 'Super Apps', 'Information Architecture', 'Dashboard'],
  },
  {
    icon: 'dashboard',
    title: L('Enterprise & Manufaktur', 'Enterprise & Manufacturing'),
    blurb: L(
      'Sistem operasional dan dashboard untuk mendukung proses bisnis internal perusahaan.',
      'Operational systems and dashboards that support internal business processes.',
    ),
    projects: ['Manufacturing Execution System (MES) — PT Harmonics Techindo Agung, Karawang'],
    tags: ['Enterprise System', 'Dashboard', 'Workflow', 'Data Visualization', 'Operational System'],
  },
  {
    icon: 'grid',
    title: L('Properti & Marketplace', 'Property & Marketplace'),
    blurb: L(
      'Platform marketplace dan sistem listing properti untuk menemukan dan memasarkan properti.',
      'Marketplace and property-listing platforms to find and market properties.',
    ),
    projects: ['RumahWOW — Property Marketplace & Listing Platform, BSD'],
    tags: ['Marketplace', 'Search Experience', 'Listing Management', 'Lead Generation'],
  },
  {
    icon: 'star',
    title: L('Travel, Rental & Booking', 'Travel, Rental & Booking'),
    blurb: L(
      'Platform reservasi, rental, dan perjalanan dengan pengalaman transaksi yang intuitif.',
      'Reservation, rental, and travel platforms with an intuitive transaction experience.',
    ),
    projects: [
      'Prestige Rentals — Vehicle & Accommodation (Australia)',
      'TIXIA — Online Travel Agent',
      'IELTS Practice — Test Prep Platform (Australia)',
    ],
    tags: ['Booking System', 'Reservation Flow', 'Multi-step Transaction', 'International Product'],
  },
  {
    icon: 'bulb',
    title: L('Mobilitas & Kendaraan Listrik', 'Mobility & Electric Vehicle'),
    blurb: L(
      'Aplikasi mobile untuk ekosistem kendaraan listrik dan layanan charging station.',
      'Mobile apps for the EV ecosystem and charging-station services.',
    ),
    projects: ['VoltGo — EV Charging Platform, Makassar', 'JeviDrive — EV Charging Platform, Malaysia'],
    tags: [
      'Mobile App',
      'Location-based Service',
      'Charging Management',
      'Digital Payment',
      'Real-time Monitoring',
    ],
  },
  {
    icon: 'chart',
    title: L('E-Commerce & Retail', 'E-Commerce & Retail'),
    blurb: L(
      'Pengalaman belanja digital yang berfokus pada kemudahan transaksi dan konversi.',
      'Digital shopping experiences focused on transaction ease and conversion.',
    ),
    projects: [
      'LocknLock Indonesia — E-Commerce',
      'Erapet Alam Sutra — Petshop E-Commerce',
      'BEVE Agency — E-Commerce Optimization',
    ],
    tags: ['E-Commerce', 'Product Catalog', 'Checkout Flow', 'Conversion Optimization'],
  },
  {
    icon: 'browser',
    title: L('Korporat & Informasi', 'Corporate & Information'),
    blurb: L(
      'Website perusahaan dan platform informasi yang mengutamakan branding dan pengalaman.',
      'Corporate websites and information platforms that prioritize branding and experience.',
    ),
    projects: ['Privy.ID — Corporate Website', 'Wisata Kota Batu — Tourism Website'],
    tags: ['Corporate Website', 'Information Architecture', 'Brand Experience', 'Landing Page'],
  },
]

export const resumeProfile = L(
  'UI/UX Designer dengan 4+ tahun pengalaman merancang produk web dan mobile lintas sektor pemerintahan, marketplace, enterprise, e-commerce, dan platform internasional. Fokus pada mengubah kebutuhan bisnis yang kompleks menjadi pengalaman digital yang sederhana, intuitif, dan selaras dengan tujuan bisnis — dari riset dan arsitektur informasi hingga design system dan handoff ke developer.',
  'UI/UX Designer with 4+ years of experience designing web and mobile products across government, marketplace, enterprise, e-commerce, and international platforms. Focused on turning complex business requirements into simple, intuitive, and business-aligned digital experiences — from research and information architecture to design systems and developer handoff.',
)

export const resumeToolChips = [
  'Figma',
  'FigJam',
  'Adobe XD',
  'Photoshop',
  'Canva',
  'Miro',
  'Notion',
  'Jira',
  'Trello',
  'ChatGPT',
  'Claude',
  'Gemini',
]

export const resumeLanguages = L(
  'Bahasa Indonesia (Native) · English (Professional)',
  'Bahasa Indonesia (Native) · English (Professional)',
)
