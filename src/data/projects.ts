import type { IconName } from '@/components/Icon'
import { L, type Text } from '@/i18n/lang'

export const PROJECT_IDS = ['gov', 'mes', 'rumahwow', 'prestige', 'voltgo', 'tixia'] as const
export type ProjectId = (typeof PROJECT_IDS)[number]

export function isProjectId(value: string | undefined): value is ProjectId {
  return !!value && (PROJECT_IDS as readonly string[]).includes(value)
}

/** Satu angka hasil akhir. `note` hanya diisi pada studi kasus detail. */
export type Outcome = { value: string; label: Text; note?: Text }

/** Blok naratif studi kasus, masing-masing disertai satu visual. */
export type CaseSection = { tag: string; title: Text; body: Text; label: Text }

export type CaseDoc = {
  title: Text
  note: Text
  img?: string
  fit?: 'cover' | 'contain'
  bg?: string
}

export type CaseUser = {
  role: Text
  side: Text
  desc: Text
  icon: IconName
  tint: string
  ink: string
}

export type Swatch = { name: string; hex: string }
export type ColorToken = { hex: string; name: Text; use: Text }

/**
 * Isi sebuah studi kasus. Field opsional hanya terisi pada proyek yang
 * dokumentasinya lengkap (saat ini: ketiga varian Super Apps Pemerintah).
 */
export type CaseDetail = {
  name: Text
  client: Text
  date: string
  desc: Text
  overview: Text
  problem: Text[]
  objective: Text[]
  features: Text[]
  outcome: Outcome[]
  sections: CaseSection[]
  gallery: Text[]
  type: Text
  platform?: Text
  tech?: string[]
  designSystem?: Text
  outcomeNote?: Text
  docs?: CaseDoc[]
  users?: CaseUser[]
  palette?: Swatch[]
  colors?: ColorToken[]
  hero?: string
  heroFit?: 'cover' | 'contain'
}

/** Varian daerah untuk proyek `gov` — ditampilkan sebagai tab. */
export type CaseVariant = {
  key: string
  label: Text
  sub: Text
  data: CaseDetail
}

export type Project = {
  id: ProjectId
  name: string
  category: Text
  year: string
  role: string
  description: Text
  /**
   * Latar thumbnail sekaligus latar hero studi kasus. Kalau `thumbImage` diisi,
   * warna ini yang mengisi bagian kosong di sisi gambar — jadi pilih warna yang
   * sama dengan tepi gambarnya supaya menyatu.
   */
  thumb: string
  /** Mockup untuk kartu di halaman utama. Ditampilkan utuh (`contain`). */
  thumbImage?: string
  /** Warna utama design system proyek tersebut. */
  color: string
  typo: string
  tools: string
  detail: CaseDetail
  variants?: CaseVariant[]
}

// ── Aset bersama untuk studi kasus pemerintahan ────────────────────────────

const SIDE_APP = L('Aplikasi Warga', 'Citizen App')
const SIDE_ADMIN = L('Web Admin', 'Web Admin')

const GOV_USERS: CaseUser[] = [
  {
    role: L('Masyarakat', 'Citizens'),
    side: SIDE_APP,
    tint: 'rgba(0,169,145,.12)',
    ink: '#00786A',
    icon: 'user',
    desc: L(
      'Warga yang mengakses informasi daerah, mengurus layanan administrasi, dan mengirim pengaduan langsung dari ponsel.',
      'Residents who access regional information, request administrative services, and file complaints straight from their phone.',
    ),
  },
  {
    role: 'ASN',
    side: SIDE_ADMIN,
    tint: 'rgba(0,169,145,.12)',
    ink: '#00786A',
    icon: 'badge',
    desc: L(
      'Aparatur yang memproses permohonan warga, menindaklanjuti laporan, dan menjaga waktu penyelesaian layanan.',
      'Civil servants who process citizen requests, follow up on reports, and keep service turnaround on track.',
    ),
  },
  {
    role: 'Admin OPD',
    side: SIDE_ADMIN,
    tint: 'rgba(0,169,145,.12)',
    ink: '#00786A',
    icon: 'dashboard',
    desc: L(
      'Pengelola konten, layanan, dan data pada masing-masing dinas — termasuk verifikasi berkas yang masuk.',
      'Managers of content, services, and data within each government unit — including verification of incoming documents.',
    ),
  },
  {
    role: L('Kepala Daerah', 'Regional Head'),
    side: L('Dashboard Eksekutif', 'Executive Dashboard'),
    tint: 'rgba(0,169,145,.16)',
    ink: '#00564C',
    icon: 'chartUp',
    desc: L(
      'Memantau kinerja layanan, volume pengaduan, dan status penyelesaian melalui ringkasan visual.',
      'Monitors service performance, complaint volume, and resolution status through a visual summary.',
    ),
  },
  {
    role: 'Super Admin',
    side: SIDE_ADMIN,
    tint: 'rgba(0,169,145,.16)',
    ink: '#00564C',
    icon: 'shield',
    desc: L(
      'Mengelola hak akses, master data, dan konfigurasi seluruh modul lintas OPD.',
      'Manages access rights, master data, and configuration across all modules and units.',
    ),
  },
]

const GOV_DS_NOTE = L(
  'Design system internal: grid 8-pt, token warna & tipografi, 60+ komponen mobile dan web admin.',
  'Internal design system: 8-pt grid, color & type tokens, 60+ mobile and web-admin components.',
)

const GOV_PALETTE: Swatch[] = [
  { name: '50', hex: '#E6F7F4' },
  { name: '100', hex: '#C0EDE6' },
  { name: '200', hex: '#8FDFD3' },
  { name: '300', hex: '#57CFBE' },
  { name: '400', hex: '#22BBA6' },
  { name: '500', hex: '#00A991' },
  { name: '600', hex: '#008D7A' },
  { name: '700', hex: '#007163' },
  { name: '800', hex: '#00564C' },
  { name: '900', hex: '#003B34' },
]

const GOV_COLORS: ColorToken[] = [
  {
    hex: '#00A991',
    name: 'Primary',
    use: L('Aksi utama, tombol, dan state aktif', 'Primary actions, buttons, active states'),
  },
  { hex: '#06231F', name: 'Ink', use: L('Judul dan teks utama', 'Headings and primary text') },
  { hex: '#5B7A74', name: 'Muted', use: L('Teks sekunder dan keterangan', 'Secondary text and captions') },
  { hex: '#F3F8F7', name: 'Surface', use: L('Latar layar dan kartu', 'Screen and card backgrounds') },
  {
    hex: '#F5A524',
    name: 'Warning',
    use: L('Permohonan menunggu verifikasi', 'Requests awaiting verification'),
  },
  { hex: '#E5484D', name: 'Danger', use: L('Penolakan berkas dan galat', 'Rejected documents and errors') },
]

