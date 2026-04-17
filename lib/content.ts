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
  title: "PT Staris Semesta Perkasa | Company Profile",
  description:
    "PT Staris Semesta Perkasa is an Indonesian reliability partner delivering protection, monitoring, and field implementation support for critical electrical assets.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "Products", href: "/products", sectionId: "products" },
  { label: "About Us", href: "/about" },
];

export const hero = {
  eyebrow: "PLN partner since 2020",
  title: "Operate with Confidence",
  accent: "Reliability in the field.",
  description:
    "PT Staris Semesta Perkasa supports operators with protection, monitoring, and field implementation capabilities to strengthen uptime, asset resilience, and preventive response.",
};

export const about = {
  title: "About PT Staris Semesta Perkasa",
  description:
    "PT Staris Semesta Perkasa adalah perusahaan yang bergerak di bidang engineering and construction. Perusahaan ini didirikan sebagai respons atas peluang yang terus berkembang di dunia konstruksi dan engineering di Indonesia, dengan dukungan sumber daya manusia yang berpengalaman dan kompeten di bidangnya.",
  quote: "Delivering quality projects to world class standards.",
  metric: "2022",
  metricDescription:
    "tahun berdirinya PT Staris Semesta Perkasa sebagaimana tercantum dalam company profile.",
};

export const companyOverview = [
  {
    title: "Didirikan",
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
  title: "Visi, misi, dan nilai perusahaan",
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
    title: "Trusted partnership",
    description:
      "Anchored by long-term collaboration experience and a delivery approach built for operational environments.",
    icon: Gauge,
    visual: "reliability",
  },
  {
    title: "Protection expertise",
    description:
      "Focus on reducing disturbance risk on exposed electrical points and vulnerable field equipment.",
    icon: ShieldCheck,
    visual: "protection",
  },
  {
    title: "Monitoring readiness",
    description:
      "Monitoring layers designed to surface early warning signals and speed up preventive action.",
    icon: Radar,
    visual: "monitoring",
  },
  {
    title: "Field execution",
    description:
      "Implementation experience and partner-ready support across operational sites in Indonesia.",
    icon: TowerControl,
    visual: "implementation",
  },
];

export const capabilities: Feature[] = [
  {
    title: "Assessment & planning",
    description: "Align requirements, site constraints, and reliability priorities before deployment.",
    icon: BrainCircuit,
    visual: "reliability",
  },
  {
    title: "Protection implementation",
    description: "Deploy protection approaches that reduce exposure to external disturbances in the field.",
    icon: ShieldCheck,
    visual: "protection",
  },
  {
    title: "Monitoring deployment",
    description: "Integrate monitoring signals and visibility layers that support early warning response.",
    icon: Radar,
    visual: "monitoring",
  },
  {
    title: "Operations support",
    description: "Support handover, documentation, and partner coordination after installation.",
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
      "Protective insulation solution for critical exposed connection points in 20 kV distribution systems.",
    description:
      "A protection line designed to reduce external disturbances from wildlife, trees, and environmental contact across exposed electrical connection points.",
    category: "Protection Solution",
    bullets: [
      "Supports multiple connection-point configurations",
      "Designed for field use in distribution assets",
      "Helps reduce external disturbance events",
    ],
  },
  {
    slug: "panel-protection-keypoints-rtu",
    name: "Panel Protection for Keypoints RTU",
    shortDescription:
      "Physical and access-security system for RTU/keypoint panels in the field.",
    description:
      "Panel protection designed to reduce tampering, component loss, wiring damage, and monitoring downtime in RTU installations.",
    category: "Panel Security Solution",
    bullets: [
      "Password padlock access concept",
      "Engineered steel enclosure approach",
      "Double protection structure for field use",
    ],
  },
];

export const moncubeHighlight = {
  title: "Moncube Is the Flagship Monitoring Layer",
  description:
    "Moncube is an intelligent monitoring asset platform integrated with AI. It focuses on early detection, continuous visibility, and faster preventive response for switchgear environments.",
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
    title: "Improved Reliability",
    description: "Supports more stable service continuity and faster preventive intervention.",
    icon: Zap,
  },
  {
    title: "Reduced Downtime",
    description: "Helps limit disturbance duration and maintenance-driven interruption windows.",
    icon: Gauge,
  },
  {
    title: "Operational Efficiency",
    description: "Moves inspection and response from reactive action toward monitored decision-making.",
    icon: Activity,
  },
  {
    title: "Better Asset Safety",
    description: "Strengthens protection for field crews and critical equipment in demanding environments.",
    icon: ShieldCheck,
  },
  {
    title: "Digital Documentation",
    description: "Creates monitoring logs and event visibility that support traceable analysis.",
    icon: LockKeyhole,
  },
  {
    title: "Scalable Readiness",
    description: "Structured solutions that can expand as monitoring and protection needs grow.",
    icon: TowerControl,
  },
];

export const projects: ProjectReference[] = [
  {
    name: "NTB",
    location: "NTB",
    summary: "Example implementation reference highlighted in the company profile.",
    image: "/pdf-previews/page-33.png",
  },
  {
    name: "Manokwari",
    location: "Manokwari",
    summary: "Field implementation.",
    image: "/pdf-previews/page-34.png",
  },
  {
    name: "Nabire",
    location: "Nabire",
    summary: "Project footprint reference listed in the company profile material.",
    image: "/pdf-previews/page-35.png",
  },
  {
    name: "Timika",
    location: "Timika",
    summary: "Deployment example supporting Staris field-readiness positioning.",
    image: "/pdf-previews/page-37.png",
  },
  {
    name: "Tobelo",
    location: "Tobelo",
    summary: "Portfolio coverage showing broader implementation reach.",
    image: "/pdf-previews/page-38.png",
  },
  {
    name: "Ternate",
    location: "Ternate",
    summary: "Portfolio coverage showing broader implementation reach.",
    image: "/pdf-previews/page-39.png",
  },
];

export const partnership = {
  title: "Trusted Through PLN Collaboration",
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
