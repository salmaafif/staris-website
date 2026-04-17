import {
  Activity,
  BadgeCheck,
  Bolt,
  BrainCircuit,
  Cable,
  Eye,
  Gauge,
  LockKeyhole,
  Orbit,
  Radar,
  ShieldCheck,
  Siren,
  TowerControl,
  Waves,
  Zap,
} from "lucide-react";
import type {
  Benefit,
  ContactInfo,
  Feature,
  NavItem,
  Product,
  ProjectReference,
  SiteMetadata,
} from "@/lib/types";

export const siteMetadata: SiteMetadata = {
  title: "PT Staris Semesta Perkasa | Profil Perusahaan",
  description:
    "PT Staris Semesta Perkasa adalah mitra keandalan yang menghadirkan proteksi, monitoring, dan dukungan implementasi lapangan untuk aset kelistrikan kritikal.",
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/", sectionId: "home" },
  { label: "Produk", href: "/products", sectionId: "products" },
  { label: "Tentang Kami", href: "/about" },
];

export const hero = {
  eyebrow: "",
  title: "Operasi Lebih Andal",
  accent: "Siap di lapangan.",
  description:
    "PT Staris Semesta Perkasa membantu operator melalui proteksi, monitoring, dan kemampuan implementasi lapangan untuk meningkatkan uptime, ketahanan aset, dan respons preventif.",
};

export const about = {
  title: "Tentang PT Staris Semesta Perkasa",
  description:
    "PT Staris Semesta Perkasa adalah perusahaan yang bergerak di bidang jasa dan solusi untuk mendukung peningkatan keandalan operasional mitra. Sejak menjadi mitra PLN pada tahun 2020, perusahaan berfokus pada solusi proteksi dan monitoring untuk infrastruktur kelistrikan.",
  quote: "Solusi yang tepat membantu operasi tetap andal, aman, dan siap menghadapi gangguan.",
  metric: "2020",
  metricDescription:
    "awal kemitraan dengan PLN yang menjadi fondasi penguatan pengalaman implementasi di lapangan.",
};

export const visionMission = {
  vision:
    "Menjadi mitra terpercaya dalam meningkatkan keandalan operasional kelistrikan melalui solusi proteksi dan monitoring yang tepat guna.",
  missions: [
    "Menyediakan solusi proteksi yang membantu mengurangi gangguan pada aset kelistrikan.",
    "Menghadirkan sistem monitoring yang mendukung deteksi dini dan tindakan preventif secara lebih cepat.",
    "Membangun kerja sama jangka panjang dengan pelayanan yang andal dan kesiapan implementasi di lapangan.",
  ],
};

export const aboutFocus = {
  title: "Fokus Perusahaan",
  description:
    "PT Staris Semesta Perkasa berfokus pada peningkatan keandalan operasional melalui solusi proteksi dan monitoring. Pengalaman sebagai mitra PLN sejak 2020 memperkuat posisi perusahaan dalam menghadirkan solusi yang relevan dengan kebutuhan lapangan.",
};

export const differentiators: Feature[] = [
  {
    title: "Kemitraan tepercaya",
    description:
      "Ditopang pengalaman kolaborasi jangka panjang dan pendekatan delivery yang dirancang untuk kebutuhan operasional.",
    icon: Gauge,
    visual: "reliability",
  },
  {
    title: "Keahlian proteksi",
    description:
      "Fokus menurunkan risiko gangguan pada titik kelistrikan yang terekspos dan peralatan lapangan yang rentan.",
    icon: ShieldCheck,
    visual: "protection",
  },
  {
    title: "Kesiapan monitoring",
    description:
      "Lapisan monitoring untuk menampilkan sinyal early warning dan mempercepat tindakan preventif.",
    icon: Radar,
    visual: "monitoring",
  },
  {
    title: "Eksekusi lapangan",
    description:
      "Pengalaman implementasi dan dukungan yang siap bermitra di berbagai site operasional di Indonesia.",
    icon: TowerControl,
    visual: "implementation",
  },
];

