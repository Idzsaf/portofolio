import { L } from '@/i18n/lang'

/**
 * Seluruh teks statis situs. Setara dengan objek `t` di blueprint.
 *
 * Catatan: di blueprint, kunci `expTitle` didefinisikan dua kali — sekali untuk
 * seksi Expertise lalu ditimpa oleh seksi Experience. Di sini keduanya dipisah
 * (`expertiseTitle` / `experienceTitle`) agar tidak saling menimpa.
 */
export const strings = {
  // ── Navigation ───────────────────────────────────────────────────────────
  navAbout: L('Tentang', 'About'),
  navExpertise: L('Keahlian', 'Expertise'),
  navServices: L('Layanan', 'Services'),
  navWork: L('Karya', 'Work'),
  navIndustries: L('Industri', 'Industries'),
  navExperience: L('Pengalaman', 'Experience'),
  navEducation: L('Pendidikan', 'Education'),
  navContact: L('Kontak', 'Contact'),
  navCta: L('Hubungi', 'Contact Now'),
  navMenuOpen: L('Buka menu', 'Open menu'),
  navMenuClose: L('Tutup menu', 'Close menu'),

  // ── Hero ─────────────────────────────────────────────────────────────────
  heroHi: L('Halo, saya', "Hey there. I'm"),
  heroDesc: L(
    'UI/UX Designer dengan 4+ tahun merancang produk web & mobile end-to-end — mengubah kebutuhan bisnis yang kompleks menjadi antarmuka yang sederhana, intuitif, dan berdampak.',
    'A UI/UX Designer with 4+ years crafting web & mobile products end-to-end — turning complex business needs into simple, intuitive, and impactful interfaces.',
  ),
  heroConnect: L('Mari Terhubung', "Let's Connect"),
  heroViewWork: L('Lihat Karya', 'View Work'),
  heroAvailable: L('Tersedia untuk proyek baru', 'Available for new projects'),
  heroPortraitAlt: L('Foto Maruf Idhar Safawi', 'Portrait of Maruf Idhar Safawi'),

  rightBadge: L(
    'Terbuka untuk peluang & kolaborasi baru',
    'Open for new opportunities & collaborations',
  ),
  rightTitle1: 'UI/UX',
  rightTitle2: 'Designer',
  rightStatNum: '20+',
  rightStatLabel: L('produk digital dikirim', 'digital products delivered'),
  rightTrust: L('Dipercaya lintas 7 industri', 'Trusted across 7 industries'),

  // ── Portfolio in numbers ─────────────────────────────────────────────────
  numEyebrow: L('Portofolio Saya dalam Angka', 'My Portfolio in Numbers'),
  numTitle: L(
    'Lebih dari 4 tahun menghadirkan produk digital yang berdampak.',
    'Over 4 years delivering digital products that make a real impact.',
  ),
  numDesc: L(
    'Dari riset hingga peluncuran, saya membantu tim mengubah kebutuhan yang kompleks menjadi produk yang matang — lintas industri, platform, dan skala.',
    'From research to launch, I help teams turn complex needs into polished products — across industries, platforms, and scales.',
  ),

  // ── Tools ────────────────────────────────────────────────────────────────
  toolsEyebrow: L('Tools yang Saya Pakai', 'Tools I Use'),
  toolsTitle: L('Perangkat kerja sehari-hari.', 'My everyday toolkit.'),

  // ── Services ─────────────────────────────────────────────────────────────
  servEyebrow: L('Layanan', 'Services'),
  servTitle: L('Servis yang saya tawarkan.', 'Services I offer.'),
  servHelper: L(
    'Solusi desain end-to-end untuk membantu produk digital Anda tumbuh — dari riset dan strategi hingga peluncuran.',
    'End-to-end design solutions to help your digital product grow — from research and strategy through to launch.',
  ),

  // ── Process ──────────────────────────────────────────────────────────────
  procEyebrow: L('Proses Desain', 'Design Process'),
  procTitle: L('Cara saya bekerja.', 'How I work.'),

  // ── Projects ─────────────────────────────────────────────────────────────
  projEyebrow: L('Proyek Unggulan', 'Featured Projects'),
  projTitle: L('Karya pilihan.', 'Selected work.'),
  projHelper: L(
    'Klik salah satu project untuk membuka studi kasus lengkap — dari problem hingga hasil akhir.',
    'Click a project to open the full case study — from problem to final result.',
  ),
  lblRole: L('Peran', 'Role'),
  lblViewCase: L('Lihat studi kasus', 'View case study'),

  // ── Expertise (data tersedia, dipakai di resume) ─────────────────────────
  expertiseEyebrow: L('Keahlian Saya', 'My Expertise'),
  expertiseTitle: L('Kemampuan inti.', 'Core capabilities.'),

  // ── Experience & education ───────────────────────────────────────────────
  experienceTitle: L('Pengalaman', 'Experience'),
  experienceSub: L(
    'Perjalanan profesional saya sebagai UI/UX Designer — dari langkah pertama hingga memimpin proyek lintas industri.',
    'My professional journey as a UI/UX Designer — from my very first step to leading projects across industries.',
  ),
  eduTitle: L('Pendidikan', 'Education'),
  eduSub: L(
    'Fondasi yang membentuk cara saya berpikir dan merancang — ditempa lewat bootcamp desain yang intensif.',
    'The foundation that shaped how I think and design — forged through intensive design bootcamps.',
  ),

  // ── Testimonials ─────────────────────────────────────────────────────────
  tEyebrow: L('Testimoni', 'Testimonials'),
  tTitle1: L('Kata', 'What'),
  tTitle2: L('Klien.', 'Clients Say.'),
  tSub: L(
    'Apa kata klien dan rekan kerja tentang pengalaman berkolaborasi dengan saya.',
    'What clients and collaborators say about working with me.',
  ),

  // ── Contact & footer ─────────────────────────────────────────────────────
  cHead: L(
    'Mari Bangun Sesuatu yang Luar Biasa Bersama.',
    "Let's Build Something Amazing Together.",
  ),
  cSub: L(
    'Saya selalu terbuka untuk berdiskusi mengenai peluang kerja, kolaborasi, maupun proyek digital baru.',
    "I'm always open to discussing job opportunities, collaborations, and new digital projects.",
  ),
  btnEmail: L('Kirim Email', 'Email Me'),
  btnResume: L('Unduh Resume', 'Download Resume'),
  rights: L('Hak cipta dilindungi.', 'All rights reserved.'),

  // ── Case study ───────────────────────────────────────────────────────────
  csEyebrow: L('Studi Kasus', 'Case Study'),
  csProblem: L('Masalah', 'Problem'),
  csGoals: L('Tujuan', 'Goals'),
  csResult: L('Hasil', 'Result'),
  csRole: L('Peran', 'Role'),
  csYear: L('Tahun', 'Year'),
  csCat: L('Kategori', 'Category'),
  csClient: L('Klien', 'Client'),
  csOverview: L('Ringkasan', 'Overview'),
  csUsers: L('Pengguna', 'Users'),
  csFeatures: L('Fitur Utama', 'Key Features'),
  csTech: L('Tools & Teknologi', 'Tools & Technology'),
  csSystem: L('Design System', 'Design System'),
  csDocs: L('Dokumentasi', 'Documentation'),
  csType: L('Tipe Produk', 'Product Type'),
  csPlatform: L('Platform', 'Platform'),
  csTypeNote: L('Tipografi utama', 'Primary typeface'),
  csPrimaryNote: L('Warna utama', 'Primary color'),
  csBack: L('Kembali ke semua proyek', 'Back to all projects'),
  csNext: L('Proyek berikutnya', 'Next project'),
  csNotFound: L('Proyek tidak ditemukan.', 'Project not found.'),

  // ── Resume ───────────────────────────────────────────────────────────────
  resumeTitle: L('Resume', 'Resume'),
  resumePrint: L('Cetak / Simpan PDF', 'Print / Save as PDF'),
  resumeBack: L('Kembali ke portofolio', 'Back to portfolio'),
  resumeProfile: L('Profil', 'Profile'),
  resumeExperience: L('Pengalaman Kerja', 'Work Experience'),
  resumeEducation: L('Pendidikan', 'Education'),
  resumeSkills: L('Keahlian', 'Skills'),
  resumeTools: L('Tools', 'Tools'),
  resumeIndustries: L('Industri', 'Industries'),
} as const

export type Strings = typeof strings