const GOV_SECTIONS: CaseSection[] = [
  {
    tag: 'RESEARCH',
    title: L('Memahami kebutuhan warga', 'Understanding citizen needs'),
    body: L(
      'Wawancara warga dan dinas terkait untuk memetakan layanan yang paling dibutuhkan serta hambatan aksesnya di lapangan.',
      'Interviews with citizens and government units to map the most-needed services and their real access barriers.',
    ),
    label: L('Riset Warga', 'Citizen Research'),
  },
  {
    tag: 'INFORMATION ARCHITECTURE',
    title: L('Menata puluhan layanan', 'Organizing dozens of services'),
    body: L(
      'Mengelompokkan layanan pemerintah ke dalam kategori yang mudah dipahami sehingga warga cepat menemukan yang mereka butuhkan.',
      'Grouping government services into intuitive categories so citizens quickly find what they need.',
    ),
    label: L('Arsitektur Informasi', 'Information Architecture'),
  },
  {
    tag: 'HIGH FIDELITY',
    title: L('Antarmuka inklusif', 'Inclusive interface'),
    body: L(
      'Tipografi besar, ikon yang jelas, dan alur ringkas agar dapat dipakai oleh semua kalangan.',
      'Large typography, clear icons, and concise flows so anyone can use it.',
    ),
    label: 'High Fidelity Design',
  },
]

/** Field yang identik di ketiga varian pemerintahan. */
const govShared = {
  designSystem: GOV_DS_NOTE,
  users: GOV_USERS,
  palette: GOV_PALETTE,
  colors: GOV_COLORS,
  sections: GOV_SECTIONS,
}