export const salesHighlights: Feature[] = [
  {
    title: "Mitra PLN sejak 2020",
    description:
      "Proof point kemitraan yang menunjukkan kesiapan delivery dan pemahaman kebutuhan operasional kelistrikan.",
    icon: Gauge,
    visual: "reliability",
  },
  {
    title: "Proteksi yang relevan di lapangan",
    description:
      "Solusi proteksi untuk menekan gangguan eksternal pada titik sambungan serta panel RTU/keypoint yang rentan.",
    icon: ShieldCheck,
    visual: "protection",
  },
  {
    title: "Monitoring early warning terukur",
    description:
      "Visibilitas real-time yang membantu deteksi dini, mempercepat respons preventif, dan menjaga uptime aset kritikal.",
    icon: Radar,
    visual: "monitoring",
  },
  {
    title: "Implementasi end-to-end",
    description:
      "Pendekatan dari asesmen hingga dukungan pasca-instalasi—membantu integrasi berjalan rapi dan siap operasional.",
    icon: TowerControl,
    visual: "implementation",
  },
];

export const capabilities: Feature[] = [
  {
    title: "Asesmen & perencanaan",
    description: "Menyelaraskan kebutuhan, constraint site, dan prioritas keandalan sebelum implementasi.",
    icon: BrainCircuit,
    visual: "reliability",
  },
  {
    title: "Implementasi proteksi",
    description: "Menerapkan proteksi untuk mengurangi paparan gangguan eksternal pada kondisi lapangan.",
    icon: ShieldCheck,
    visual: "protection",
  },
  {
    title: "Deploy monitoring",
    description: "Integrasi sinyal monitoring dan visibilitas yang mendukung respons early warning.",
    icon: Radar,
    visual: "monitoring",
  },
  {
    title: "Dukungan operasi",
    description: "Mendukung handover, dokumentasi, dan koordinasi pasca-instalasi.",
    icon: LockKeyhole,
    visual: "implementation",
  },
];

export const products: Product[] = [
  {
    slug: "moncube",
    name: "Moncube Monitoring EWS",
    shortDescription:
      "Sistem monitoring early warning untuk meningkatkan keandalan switchgear dan visibilitas operasional.",
    description:
      "Moncube adalah platform monitoring untuk lingkungan switchgear yang dirancang untuk mendeteksi anomali sejak dini, menghadirkan visibilitas dashboard 24/7, dan mendukung tindakan preventif yang lebih cepat sebelum gangguan berkembang menjadi kegagalan.",
    category: "Produk Monitoring Unggulan",
    featured: true,
    bullets: [
      "Monitoring multi-parameter melalui smart sensor",
      "Dashboard monitoring real-time 24/7",
      "Analitik prediktif berbasis AI",
      "Mendukung arc, PD, kelembapan, temperatur, DC supply, dan lainnya",
    ],
    stats: ["Visibilitas 24/7", "Insight AI", "Early Warning"],
  },
  {
    slug: "cover-protector-20kv",
    name: "Cover Protector 20 kV",
    shortDescription:
      "Solusi isolasi protektif untuk titik sambungan kritikal yang terekspos pada sistem distribusi 20 kV.",
    description:
      "Lini proteksi yang dirancang untuk menurunkan gangguan eksternal akibat satwa liar, vegetasi, dan kontak lingkungan pada titik sambungan kelistrikan yang terekspos.",
    category: "Solusi Proteksi",
    bullets: [
      "Mendukung beragam konfigurasi titik sambungan",
      "Dirancang untuk penggunaan lapangan pada aset distribusi",
      "Membantu menurunkan kejadian gangguan eksternal",
    ],
  },
  {
    slug: "panel-protection-keypoints-rtu",
    name: "Proteksi Panel untuk Keypoints RTU",
    shortDescription:
      "Sistem proteksi fisik dan keamanan akses untuk panel RTU/keypoint di lapangan.",
    description:
      "Proteksi panel untuk menurunkan risiko tampering, kehilangan komponen, kerusakan wiring, dan downtime monitoring pada instalasi RTU.",
    category: "Solusi Keamanan Panel",
    bullets: [
      "Konsep akses padlock dengan password",
      "Pendekatan enclosure baja yang ter-engineer",
      "Struktur proteksi ganda untuk penggunaan lapangan",
    ],
  },
];

