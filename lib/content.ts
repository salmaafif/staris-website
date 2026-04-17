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
  title: "PT Staris Semesta Perkasa | Reliability & Monitoring Solutions",
  description:
    "Industrial electrical protection and monitoring solutions for operational reliability, with Moncube as the flagship AI-assisted switchgear monitoring system.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "Products", href: "/products", sectionId: "products" },
  { label: "About Us", href: "/about" },
];

export const hero = {
  eyebrow: "PLN partner since 2020",
  title: "Keep Power Moving",
  accent: "See risk before it strikes.",
  description:
    "PT Staris Semesta Perkasa delivers protection and monitoring solutions that strengthen uptime, asset resilience, and field response for power system operators.",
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

export const solutions: Feature[] = [
  {
    title: "Operational Reliability",
    description:
      "Solutions designed to reduce disturbance risk and sustain reliable performance across critical electrical assets.",
    icon: Gauge,
    visual: "reliability",
  },
  {
    title: "Critical Asset Protection",
    description:
      "Protection layers for exposed connection points, switchgear panels, and vulnerable field equipment.",
    icon: ShieldCheck,
    visual: "protection",
  },
  {
    title: "Real-Time Monitoring",
    description:
      "Continuous monitoring for temperature, humidity, partial discharge, arc flash, and power-health indicators.",
    icon: Radar,
    visual: "monitoring",
  },
  {
    title: "Field-Proven Implementation",
    description:
      "Deployment experience across multiple PLN-related sites and operational environments in Indonesia.",
    icon: TowerControl,
    visual: "implementation",
  },
];

export const products: Product[] = [
  {
    slug: "moncube",
    name: "Moncube Monitoring EWS",
    shortDescription:
      "AI-assisted early warning monitoring system for switchgear reliability and operational visibility.",
    description:
      "Moncube is a smart monitoring platform for switchgear environments, designed to detect early anomalies, provide 24/7 dashboard visibility, and support faster preventive action before failures escalate.",
    category: "Flagship Monitoring Solution",
    featured: true,
    bullets: [
      "Multi-parameter smart sensor monitoring",
      "Real-time dashboard monitoring 24/7",
      "AI-based predictive analytics",
      "Supports arc, PD, humidity, temperature, DC supply, and more",
    ],
    stats: ["24/7 Visibility", "AI Insights", "Early Warning"],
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
  { title: "Partial Discharge", description: "Detects early insulation distress before breakdown develops.", icon: Waves },
  { title: "Arc Flash", description: "Monitors abnormal events linked to flash and fire risk.", icon: Zap },
  { title: "DC Supply Health", description: "Tracks support power condition that affects switching readiness.", icon: Activity },
  { title: "Temperature", description: "Observes heat buildup on critical points and cubicle zones.", icon: Bolt },
  { title: "Humidity", description: "Detects environmental conditions that accelerate insulation degradation.", icon: Eye },
  { title: "Smoke Detection", description: "Adds event visibility for fire-alarm style warning signals.", icon: Siren },
  { title: "Trip & Close Time", description: "Provides timing insight that helps reveal mechanism issues.", icon: Orbit },
  { title: "Current & Voltage", description: "Supports live operational visibility across monitored assets.", icon: Cable },
  { title: "Contact Wear", description: "Surfaces wear-related risk before it becomes a failure event.", icon: BadgeCheck },
  { title: "Thermal Camera", description: "Extends hotspot visibility where image-based review is needed.", icon: BrainCircuit },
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
    "The company profile states that PT Staris Semesta Perkasa has partnered with PLN since 2020. This relationship anchors the site’s trust narrative and should be treated as a prominent proof point throughout the experience.",
};

export const moncubeCapabilities = [
  "Partial discharge monitoring",
  "Arc flash monitoring",
  "DC supply health",
  "Temperature and humidity monitoring",
  "Smoke detection",
  "Trip and close time analysis",
  "Current and voltage monitoring",
  "Contact wear monitoring",
  "Cable and busbar zoning monitoring",
  "Thermal camera support",
];

export const moncubeTimeline = [
  {
    title: "Sensor Layer",
    description:
      "Sensors capture partial discharge, arc, humidity, temperature, and supporting equipment data at cubicle level.",
  },
  {
    title: "Receiver & Gateway",
    description:
      "Receivers and gateway communication modules collect, normalize, and forward the monitored signals.",
  },
  {
    title: "Dashboard Visibility",
    description:
      "Operators access monitoring views, event trends, and condition indicators through the dashboard interface.",
  },
  {
    title: "Alert & Analysis",
    description:
      "Early warning signals and AI-assisted analysis support preventive action before a larger failure develops.",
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
