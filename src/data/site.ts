import type { IconName } from '@/components/Icon'
import { L, type Loc, type Text } from '@/i18n/lang'

export const site = {
  name: 'Maruf Idhar Safawi',
  shortName: 'Safawi',
  role: 'UI/UX Designer',
  email: 'safaidzhar20@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maruf-idzhar-safawi-969474231/',
  dribbble: 'https://dribbble.com/marufidzsaf',
  behance: 'https://www.behance.net/marufisafawi',
  logo: '/assets/logo-emblem.png',
  portrait: '/assets/portrait.png',
  year: 2026,
} as const

export type Social = {
  name: string
  href: string
  icon: IconName
}

export const socials: Social[] = [
  { name: 'Dribbble', href: site.dribbble, icon: 'dribbble' },
  { name: 'Behance', href: site.behance, icon: 'behance' },
  { name: 'LinkedIn', href: site.linkedin, icon: 'linkedin' },
  { name: 'Email', href: `mailto:${site.email}`, icon: 'mail' },
]

export type NavLink = { href: string; label: Loc }

export const navLinks: NavLink[] = [
  { href: '#services', label: L('Layanan', 'Services') },
  { href: '#work', label: L('Karya', 'Work') },
  { href: '#experience', label: L('Pengalaman', 'Experience') },
  { href: '#education', label: L('Pendidikan', 'Education') },
  { href: '#contact', label: L('Kontak', 'Contact') },
]

export type Stat = { value: string; label: Text }

export const stats: Stat[] = [
  { value: '4+', label: L('Tahun Pengalaman', 'Years Experience') },
  { value: '20+', label: L('Produk Digital', 'Products Delivered') },
  { value: '7', label: L('Industri', 'Industries Served') },
  { value: '5', label: L('Proyek Pemerintah', 'Government Projects') },
  { value: '2', label: L('Produk Internasional', 'International Products') },
]

export type Expertise = { title: string; icon: IconName; skills: string[] }

export const expertise: Expertise[] = [
  {
    title: 'UX Design',
    icon: 'search',
    skills: [
      'User Research',
      'User Flow',
      'User Journey',
      'Information Architecture',
      'Wireframing',
      'Prototyping',
      'Usability Testing',
    ],
  },
  {
    title: 'UI Design',
    icon: 'dashboard',
    skills: [
      'Design System',
      'Dashboard Design',
      'Responsive Design',
      'Mobile App Design',
      'Web Application Design',
      'Interaction Design',
    ],
  },
  {
    title: 'Collaboration',
    icon: 'user',
    skills: [
      'Requirement Gathering',
      'Stakeholder Communication',
      'Developer Handoff',
      'Documentation',
      'Project Coordination',
    ],
  },
]

export const industries: Text[] = [
  L('Pemerintahan & Layanan Publik', 'Government & Public Service'),
  L('Enterprise & Manufaktur', 'Enterprise & Manufacturing'),
  L('Properti & Marketplace', 'Property & Marketplace'),
  L('Travel, Rental & Booking', 'Travel, Rental & Booking'),
  L('Mobilitas & Kendaraan Listrik', 'Mobility & EV Technology'),
  L('E-Commerce & Retail', 'E-Commerce & Retail'),
  L('Korporat & Informasi', 'Corporate & Information'),
]
