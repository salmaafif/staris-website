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
  address: "Address placeholder for PT Staris Semesta Perkasa",
  email: "info@placeholder-staris.co.id",
  phone: "+62 xxx xxxx xxxx",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};
