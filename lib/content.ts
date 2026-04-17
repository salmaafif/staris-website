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
<<<<<<< HEAD
    "PT Staris Semesta Perkasa merupakan perusahaan engineering and construction yang hadir untuk menjawab kebutuhan proyek dengan pendekatan kerja yang terstruktur, tenaga yang kompeten, dan orientasi kuat pada kualitas hasil.",
=======
    "PT Staris Semesta Perkasa adalah perusahaan yang bergerak di bidang engineering and construction. Perusahaan ini didirikan sebagai respons atas peluang yang terus berkembang di dunia konstruksi dan engineering di Indonesia, dengan dukungan sumber daya manusia yang berpengalaman dan kompeten di bidangnya.",
>>>>>>> origin
  quote: "Delivering quality projects to world class standards.",
  metric: "2022",
  metricDescription:
    "tahun berdirinya PT Staris Semesta Perkasa sebagaimana tercantum dalam company profile.",
};

export const companyOverview = [
  {
    title: "Didirikan",
<<<<<<< HEAD
    body: "Perusahaan resmi berdiri pada 10 Februari 2022 dan menjadi dasar pembentukan organisasi yang fokus pada kebutuhan engineering dan konstruksi yang terus berkembang di Indonesia.",
  },
  {
    title: "Bidang Usaha",
    body: "Ruang lingkup layanan mencakup engineering, general contractor, supplier, dan maintenance service, sehingga perusahaan dapat mendukung kebutuhan proyek secara lebih menyeluruh.",
  },
  {
    title: "Komitmen Kerja",
    body: "Setiap pekerjaan dijalankan dengan perencanaan yang matang, implementasi yang cermat, pengendalian yang efektif, serta perhatian pada standar K3 dan lingkungan kerja.",
  },
  {
    title: "Legalitas & Kepercayaan",
    body: "Kredibilitas perusahaan diperkuat oleh legalitas seperti SK Menkumham, surat domisili, NIB, serta dokumentasi pengujian independen yang mendukung tingkat kepercayaan klien.",
=======
    body: "PT Staris Semesta Perkasa resmi berdiri pada 10 Februari 2022 sebagai bentuk respons terhadap peluang di bidang konstruksi dan engineering yang terus berkembang di Indonesia.",
  },
  {
    title: "Bidang Usaha",
    body: "Perusahaan bergerak di bidang Engineering, General Contractor, Supplier, dan Maintenance Service dengan orientasi pada kualitas layanan dan kepuasan klien.",
  },
  {
    title: "Komitmen Kerja",
    body: "Setiap pekerjaan dijalankan dengan perencanaan yang baik, implementasi yang cermat, pengendalian yang efektif dan efisien, serta standar K3 dan lingkungan kerja yang diperhatikan.",
  },
  {
    title: "Legalitas & Kepercayaan",
    body: "Company profile juga menampilkan legalitas perusahaan seperti SK Menkumham, surat domisili, NIB, serta dokumentasi pengujian independen sebagai bagian dari kredibilitas perusahaan.",
>>>>>>> origin
  },
];

export const companyDetails = [
  {
    label: "Nama Perusahaan",
    value: "PT Staris Semesta Perkasa",
  },
  {
    label: "Tagline",
    value: "Engineering and Construction",
  },
  {
    label: "Lokasi Kantor",
    value: "Jl. Abdul Wahab Siamin Ruko Villa Bukit Mas Blok RF-11, Kecamatan Dukuh Pakis, Surabaya 60225",
  },
  {
    label: "Kontak",
    value: "starissemesta@gmail.com • +62 812 17382016",
  },
];

export const visionMission = {
<<<<<<< HEAD
  title: "Visi, Misi, & Nilai Perusahaan",
=======
  title: "Visi, misi, dan nilai perusahaan",
>>>>>>> origin
  description:
    "Landasan utama perusahaan dalam membangun kualitas layanan, arah pertumbuhan, dan standar kerja jangka panjang.",
  items: [
    {
      key: "vision",
      label: "Vision",
      heading: "Visi",
      body:
        "Menjadi pemimpin pasar regional dalam penyediaan layanan rekayasa sipil dan konstruksi bangunan.",
    },
    {
      key: "mission",
      label: "Mission",
      heading: "Misi",
      body:
        "Menjadi perusahaan konstruksi engineering kelas dunia yang menyediakan layanan efisien, terjangkau, berkelanjutan, dan cost effective dengan tingkat kualitas terbaik.",
    },
    {
      key: "values",
      label: "Values",
      heading: "Nilai",
      body:
        "Menjaga standar tertinggi dalam profesionalisme, integritas, kreativitas, dan sikap positif, serta memberikan hasil kerja yang memenuhi bahkan melampaui ekspektasi melalui solusi yang cepat, tepat, dan berkelanjutan.",
    },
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
    "Partial discharge and arc flash awareness",
    "Temperature, humidity, smoke, and thermal control monitoring",
    "Trip and close time, contact wear, current, voltage, and DC supply visibility",
    "Gateway communication to dashboard and analytics layer",
  ],
};

