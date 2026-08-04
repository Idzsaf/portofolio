import { L, type Text } from '@/i18n/lang'

export type Tool = {
  name: string
  /** Slug simpleicons.org untuk logo remote. */
  slug: string
  /** Warna logo (tanpa `#`) — juga dipakai simpleicons sebagai parameter. */
  hex: string
  /** Warna latar kotak ikon. */
  tint: string
  category: Text
  /** Logo lokal, dipakai kalau CDN tidak menyediakan/blokir slug-nya. */
  local?: string
}

const category = {
  design: L('Desain', 'Design'),
  collab: L('Kolaborasi', 'Collaboration'),
  ai: L('AI Tools', 'AI Tools'),
  pm: L('Manajemen', 'Management'),
}

export const tools: Tool[] = [
  { name: 'Figma', slug: 'figma', hex: 'F24E1E', tint: 'rgba(242,78,30,.12)', category: category.design },
  { name: 'FigJam', slug: 'figma', hex: '8B5CF6', tint: 'rgba(139,92,246,.12)', category: category.collab },
  { name: 'Trello', slug: 'trello', hex: '1868DB', tint: 'rgba(24,104,219,.11)', category: category.pm },
  { name: 'Jira', slug: 'jira', hex: '0052CC', tint: 'rgba(0,82,204,.11)', category: category.pm },
  { name: 'Notion', slug: 'notion', hex: '000000', tint: 'rgba(0,0,0,.06)', category: category.pm },
  {
    name: 'ChatGPT',
    slug: 'openai',
    hex: '0F172A',
    tint: 'rgba(16,163,127,.12)',
    category: category.ai,
    local: '/assets/logo-chatgpt.svg',
  },
  { name: 'Gemini', slug: 'googlegemini', hex: '8E75B2', tint: 'rgba(142,117,178,.14)', category: category.ai },
  { name: 'Claude', slug: 'claude', hex: 'D97757', tint: 'rgba(217,119,87,.14)', category: category.ai },
  {
    name: 'Adobe XD',
    slug: 'adobexd',
    hex: 'FF61F6',
    tint: 'rgba(255,97,246,.1)',
    category: category.design,
    local: '/assets/logo-adobexd.svg',
  },
  {
    name: 'Canva',
    slug: 'canva',
    hex: '00C4CC',
    tint: 'rgba(0,196,204,.12)',
    category: category.design,
    local: '/assets/logo-canva.svg',
  },
]

export function toolLogoSrc(tool: Tool): string {
  return tool.local ?? `https://cdn.simpleicons.org/${tool.slug}/${tool.hex}`
}

/** Inisial dua huruf sebagai fallback kalau gambar logo gagal dimuat. */
export function toolMonogram(tool: Tool): string {
  return tool.name.replace('Adobe ', '').slice(0, 2)
}