const govVariants: CaseVariant[] = [
  {
    key: 'takalar',
    label: L('Pemkab Takalar', 'Takalar Regency'),
    sub: L('Sulawesi Selatan', 'South Sulawesi'),
    data: {
      ...govShared,
      hero: '/assets/takalar-hero.png',
      heroFit: 'contain',
      name: L('Super Apps Pemkab Takalar', 'Takalar Regency Super App'),
      client: L('Pemerintah Kabupaten Takalar', 'Takalar Regency Government'),
      date: '2025',
      desc: L(
        'Super apps layanan publik untuk warga Kabupaten Takalar, Sulawesi Selatan — informasi daerah, pengaduan, dan layanan administrasi dalam satu aplikasi.',
        'A public-service super app for citizens of Takalar Regency, South Sulawesi — regional information, complaints, and administrative services in one app.',
      ),
      overview: L(
        'Takalar memiliki wilayah pesisir dan kepulauan dengan akses ke kantor dinas yang tidak selalu mudah. Super apps ini dirancang sebagai satu pintu layanan: warga dapat membaca informasi resmi, mengajukan layanan administrasi, dan melaporkan masalah tanpa harus datang ke kantor. Sisi internal ditopang web admin untuk verifikasi dan tindak lanjut oleh OPD.',
        'Takalar spans coastal and island areas where reaching a government office is not always easy. The super app was designed as a single service gateway: residents can read official information, request administrative services, and report issues without visiting an office. Internally, a web admin supports verification and follow-up by government units.',
      ),
      problem: [
        L(
          'Layanan tersebar di banyak kanal dan sebagian masih manual di kantor dinas.',
          'Services were scattered across channels and partly still manual at each office.',
        ),
        L(
          'Warga pesisir dan kepulauan menempuh jarak jauh hanya untuk satu urusan administrasi.',
          'Coastal and island residents traveled long distances for a single administrative task.',
        ),
        L(
          'Pengaduan masuk lewat banyak jalur dan sulit dilacak status penyelesaiannya.',
          'Complaints arrived through many channels and their resolution status was hard to track.',
        ),
        L(
          'Tingkat literasi digital yang beragam menuntut antarmuka yang sangat sederhana.',
          'Varied digital literacy demanded an extremely simple interface.',
        ),
      ],
      objective: [
        L(
          'Menyediakan satu pintu akses untuk seluruh layanan kabupaten.',
          'Provide a single access point for all regency services.',
        ),
        L(
          'Membuat alur pengaduan yang terlacak dari lapor hingga selesai.',
          'Create a complaint flow traceable from report to resolution.',
        ),
        L(
          'Merancang antarmuka ringan yang tetap nyaman di jaringan terbatas.',
          'Design a light interface that stays comfortable on limited networks.',
        ),
        L(
          'Menyusun design system yang bisa dipakai ulang untuk daerah lain.',
          'Build a design system reusable for other regions.',
        ),
      ],
      type: 'Government Super App',
      platform: L('Mobile (Android & iOS) + Web Admin', 'Mobile (Android & iOS) + Web Admin'),
      features: [
        L(
          'Beranda informasi daerah: berita, agenda, dan pengumuman resmi.',
          'Regional information home: news, agenda, and official announcements.',
        ),
        L(
          'Layanan administrasi kependudukan dengan pengajuan dan unggah berkas.',
          'Civil administration services with submission and document upload.',
        ),
        L(
          'Kanal pengaduan warga lengkap dengan foto, lokasi, dan pelacakan status.',
          'Citizen complaint channel with photos, location, and status tracking.',
        ),
        L(
          'Direktori layanan per OPD agar warga tahu ke mana harus mengurus.',
          'Per-unit service directory so citizens know where to go.',
        ),
        L('Notifikasi progres permohonan dan laporan.', 'Notifications for request and report progress.'),
        L(
          'Dashboard admin untuk verifikasi, disposisi, dan rekap layanan.',
          'Admin dashboard for verification, dispatch, and service recaps.',
        ),
      ],
      tech: ['Figma', 'FigJam', 'Maze', 'Google Form Survey', 'Design Token', 'Android', 'iOS', 'Web Admin Dashboard'],
      outcomeNote: L(
        'Setelah peluncuran, urusan yang sebelumnya harus dimulai di kantor dinas kini bisa diawali dari ponsel: warga mengajukan, mengunggah berkas, dan memantau statusnya sendiri. Petugas memakai satu antrean kerja yang sama, sehingga laporan tidak lagi hilang di antara kanal yang berbeda.',
        'After launch, tasks that previously had to start at a government office can now begin on a phone: residents submit, upload documents, and track status themselves. Staff work from one shared queue, so reports no longer get lost between channels.',
      ),
      outcome: [
        {
          value: '20+',
          label: L('Layanan digital', 'Digital services'),
          note: L(
            'Layanan administrasi dan informasi yang dipindahkan ke aplikasi.',
            'Administrative and information services moved into the app.',
          ),
        },
        {
          value: '1 pintu',
          label: L('Akses layanan warga', 'One service gateway'),
          note: L(
            'Menggantikan kanal informasi dan pengaduan yang sebelumnya terpisah.',
            'Replacing previously separate information and complaint channels.',
          ),
        },
        {
          value: '60+',
          label: L('Komponen antarmuka', 'UI components'),
          note: L(
            'Dipakai ulang lintas modul mobile dan web admin.',
            'Reused across mobile and web-admin modules.',
          ),
        },
      ],
      docs: [
        {
          img: '/assets/takalar-doc-mobile.png',
          fit: 'contain',
          bg: '#06231F',
          title: 'Mobile Apps',
          note: L(
            'Tampilan aplikasi warga: informasi, layanan administrasi, dan pengaduan.',
            'The citizen app: information, administrative services, and complaints.',
          ),
        },
        {
          img: '/assets/takalar-doc-admin.png',
          fit: 'contain',
          bg: '#0E0D0B',
          title: 'Web Admin',
          note: L(
            'Dashboard admin OPD untuk verifikasi, disposisi, dan rekap layanan.',
            'Unit-admin dashboard for verification, dispatch, and service recaps.',
          ),
        },
      ],
      gallery: [
        L('Arsitektur Informasi', 'Information Architecture'),
        L('High Fidelity — Mobile', 'High Fidelity — Mobile'),
      ],
    },
  },
  {
    key: 'bekasi',
    label: L('Pemkab Bekasi', 'Bekasi Regency'),
    sub: L('Jawa Barat', 'West Java'),
    data: {
      ...govShared,
      name: L('Super Apps Pemkab Bekasi', 'Bekasi Regency Super App'),
      client: L('Pemerintah Kabupaten Bekasi', 'Bekasi Regency Government'),
      date: '2024',
      desc: L(
        'Super apps untuk kabupaten padat penduduk dengan puluhan OPD — menyatukan layanan digital yang sebelumnya berdiri sendiri-sendiri.',
        'A super app for a densely populated regency with dozens of government units — unifying digital services that previously stood alone.',
      ),
      overview: L(
        'Kabupaten Bekasi memiliki jumlah penduduk besar dan puluhan OPD yang masing-masing sudah punya kanal digital sendiri. Tantangan utamanya bukan membangun layanan baru, melainkan menyatukan yang sudah ada ke dalam satu pengalaman yang konsisten, dengan beban informasi yang tetap terkendali dan dashboard yang membantu pimpinan memantau kinerja layanan.',
        'Bekasi Regency has a large population and dozens of government units, each already running its own digital channel. The main challenge was not building new services but unifying existing ones into one consistent experience, keeping information load manageable and giving leadership a dashboard to monitor service performance.',
      ),
      problem: [
        L(
          'Puluhan layanan OPD berjalan di aplikasi dan situs terpisah dengan gaya berbeda.',
          'Dozens of unit services ran on separate apps and sites with different styles.',
        ),
        L(
          'Volume pengaduan tinggi sehingga penanganan mudah menumpuk tanpa prioritas.',
          'High complaint volume caused backlogs without clear prioritization.',
        ),
        L(
          'Warga bingung menentukan layanan yang tepat karena penamaan tidak seragam.',
          'Citizens struggled to pick the right service due to inconsistent naming.',
        ),
        L(
          'Pimpinan tidak memiliki gambaran kinerja layanan secara real-time.',
          'Leadership lacked a real-time view of service performance.',
        ),
      ],
      objective: [
        L('Mengintegrasikan layanan lintas OPD ke dalam satu aplikasi.', 'Integrate cross-unit services into a single app.'),
        L('Menyederhanakan penamaan dan pengelompokan layanan.', 'Simplify service naming and grouping.'),
        L(
          'Menyediakan dashboard eksekutif untuk pemantauan kinerja.',
          'Provide an executive dashboard for performance monitoring.',
        ),
        L(
          'Membangun sistem prioritas dan disposisi pengaduan.',
          'Build a complaint prioritization and dispatch system.',
        ),
      ],
      type: L('Government Super App · Integrasi Multi-OPD', 'Government Super App · Multi-Unit Integration'),
      platform: L(
        'Mobile (Android & iOS) + Web Admin & Dashboard Eksekutif',
        'Mobile (Android & iOS) + Web Admin & Executive Dashboard',
      ),
      features: [
        L('Hub layanan lintas OPD dengan pencarian dan kategori.', 'Cross-unit service hub with search and categories.'),
        L(
          'Pengaduan warga dengan kategori, prioritas, dan disposisi otomatis.',
          'Citizen complaints with categories, priority, and automatic dispatch.',
        ),
        L(
          'Dashboard eksekutif: volume layanan, SLA, dan status penyelesaian.',
          'Executive dashboard: service volume, SLA, and resolution status.',
        ),
        L(
          'Manajemen konten terpusat untuk berita dan pengumuman OPD.',
          'Centralized content management for unit news and announcements.',
        ),
        L('Modul akun warga dengan riwayat permohonan.', 'Citizen account module with request history.'),
        L(
          'Kontrol hak akses berjenjang untuk admin OPD dan super admin.',
          'Tiered access control for unit admins and super admins.',
        ),
      ],
      tech: ['Figma', 'FigJam', 'Design Token', 'Usability Testing', 'Android', 'iOS', 'Web Admin', 'Executive Dashboard'],
      outcomeNote: L(
        'Integrasi membuat warga tidak lagi perlu tahu OPD mana yang menangani urusannya — cukup memilih layanan. Di sisi pemerintah, prioritas dan disposisi otomatis memangkas waktu tunggu awal, dan pimpinan memperoleh gambaran kinerja layanan tanpa menunggu laporan bulanan.',
        'Integration means residents no longer need to know which unit handles their case — they just pick a service. Internally, automatic prioritization and dispatch cut initial waiting time, and leadership sees service performance without waiting for monthly reports.',
      ),
      outcome: [
        {
          value: '30+',
          label: L('Layanan terintegrasi', 'Integrated services'),
          note: L(
            'Sebelumnya tersebar di aplikasi dan situs OPD yang berbeda.',
            'Previously scattered across separate unit apps and sites.',
          ),
        },
        {
          value: 'SLA',
          label: L('Pelacakan penyelesaian', 'Resolution tracking'),
          note: L(
            'Status dan tenggat terlihat bagi warga maupun petugas.',
            'Status and deadlines visible to both residents and staff.',
          ),
        },
        {
          value: '80+',
          label: L('Layar dirancang', 'Screens designed'),
          note: L(
            'Mencakup aplikasi warga, web admin, dan dashboard eksekutif.',
            'Covering the citizen app, web admin, and executive dashboard.',
          ),
        },
      ],
      docs: [
        {
          title: 'Mobile Apps',
          note: L(
            'Aplikasi warga dengan hub layanan lintas OPD dan pelaporan.',
            'The citizen app with a cross-unit service hub and reporting.',
          ),
        },
        {
          title: 'Web Admin',
          note: L(
            'Web admin dan dashboard eksekutif: volume layanan, SLA, dan status.',
            'Web admin and executive dashboard: service volume, SLA, and status.',
          ),
        },
      ],
      gallery: [
        L('Dashboard Eksekutif', 'Executive Dashboard'),
        L('High Fidelity — Mobile', 'High Fidelity — Mobile'),
      ],
    },
  },
  {
    key: 'subang',
    label: L('Pemkab Subang', 'Subang Regency'),
    sub: L('Jawa Barat', 'West Java'),
    data: {
      ...govShared,
      name: L('Super Apps Pemkab Subang', 'Subang Regency Super App'),
      client: L('Pemerintah Kabupaten Subang', 'Subang Regency Government'),
      date: '2024',
      desc: L(
        'Super apps yang menjangkau layanan tingkat desa dan kecamatan — mendekatkan administrasi, informasi, dan pengaduan ke warga.',
        'A super app reaching village and district-level services — bringing administration, information, and complaints closer to residents.',
      ),
      overview: L(
        'Subang mencakup wilayah kota, pertanian, dan pesisir dengan layanan yang banyak bermula di tingkat desa dan kecamatan. Fokus desain adalah memindahkan tahap awal urusan administrasi ke aplikasi — pengajuan surat, informasi persyaratan, dan pelaporan — sehingga kunjungan ke kantor hanya diperlukan pada tahap akhir.',
        'Subang covers urban, agricultural, and coastal areas where many services start at the village and district level. The design focus was moving the early stages of administrative tasks into the app — letter requests, requirement information, and reporting — so an office visit is only needed at the final step.',
      ),
      problem: [
        L(
          'Urusan administrasi berjenjang dari desa ke kecamatan tanpa panduan yang jelas.',
          'Administrative tasks moved from village to district with no clear guidance.',
        ),
        L(
          'Informasi persyaratan berbeda-beda antar wilayah dan sulit diverifikasi.',
          'Requirement information differed across areas and was hard to verify.',
        ),
        L(
          'Warga bolak-balik ke kantor karena berkas kurang lengkap.',
          'Residents repeatedly returned to offices due to incomplete documents.',
        ),
        L(
          'Belum ada rekap layanan desa yang bisa dilihat kabupaten.',
          'No village-service recap was visible at the regency level.',
        ),
      ],
      objective: [
        L(
          'Memindahkan tahap awal layanan administrasi ke aplikasi.',
          'Move the early stages of administrative services into the app.',
        ),
        L(
          'Menampilkan persyaratan layanan secara jelas sebelum warga mengajukan.',
          'Show service requirements clearly before residents apply.',
        ),
        L(
          'Menghubungkan alur desa, kecamatan, dan OPD dalam satu sistem.',
          'Connect village, district, and unit flows in one system.',
        ),
        L(
          'Menyediakan rekap layanan tingkat desa bagi kabupaten.',
          'Provide village-level service recaps for the regency.',
        ),
      ],
      type: L('Government Super App · Layanan Desa & Kecamatan', 'Government Super App · Village & District Services'),
      platform: L('Mobile (Android & iOS) + Web Admin Desa/Kecamatan', 'Mobile (Android & iOS) + Village/District Web Admin'),
      features: [
        L(
          'Pengajuan surat administrasi desa dengan checklist persyaratan.',
          'Village letter requests with a requirement checklist.',
        ),
        L(
          'Informasi layanan per desa dan kecamatan yang selalu diperbarui.',
          'Continuously updated per-village and per-district service information.',
        ),
        L(
          'Pelaporan warga untuk infrastruktur dan layanan publik.',
          'Citizen reporting for infrastructure and public services.',
        ),
        L('Antrean dan status permohonan yang transparan.', 'Transparent queues and request statuses.'),
        L('Admin desa/kecamatan untuk verifikasi berkas.', 'Village/district admin for document verification.'),
        L('Rekap layanan tingkat kabupaten untuk pimpinan.', 'Regency-level service recap for leadership.'),
      ],
      tech: ['Figma', 'FigJam', 'Design Token', 'User Interview', 'Android', 'iOS', 'Web Admin'],
      outcomeNote: L(
        'Dengan persyaratan yang ditampilkan lebih dulu dan verifikasi berkas dilakukan secara daring, sebagian besar bolak-balik ke kantor desa dapat dihindari. Kabupaten juga memperoleh rekap layanan tingkat desa yang sebelumnya hanya tercatat manual.',
        'With requirements shown upfront and documents verified online, most repeat trips to the village office can be avoided. The regency also gains village-level service recaps that were previously recorded only on paper.',
      ),
      outcome: [
        {
          value: '25+',
          label: L('Layanan desa & kecamatan', 'Village & district services'),
          note: L(
            'Dari pengajuan surat hingga pelaporan infrastruktur.',
            'From letter requests to infrastructure reporting.',
          ),
        },
        {
          value: '−1 kunjungan',
          label: L('Rata-rata ke kantor', 'Average office visits'),
          note: L('Tahap pengecekan berkas dipindahkan ke aplikasi.', 'Document checking moved into the app.'),
        },
        {
          value: '70+',
          label: L('Layar dirancang', 'Screens designed'),
          note: L('Aplikasi warga dan web admin desa/kecamatan.', 'Citizen app plus village/district web admin.'),
        },
      ],
      docs: [
        {
          title: 'Mobile Apps',
          note: L(
            'Aplikasi warga: pengajuan surat desa, persyaratan, dan status permohonan.',
            'The citizen app: village letter requests, requirements, and request status.',
          ),
        },
        {
          title: 'Web Admin',
          note: L(
            'Web admin desa/kecamatan untuk verifikasi berkas dan rekap layanan.',
            'Village/district web admin for document verification and service recaps.',
          ),
        },
      ],
      gallery: [L('Alur Pengajuan Surat', 'Letter Request Flow'), L('High Fidelity — Mobile', 'High Fidelity — Mobile')],
    },
  },
]