export const moncubeHighlight = {
  title: "Moncube sebagai Lapisan Monitoring Unggulan",
  description:
    "Moncube adalah platform monitoring aset yang terintegrasi dengan AI. Fokus utamanya adalah deteksi dini, visibilitas berkelanjutan, dan respons preventif yang lebih cepat untuk lingkungan switchgear.",
  bullets: [
    "Awareness partial discharge dan arc flash",
    "Monitoring temperatur, kelembapan, asap, dan kontrol termal",
    "Visibilitas trip & close time, keausan kontak, arus, tegangan, dan DC supply",
    "Komunikasi gateway menuju dashboard dan lapisan analitik",
  ],
};

export const technology: Feature[] = [
  { title: "Partial Discharge", description: "Mendeteksi indikasi awal penurunan isolasi sebelum terjadi breakdown.", icon: Waves },
  { title: "Arc Flash", description: "Memantau kejadian abnormal yang terkait risiko flash dan kebakaran.", icon: Zap },
  { title: "Kesehatan DC Supply", description: "Melacak kondisi catu daya pendukung yang memengaruhi kesiapan switching.", icon: Activity },
  { title: "Temperatur", description: "Memantau peningkatan panas pada titik kritis dan area cubicle.", icon: Bolt },
  { title: "Kelembapan", description: "Mendeteksi kondisi lingkungan yang mempercepat degradasi isolasi.", icon: Eye },
  { title: "Smoke Detection", description: "Menambah visibilitas kejadian melalui sinyal peringatan asap.", icon: Siren },
  { title: "Trip & Close Time", description: "Memberi insight timing untuk membantu mengidentifikasi isu mekanisme.", icon: Orbit },
  { title: "Arus & Tegangan", description: "Mendukung visibilitas operasional pada aset yang dimonitor.", icon: Cable },
  { title: "Keausan Kontak", description: "Mendeteksi risiko terkait keausan sebelum menjadi kegagalan.", icon: BadgeCheck },
  { title: "Thermal Camera", description: "Menambah visibilitas hotspot saat diperlukan review berbasis citra.", icon: BrainCircuit },
];

export const benefits: Benefit[] = [
  {
    title: "Keandalan meningkat",
    description: "Mendukung kontinuitas layanan yang lebih stabil dan intervensi preventif yang lebih cepat.",
    icon: Zap,
  },
  {
    title: "Downtime berkurang",
    description: "Membantu membatasi durasi gangguan dan jendela interupsi akibat pekerjaan pemeliharaan.",
    icon: Gauge,
  },
  {
    title: "Efisiensi operasional",
    description: "Mengarahkan inspeksi dan respons dari reaktif menjadi pengambilan keputusan berbasis monitoring.",
    icon: Activity,
  },
  {
    title: "Keselamatan aset lebih baik",
    description: "Memperkuat perlindungan bagi petugas lapangan dan peralatan kritikal pada lingkungan menantang.",
    icon: ShieldCheck,
  },
  {
    title: "Dokumentasi digital",
    description: "Membentuk log monitoring dan visibilitas kejadian untuk mendukung analisis yang terlacak.",
    icon: LockKeyhole,
  },
  {
    title: "Skalabilitas terjaga",
    description: "Pendekatan yang terstruktur dan dapat berkembang sesuai kebutuhan monitoring dan proteksi.",
    icon: TowerControl,
  },
];