export const moncubeCaseStudy = {
  eyebrow: "AI-Powered Monitoring & Analysis Platform",
  title: "MonCube",
  summary:
    "AI-Powered Monitoring & Analysis Platform for Electrical Infrastructure — real-time monitoring, predictive analytics, and intelligent maintenance management.",
  intro:
    "MonCube is an end-to-end platform that connects IoT sensors on switchgears, cubicles, and transformers to AI-driven analytics — giving operators full visibility, predictive insights, and actionable maintenance workflows from a single dashboard.",
  tags: ["AI/ML", "IoT", "Industrial", "Kubernetes"],
  overviewCards: [
    {
      title: "Real-Time IoT Monitoring",
      description:
        "Continuous surveillance of electrical infrastructure through IoT sensors — temperature, partial discharge, current, voltage, and more.",
    },
    {
      title: "AI-Powered Analytics",
      description:
        "Machine learning models calculate Health, Critical, and Risk indexes to classify equipment condition and predict failures before they happen.",
    },
    {
      title: "Predictive Maintenance",
      description:
        "Shift from reactive to proactive maintenance — automated ticketing, mobile field operations, and SLA-driven resolution workflows.",
    },
    {
      title: "Business Intelligence",
      description:
        "Transform operational data into cost avoidance calculations, risk reports, and investment justification documentation.",
    },
  ],
};

export const moncubeDashboardViews = [
  {
    title: "Interactive Dashboard",
    description:
      "Real-time status per location with color-coded severity, trend graphs per parameter, and device condition classification. Operators see health indexes at a glance and drill into details instantly.",
    icon: "📊",
  },
  {
    title: "Control Room Monitoring Wall",
    description:
      "Dedicated large-screen mode built for control rooms and NOCs. Auto-refreshes data, auto-rotates between locations, and highlights critical alarms with prominent visual indicators.",
    icon: "🖥️",
  },
  {
    title: "Geographic Map View",
    description:
      "Status overlays on a geographic map — drill down from a national overview to individual cubicles. Every point carries live health data and alarm state.",
    icon: "🗺️",
  },
  {
    title: "Mobile Field Access",
    description:
      "Compact monitoring on the go — field engineers receive push notifications for critical alarms, view cubicle status, and manage tickets from their mobile devices.",
    icon: "📱",
  },
];

export const moncubeMaintenanceWorkflow = [
  {
    title: "Maintenance Ticketing",
    description:
      "Tickets auto-generated from alarms or created manually by engineers. Full lifecycle tracking with SLA enforcement.",
    bullets: [
      "Tenant, location, device, parameters, priority, SLA",
      "Reopenable if anomaly recurs",
      "History for performance evaluation",
    ],
  },
  {
    title: "Mobile App",
    description:
      "Field engineers receive real-time notifications, claim tickets, upload documentation, and update status on the go.",
    bullets: [
      "Compact monitoring per Region / Unit / Cubicle",
      "Photo upload & field notes",
      "Critical alarm push notifications",
    ],
  },
  {
    title: "Alarm & Logging",
    description:
      "Every alarm event is timestamped and stored with before/after status. Fully searchable by location, date, or anomaly type.",
    bullets: [
      "Parameter-based trigger tracking",
      "Status transition history",
      "Exportable audit trail",
    ],
  },
];

export const moncubeBusinessIntel = [
  {
    title: "Risk & Cost Calculator",
    description:
      "Automatically quantify operational risk from alarm trends and degradation curves. Compare repair-vs-replace scenarios with evidence-based cost models.",
    bullets: [
      "Compound risk scoring from alarm frequency & degradation",
      "Side-by-side: maintenance cost vs. full replacement",
      "Operational loss & downtime revenue impact",
      "Auto-generated investment justification documents",
    ],
  },
  {
    title: "Automated Executive Reports",
    description:
      "Scheduled weekly and monthly intelligence briefs — synthesizing alarm data, health trends, and financial impact into presentation-ready formats.",
    bullets: [
      "Weekly brief: alarm summaries, open tickets, degrading assets",
      "Monthly digest: HI/RI trends, downtime analysis, cost trajectory",
      "Maintenance effectiveness scoring & benchmark comparison",
      "Strategic CAPEX recommendations with supporting data",
    ],
  },
];

export const moncubeScadaIntegration = [
  {
    title: "Modbus TCP Server",
    description:
      "MonCube acts as a Modbus TCP server — existing SCADA systems pull processed data using standard Modbus read operations on port 502.",
  },
  {
    title: "SCADA-Ready Registers",
    description:
      "Health indexes, alarm states, and sensor readings are mapped to Modbus registers — plug-and-play for any SCADA/HMI system.",
  },
  {
    title: "Bridge Legacy & Modern",
    description:
      "Existing SCADA infrastructure gains AI-powered insights and predictive analytics without replacing any hardware or control systems.",
  },
];

export const moncubePlatformFeatures = [
  {
    title: "Multi-Tenancy",
    description: "Serve multiple business units from one centralized system.",
    bullets: [
      "Data, user, alarm & dashboard isolation",
      "Location grouping: region → unit → cubicle",
      "Per-tenant rule & alarm configuration",
    ],
  },
  {
    title: "Security & Access",
    description: "Role-based access control for every user type.",
    bullets: [
      "Roles: Admin, Engineer, Viewer",
      "Tenant-based data isolation",
      "Monitoring only — no device control",
    ],
  },
  {
    title: "Responsive Web & Mobile",
    description: "Access from desktop, tablet, or mobile with optimized UX.",
    bullets: [
      "Lightweight monitoring interface",
      "Fast load times & real-time updates",
      "Native mobile app with push notifications",
    ],
  },
];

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
  address:
    "Jl. Abdul Wahab Siamin Ruko Villa Bukit Mas Blok RF-11, Kecamatan Dukuh Pakis, Surabaya 60225",
  email: "starissemesta@gmail.com",
  phone: "+62 812 17382016",
  socials: [
    { label: "Email", href: "mailto:starissemesta@gmail.com" },
    { label: "WhatsApp", href: "https://wa.me/6281217382016" },
  ],
};