// ── Daftar proyek ──────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: 'gov',
    name: 'Super Apps Pemerintah',
    category: L('Pemerintahan · Super Apps', 'Government · Super Apps'),
    year: '2024',
    role: 'UI/UX Designer',
    description: L(
      'Super apps layanan publik untuk warga kabupaten — informasi, pengaduan, dan layanan digital dalam satu aplikasi.',
      'Public-service super app for citizens — information, complaints, and digital services in one app.',
    ),
    thumb: 'linear-gradient(135deg,#00A991,#007163)',
    color: '#00A991',
    typo: 'Inter Display',
    tools: 'Figma · FigJam',
    variants: govVariants,
    detail: {
      ...govShared,
      name: 'Super Apps Pemerintah',
      client: L('Pemkab Takalar, Bekasi & Subang', 'Takalar, Bekasi & Subang Regency'),
      date: '2024',
      desc: L(
        'Super apps pelayanan publik yang menyatukan informasi pemerintahan, pengaduan warga, dan puluhan layanan digital ke dalam satu aplikasi inklusif.',
        'A public-service super app unifying government information, citizen complaints, and dozens of digital services in one inclusive app.',
      ),
      overview: L(
        'Super apps pelayanan publik untuk Pemerintah Kabupaten (Takalar, Bekasi, Subang) yang menyatukan informasi pemerintahan, pengaduan warga, dan puluhan layanan digital ke dalam satu aplikasi yang inklusif.',
        'A public-service super app for regency governments (Takalar, Bekasi, Subang) unifying government information, citizen complaints, and dozens of digital services in one inclusive app.',
      ),
      problem: [
        L(
          'Layanan publik tersebar di banyak kanal dan situs terpisah.',
          'Public services scattered across many separate channels and sites.',
        ),
        L(
          'Warga kesulitan mengakses informasi dan mengurus layanan pemerintah.',
          'Citizens struggle to access information and complete government services.',
        ),
        L(
          'Antarmuka harus dapat dipakai lintas usia dan tingkat literasi digital.',
          'The interface must work across ages and digital-literacy levels.',
        ),
      ],
      objective: [
        L('Menyatukan layanan warga ke dalam satu super app.', 'Unify citizen services into one super app.'),
        L('Menyusun arsitektur informasi yang jelas dan inklusif.', 'Build a clear, inclusive information architecture.'),
        L(
          'Menjaga konsistensi lintas kabupaten dengan design system.',
          'Keep consistency across regencies with a design system.',
        ),
      ],
      type: 'Government App',
      platform: 'Web + Mobile',
      features: [
        L('Arsitektur informasi untuk 30+ layanan digital.', 'Information architecture for 30+ digital services.'),
        L('Alur pengaduan warga yang sederhana & cepat.', 'A simple, fast citizen-complaint flow.'),
        L(
          'Antarmuka inklusif lintas usia & literasi digital.',
          'Inclusive interface across ages & digital literacy.',
        ),
        L('Design system untuk konsistensi lintas kabupaten.', 'A design system for cross-regency consistency.'),
      ],
      tech: ['Figma', 'FigJam', 'Design Token', 'Android', 'iOS', 'Web Admin'],
      outcome: [
        { value: '3+', label: L('Kabupaten terlayani', 'Regencies served') },
        { value: '30+', label: L('Layanan digital', 'Digital services') },
        { value: 'Web+Mobile', label: 'Platform' },
      ],
      gallery: [L('Arsitektur Informasi', 'Information Architecture'), 'High Fidelity Design'],
    },
  },
  {
    id: 'mes',
    name: 'Manufacturing Execution System',
    category: L('Enterprise · Manufaktur', 'Enterprise · Manufacturing'),
    year: '2024',
    role: 'UI/UX Designer',
    description: L(
      'Sistem monitoring & operasional produksi real-time untuk PT Harmonics Techindo Agung, Karawang.',
      'Real-time production monitoring & operations system for PT Harmonics Techindo Agung, Karawang.',
    ),
    // Maroon rata, disamakan dengan tepi mockup agar letterbox-nya tak terlihat.
    thumb: '#6B2712',
    thumbImage: '/assets/harmonics-mes.jpg',
    color: '#FC5822',
    typo: 'General Sans / Inter',
    tools: 'Figma',
    detail: {
      name: 'Manufacturing Execution System',
      client: 'PT Harmonics Techindo Agung',
      date: '2024',
      hero: '/assets/harmonics-mes.jpg',
      heroFit: 'contain',
      desc: L(
        'Sistem monitoring & operasional produksi real-time yang mengendalikan lantai produksi — dari perintah kerja hingga metrik kualitas dan OEE.',
        'A real-time production monitoring & operations system controlling the floor — from work orders to quality metrics and OEE.',
      ),
      overview: L(
        'Sistem MES untuk PT Harmonics Techindo Agung (Karawang) yang memonitor dan mengendalikan lantai produksi secara real-time — dari perintah kerja hingga metrik kualitas dan OEE.',
        'An MES for PT Harmonics Techindo Agung (Karawang) that monitors and controls the production floor in real time — from work orders to quality metrics and OEE.',
      ),
      problem: [
        L(
          'Data produksi tersebar dan sulit dipantau secara real-time.',
          'Production data was scattered and hard to monitor in real time.',
        ),
        L(
          'Operator butuh antarmuka yang cepat dibaca di lantai pabrik.',
          'Operators needed an interface that is fast to read on the factory floor.',
        ),
        L('Metrik kualitas dan efisiensi tidak terpusat.', 'Quality and efficiency metrics were not centralized.'),
      ],
      objective: [
        L('Membangun dashboard monitoring produksi real-time.', 'Build a real-time production-monitoring dashboard.'),
        L(
          'Merancang antarmuka yang jelas untuk lingkungan pabrik.',
          'Design a clear interface for the factory environment.',
        ),
        L('Memusatkan metrik OEE dan kualitas.', 'Centralize OEE and quality metrics.'),
      ],
      type: 'Enterprise System',
      platform: L('Web Dashboard · Layar Lantai Produksi', 'Web Dashboard · Production-Floor Displays'),
      features: [
        L('Dashboard monitoring produksi real-time.', 'Real-time production-monitoring dashboard.'),
        L('Visualisasi metrik OEE & kualitas yang terpusat.', 'Centralized OEE & quality-metric visualization.'),
        L('Status mesin & alarm dengan glanceability tinggi.', 'Machine status & alarms with high glanceability.'),
        L('Antarmuka high-readability untuk lantai pabrik.', 'High-readability interface for the factory floor.'),
      ],
      tech: ['Figma', 'Design Token', 'Data Visualization', 'Web Dashboard'],
      sections: [
        {
          tag: 'RESEARCH',
          title: L('Konteks lantai produksi', 'Production-floor context'),
          body: L(
            'Memahami peran operator, supervisor, dan manajer serta kondisi lingkungan pabrik yang menuntut keterbacaan tinggi.',
            'Understanding operator, supervisor, and manager roles plus factory conditions that demand high readability.',
          ),
          label: L('Riset Lapangan', 'Field Research'),
        },
        {
          tag: 'WIREFRAME',
          title: L('Prioritas informasi kritikal', 'Prioritizing critical information'),
          body: L(
            'Menyusun dashboard yang menonjolkan status mesin, alarm, dan throughput dengan glanceability tinggi.',
            'Designing a dashboard that surfaces machine status, alarms, and throughput at a glance.',
          ),
          label: 'Dashboard Wireframes',
        },
        {
          tag: 'HIGH FIDELITY',
          title: L('Monitoring real-time', 'Real-time monitoring'),
          body: L(
            'Visualisasi data yang padat namun terbaca, dengan status berwarna dan grafik OEE yang jelas.',
            'Dense yet legible data visualization with color-coded status and clear OEE charts.',
          ),
          label: 'High Fidelity Design',
        },
      ],
      outcome: [
        { value: '+27%', label: L('Visibilitas OEE', 'OEE visibility') },
        { value: 'Real-time', label: L('Monitoring produksi', 'Production monitoring') },
        { value: '60+', label: L('Layar & widget', 'Screens & widgets') },
      ],
      gallery: ['Dashboard Wireframes', 'High Fidelity Design'],
    },
  },
  {
    id: 'rumahwow',
    name: 'RumahWOW',
    category: L('Marketplace Properti', 'Property Marketplace'),
    year: '2023',
    role: 'UI/UX Designer',
    description: L(
      'Property marketplace & listing platform (BSD) untuk pencarian dan pemasaran properti.',
      'Property marketplace & listing platform (BSD) for searching and marketing properties.',
    ),
    thumb: 'linear-gradient(135deg,#B07A3C,#E2BB84)',
    color: '#E2BB84',
    typo: 'General Sans / Inter',
    tools: 'Figma',
    detail: {
      name: 'RumahWOW',
      client: 'RumahWOW, BSD',
      date: '2023',
      desc: L(
        'Property marketplace & listing platform dengan pencarian yang kuat, filter cerdas, dan halaman listing yang meyakinkan untuk mempertemukan pembeli dan agen.',
        'A property marketplace & listing platform with powerful search, smart filters, and convincing listing pages that connect buyers and agents.',
      ),
      overview: L(
        'RumahWOW — property marketplace dan listing platform di BSD dengan pencarian yang kuat, filter cerdas, dan halaman listing yang meyakinkan untuk mempertemukan pembeli dan agen.',
        'RumahWOW — a property marketplace and listing platform in BSD with powerful search, smart filters, and convincing listing pages that connect buyers and agents.',
      ),
      problem: [
        L(
          'Pencarian properti lama lambat dan hasilnya kurang relevan.',
          'The old property search was slow and returned irrelevant results.',
        ),
        L(
          'Halaman listing tidak menonjolkan informasi keputusan utama.',
          'Listing pages did not surface key decision information.',
        ),
        L('Agen sulit mengelola listing mereka.', 'Agents struggled to manage their listings.'),
      ],
      objective: [
        L('Membangun pencarian dan filter yang intuitif.', 'Build intuitive search and filters.'),
        L('Merancang halaman listing yang mengonversi.', 'Design listing pages that convert.'),
        L('Menyediakan dashboard agen yang sederhana.', 'Provide a simple agent dashboard.'),
      ],
      type: 'Web Marketplace',
      platform: L('Web · Responsif Mobile', 'Web · Mobile Responsive'),
      features: [
        L('Pencarian & filter properti yang cepat dan relevan.', 'Fast, relevant property search & filters.'),
        L('Halaman listing dengan galeri imersif & peta.', 'Listing pages with immersive gallery & map.'),
        L('Ringkasan keputusan utama yang mudah dipindai.', 'Scannable key-decision summaries.'),
        L('Dashboard agen untuk mengelola listing.', 'Agent dashboard to manage listings.'),
      ],
      tech: ['Figma', 'Design System', 'User Research', 'Web Responsive'],
      sections: [
        {
          tag: 'RESEARCH',
          title: L('Perilaku pencari properti', 'Property-seeker behavior'),
          body: L(
            'Menganalisis bagaimana pengguna membandingkan properti dan sinyal apa yang mendorong keputusan mereka.',
            'Analyzing how users compare properties and which signals drive their decisions.',
          ),
          label: 'User Research',
        },
        {
          tag: 'USER FLOW',
          title: L('Dari pencarian ke kontak agen', 'From search to agent contact'),
          body: L(
            'Merancang alur yang mulus dari pencarian, penyaringan, hingga menghubungi agen tanpa friksi.',
            'Designing a smooth flow from search and filtering to contacting an agent without friction.',
          ),
          label: 'Search Flow',
        },
        {
          tag: 'HIGH FIDELITY',
          title: L('Listing yang meyakinkan', 'Convincing listings'),
          body: L(
            'Galeri imersif, ringkasan cepat, dan peta terintegrasi dalam tata letak yang lapang.',
            'Immersive galleries, quick summaries, and integrated maps in a spacious layout.',
          ),
          label: 'Listing Page Design',
        },
      ],
      outcome: [
        { value: '+52%', label: L('Kontak ke agen', 'Agent contacts') },
        { value: '2×', label: L('Kecepatan pencarian', 'Search speed') },
        { value: '30+', label: L('Komponen UI', 'UI components') },
      ],
      gallery: ['Search Flow', 'Listing Page Design'],
    },
  },
  {
    id: 'prestige',
    name: 'Prestige Rentals',
    category: L('Rental · Internasional', 'Rental · International'),
    year: '2024',
    role: 'UI/UX Designer',
    description: L(
      'Vehicle & accommodation rental platform (Australia) — pengalaman sewa multi-kategori kelas premium.',
      'Vehicle & accommodation rental platform (Australia) — a premium multi-category rental experience.',
    ),
    thumb: 'linear-gradient(135deg,#7E5326,#9A6634)',
    color: '#7E5326',
    typo: 'General Sans / Inter',
    tools: 'Figma',
    detail: {
      name: 'Prestige Rentals',
      client: 'Prestige Rentals, Australia',
      date: '2024',
      desc: L(
        'Platform penyewaan kendaraan dan akomodasi dengan satu pengalaman yang konsisten dan premium lintas kategori untuk audiens internasional.',
        'A vehicle & accommodation rental platform with one consistent, premium experience across categories for an international audience.',
      ),
      overview: L(
        'Prestige Rentals — platform penyewaan kendaraan dan akomodasi di Australia dengan satu pengalaman yang konsisten dan premium lintas kategori.',
        'Prestige Rentals — a vehicle and accommodation rental platform in Australia with one consistent, premium experience across categories.',
      ),
      problem: [
        L(
          'Setiap kategori sewa punya kebutuhan berbeda namun harus konsisten.',
          'Each rental category has different needs yet must feel consistent.',
        ),
        L('Sistem harga dan durasi cukup rumit.', 'Pricing and duration logic were fairly complex.'),
        L('Kepercayaan antara pemilik dan penyewa perlu dibangun.', 'Trust between owners and renters needed to be built.'),
        L('Produk internasional menuntut standar UX global.', 'An international product demanded global UX standards.'),
      ],
      objective: [
        L('Membangun design system fleksibel lintas kategori.', 'Build a flexible design system across categories.'),
        L('Merancang alur harga dan durasi yang jelas.', 'Design clear pricing and duration flows.'),
        L('Menambahkan elemen kepercayaan (review, verifikasi).', 'Add trust elements (reviews, verification).'),
      ],
      type: 'Web Application',
      platform: L('Web · Responsif Mobile', 'Web · Mobile Responsive'),
      features: [
        L('Komponen modular untuk kendaraan & akomodasi.', 'Modular components for vehicles & accommodation.'),
        L('Alur sewa dengan sinyal kepercayaan di tiap langkah.', 'Rental flow with trust signals at every step.'),
        L('Sistem harga & durasi yang mudah dipahami.', 'Easy-to-understand pricing & duration system.'),
        L('Estetika premium untuk penyewaan kelas atas.', 'Premium aesthetic for high-end rentals.'),
      ],
      tech: ['Figma', 'Design System', 'Component Library', 'Web Responsive'],
      sections: [
        {
          tag: 'DESIGN SYSTEM',
          title: L('Satu sistem, banyak kategori', 'One system, many categories'),
          body: L(
            'Membangun komponen modular yang beradaptasi untuk kendaraan dan akomodasi tanpa kehilangan konsistensi.',
            'Building modular components that adapt to vehicles and accommodation without losing consistency.',
          ),
          label: 'Design System',
        },
        {
          tag: 'USER FLOW',
          title: L('Sewa dengan percaya diri', 'Renting with confidence'),
          body: L(
            'Alur dari pemilihan durasi hingga pembayaran dengan sinyal kepercayaan di setiap langkah.',
            'A flow from selecting duration to payment with trust signals at every step.',
          ),
          label: 'Rental Flow',
        },
        {
          tag: 'HIGH FIDELITY',
          title: L('Tampilan premium', 'Premium visuals'),
          body: L(
            'Estetika mewah yang tetap fungsional untuk penyewaan kelas atas dan audiens internasional.',
            'A luxurious yet functional aesthetic for high-end rentals and an international audience.',
          ),
          label: 'High Fidelity Design',
        },
      ],
      outcome: [
        { value: 'AU', label: L('Pasar internasional', 'International market') },
        { value: '+41%', label: L('Penyelesaian sewa', 'Rental completion') },
        { value: '50+', label: L('Komponen sistem', 'System components') },
      ],
      gallery: ['Design System', 'High Fidelity Design'],
    },
  },
  {
    id: 'voltgo',
    name: 'VoltGo',
    category: L('Mobilitas · EV Charging', 'Mobility · EV Charging'),
    year: '2024',
    role: 'UI/UX Designer',
    description: L(
      'EV charging platform (Makassar) — temukan, pantau, dan bayar sesi pengisian kendaraan listrik.',
      'EV charging platform (Makassar) — find, monitor, and pay for EV charging sessions.',
    ),
    thumb: 'linear-gradient(135deg,#CD9B63,#B07A3C)',
    color: '#CD9B63',
    typo: 'General Sans / Inter',
    tools: 'Figma',
    detail: {
      name: 'VoltGo',
      client: 'VoltGo, Makassar',
      date: '2024',
      desc: L(
        'Aplikasi mobile untuk ekosistem kendaraan listrik: temukan charging station terdekat, pantau sesi pengisian real-time, dan bayar secara digital.',
        'A mobile app for the EV ecosystem: find nearby charging stations, monitor sessions in real time, and pay digitally.',
      ),
      overview: L(
        'VoltGo — aplikasi mobile untuk ekosistem kendaraan listrik di Makassar: menemukan charging station terdekat, memantau sesi pengisian real-time, dan menyelesaikan pembayaran digital.',
        'VoltGo — a mobile app for the EV ecosystem in Makassar: find nearby charging stations, monitor sessions in real time, and complete digital payments.',
      ),
      problem: [
        L(
          'Pengguna EV sulit menemukan dan memastikan ketersediaan charging station.',
          'EV users struggled to find and confirm charging-station availability.',
        ),
        L('Status pengisian tidak transparan secara real-time.', 'Charging status was not transparent in real time.'),
        L('Alur pembayaran perlu cepat dan aman.', 'The payment flow needed to be fast and secure.'),
      ],
      objective: [
        L('Menyediakan layanan berbasis lokasi yang akurat.', 'Provide accurate location-based service.'),
        L('Menampilkan monitoring sesi pengisian real-time.', 'Show real-time charging-session monitoring.'),
        L('Membuat alur pembayaran digital yang mulus.', 'Create a smooth digital payment flow.'),
      ],
      type: 'Mobile App',
      platform: 'iOS & Android',
      features: [
        L('Peta charging station dengan ketersediaan real-time.', 'Charging-station map with real-time availability.'),
        L('Monitoring sesi & indikator daya yang jelas.', 'Session monitoring & clear charge indicators.'),
        L('Pembayaran digital satu ketuk.', 'One-tap digital payment.'),
        L('Kartu station yang informatif & ringkas.', 'Informative, concise station cards.'),
      ],
      tech: ['Figma', 'Design Token', 'Location-based Service', 'iOS', 'Android'],
      sections: [
        {
          tag: 'USER FLOW',
          title: L('Dari cari station ke isi daya', 'From finding a station to charging'),
          body: L(
            'Merancang alur berbasis peta agar pengguna cepat menemukan, memesan, dan memulai sesi pengisian.',
            'Designing a map-based flow so users quickly find, reserve, and start a charging session.',
          ),
          label: 'Location-based Flow',
        },
        {
          tag: 'WIREFRAME',
          title: L('Monitoring & pembayaran', 'Monitoring & payment'),
          body: L(
            'Eksplorasi tampilan status pengisian real-time dan ringkasan biaya yang selalu terlihat.',
            'Exploring real-time charging status views and an always-visible cost summary.',
          ),
          label: 'Wireframes',
        },
        {
          tag: 'HIGH FIDELITY',
          title: L('Pengalaman mobile bersih', 'Clean mobile experience'),
          body: L(
            'Kartu station yang informatif, indikator daya yang jelas, dan pembayaran satu ketuk.',
            'Informative station cards, clear charge indicators, and one-tap payment.',
          ),
          label: 'High Fidelity Design',
        },
      ],
      outcome: [
        { value: 'Real-time', label: L('Monitoring sesi', 'Session monitoring') },
        { value: '1-tap', label: L('Pembayaran digital', 'Digital payment') },
        { value: 'iOS+Android', label: 'Mobile' },
      ],
      gallery: ['Location-based Flow', 'High Fidelity Design'],
    },
  },
  {
    id: 'tixia',
    name: 'TIXIA',
    category: 'Online Travel Agent',
    year: '2023',
    role: 'UI/UX Designer',
    description: L(
      'Online travel agent platform — booking hotel & perjalanan dengan alur transaksi yang intuitif.',
      'Online travel agent platform — hotel & trip booking with an intuitive transaction flow.',
    ),
    thumb: 'linear-gradient(135deg,#B07A3C,#9A6634)',
    color: '#9A6634',
    typo: 'General Sans / Inter',
    tools: 'Figma',
    detail: {
      name: 'TIXIA',
      client: 'TIXIA',
      date: '2023',
      desc: L(
        'Platform Online Travel Agent untuk pemesanan hotel dan perjalanan dengan alur booking yang cepat, transparan, dan menyenangkan di web maupun mobile.',
        'An Online Travel Agent platform for hotel and trip booking with a fast, transparent, and enjoyable flow on web and mobile.',
      ),
      overview: L(
        'TIXIA — platform Online Travel Agent untuk pemesanan hotel dan perjalanan dengan alur booking yang cepat, transparan, dan menyenangkan di web maupun mobile.',
        'TIXIA — an Online Travel Agent platform for hotel and trip booking with a fast, transparent, and enjoyable flow on web and mobile.',
      ),
      problem: [
        L('Alur booking panjang dengan banyak drop-off.', 'A long booking flow with high drop-off.'),
        L('Harga dan ketersediaan tidak transparan.', 'Pricing and availability were not transparent.'),
        L('Pengalaman mobile kurang optimal.', 'The mobile experience was suboptimal.'),
      ],
      objective: [
        L('Memangkas langkah pemesanan.', 'Cut down booking steps.'),
        L('Menampilkan harga dan ketersediaan secara jelas.', 'Show pricing and availability clearly.'),
        L('Merancang pengalaman mobile-first.', 'Design a mobile-first experience.'),
      ],
      type: 'Web & Mobile',
      platform: L('Web + Aplikasi Mobile', 'Web + Mobile App'),
      features: [
        L('Funnel booking ringkas dengan ringkasan biaya.', 'Concise booking funnel with a cost summary.'),
        L('Pencarian & filter yang mudah dijangkau di mobile.', 'Search & filters easy to reach on mobile.'),
        L('Kartu hotel yang kaya & kalender yang jelas.', 'Rich hotel cards & a clear calendar.'),
        L('Konfirmasi pemesanan yang meyakinkan.', 'Reassuring booking confirmations.'),
      ],
      tech: ['Figma', 'Design System', 'Mobile First', 'Web'],
      sections: [
        {
          tag: 'USER FLOW',
          title: L('Booking dalam langkah minimal', 'Booking in minimal steps'),
          body: L(
            'Menata ulang funnel booking menjadi langkah ringkas dengan ringkasan biaya yang selalu terlihat.',
            'Reworking the booking funnel into concise steps with an always-visible cost summary.',
          ),
          label: 'Booking Funnel',
        },
        {
          tag: 'WIREFRAME',
          title: L('Pencarian & hasil', 'Search & results'),
          body: L(
            'Eksplorasi tata letak hasil pencarian dengan filter yang mudah dijangkau di mobile.',
            'Exploring search-result layouts with filters easy to reach on mobile.',
          ),
          label: 'Wireframes',
        },
        {
          tag: 'HIGH FIDELITY',
          title: L('Pengalaman yang menyenangkan', 'A delightful experience'),
          body: L(
            'Kartu hotel yang kaya, kalender yang jelas, dan konfirmasi yang meyakinkan.',
            'Rich hotel cards, a clear calendar, and reassuring confirmations.',
          ),
          label: 'High Fidelity Design',
        },
      ],
      outcome: [
        { value: '−45%', label: L('Drop-off booking', 'Booking drop-off') },
        { value: '+33%', label: L('Konversi mobile', 'Mobile conversion') },
        { value: 'Web+App', label: 'Platform' },
      ],
      gallery: ['Booking Funnel', 'High Fidelity Design'],
    },
  },
]

export function getProject(id: ProjectId): Project {
  const found = projects.find((p) => p.id === id)
  // PROJECT_IDS diturunkan dari daftar yang sama, jadi ini selalu ketemu.
  if (!found) throw new Error(`Proyek "${id}" tidak terdaftar`)
  return found
}

/** Proyek berikutnya untuk navigasi di akhir studi kasus (melingkar). */
export function getNextProject(id: ProjectId): Project {
  const i = projects.findIndex((p) => p.id === id)
  return projects[(i + 1) % projects.length]!
}