export const projects: ProjectReference[] = [
  {
    name: "NTB",
    location: "NTB",
    summary: "Contoh implementasi yang ditampilkan pada company profile.",
    image: "/pdf-previews/page-33.png",
  },
  {
    name: "Manokwari",
    location: "Manokwari",
    summary: "Implementasi lapangan.",
    image: "/pdf-previews/page-34.png",
  },
  {
    name: "Nabire",
    location: "Nabire",
    summary: "Referensi footprint proyek yang tercantum pada materi company profile.",
    image: "/pdf-previews/page-35.png",
  },
  {
    name: "Timika",
    location: "Timika",
    summary: "Contoh deployment untuk memperkuat positioning kesiapan lapangan Staris.",
    image: "/pdf-previews/page-37.png",
  },
  {
    name: "Tobelo",
    location: "Tobelo",
    summary: "Cakupan portofolio yang menunjukkan jangkauan implementasi.",
    image: "/pdf-previews/page-38.png",
  },
  {
    name: "Ternate",
    location: "Ternate",
    summary: "Cakupan portofolio yang menunjukkan jangkauan implementasi.",
    image: "/pdf-previews/page-39.png",
  },
];

export const partnership = {
  title: "Kemitraan Tepercaya bersama PLN",
  description:
    "Company profile menyatakan PT Staris Semesta Perkasa telah menjadi mitra PLN sejak 2020. Relasi ini menjadi proof point utama untuk membangun kepercayaan dan kesiapan implementasi di lapangan.",
};

export const moncubeCapabilities = [
  "Monitoring partial discharge (PD)",
  "Monitoring arc flash",
  "Kesehatan DC supply",
  "Monitoring temperatur dan kelembapan",
  "Smoke detection",
  "Analisis trip & close time",
  "Monitoring arus dan tegangan",
  "Monitoring keausan kontak (contact wear)",
  "Zoning monitoring untuk kabel dan busbar",
  "Dukungan thermal camera",
];

export const moncubeTimeline = [
  {
    title: "Lapisan Sensor",
    description:
      "Sensor menangkap PD, arc, kelembapan, temperatur, dan data pendukung lain pada level cubicle.",
  },
  {
    title: "Receiver & Gateway",
    description:
      "Receiver dan modul komunikasi gateway mengumpulkan, menormalkan, dan meneruskan sinyal monitoring.",
  },
  {
    title: "Visibilitas Dashboard",
    description:
      "Operator mengakses tampilan monitoring, tren kejadian, dan indikator kondisi melalui dashboard.",
  },
  {
    title: "Alert & Analisis",
    description:
      "Sinyal early warning dan analisis berbantuan AI membantu tindakan preventif sebelum gangguan berkembang menjadi kegagalan besar.",
  },
];

export const moncubeChallenges: Benefit[] = [
  {
    title: "Keterbatasan inspeksi manual",
    description:
      "Pemeriksaan berkala tidak selalu menangkap indikasi dini; anomali bisa muncul di luar jadwal inspeksi.",
    icon: Eye,
  },
  {
    title: "Risiko gangguan yang berkembang cepat",
    description:
      "Partial discharge, kelembapan tinggi, atau arc dapat meningkat dalam waktu singkat tanpa peringatan yang terlihat.",
    icon: Siren,
  },
  {
    title: "Keterlambatan respons dan eskalasi",
    description:
      "Tanpa visibilitas real-time, tindakan preventif sering terlambat dan berdampak pada downtime serta biaya.",
    icon: Activity,
  },
];

export const moncubeImpacts: Benefit[] = [
  {
    title: "Deteksi dini yang lebih konsisten",
    description:
      "Membantu operator melihat indikasi gangguan lebih awal untuk menurunkan risiko kegagalan dan kejadian berulang.",
    icon: Radar,
  },
  {
    title: "Respons preventif lebih cepat",
    description:
      "Early warning dan event visibility membantu penentuan prioritas tindakan lapangan dan maintenance.",
    icon: Zap,
  },
  {
    title: "Dokumentasi monitoring lebih rapi",
    description:
      "Jejak data dan tren membantu analisis, evaluasi, dan pelaporan yang lebih terstruktur.",
    icon: LockKeyhole,
  },
];

export const contactInfo: ContactInfo = {
  address: "Alamat (isi sesuai alamat PT Staris Semesta Perkasa)",
  email: "info@placeholder-staris.co.id",
  phone: "+62 xxx xxxx xxxx",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};
