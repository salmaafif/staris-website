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
  { label: "Solutions", href: "/#solutions", sectionId: "solutions" },
  { label: "Products", href: "/products", sectionId: "products" },
  { label: "Technology", href: "/#technology", sectionId: "technology" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const hero = {
  eyebrow: "PLN partner since 2020",
  title: "Operational Reliability for Critical Electrical Infrastructure",
  accent: "Built Around Protection and Monitoring",
  description:
    "PT Staris Semesta Perkasa delivers protection and monitoring solutions that strengthen uptime, asset resilience, and field response for power system operators.",
};

export const about = {
  title: "Safeguarding the Pulse of Electrical Operations",
  description:
    "PT Staris Semesta Perkasa is a solutions company focused on improving operational reliability. Since becoming a PLN partner in 2020, the company has delivered protection and monitoring innovations for electrical infrastructure where uptime, safety, and field readiness matter most.",
  quote:
    "Reliability is not only about preventing failure, but about creating visibility before disruption happens.",
  metric: "99.9%",
  metricDescription:
    "focused on operational reliability, preventive action, and long-term asset protection.",
};

export const solutions: Feature[] = [
  {
    title: "Operational Reliability",
    description:
      "Solutions designed to reduce disturbance risk and sustain reliable performance across critical electrical assets.",
    icon: Gauge,
  },
  {
    title: "Critical Asset Protection",
    description:
      "Protection layers for exposed connection points, switchgear panels, and vulnerable field equipment.",
    icon: ShieldCheck,
  },
  {
    title: "Real-Time Monitoring",
    description:
      "Continuous monitoring for temperature, humidity, partial discharge, arc flash, and power-health indicators.",
    icon: Radar,
  },
  {
    title: "Field-Proven Implementation",
    description:
      "Deployment experience across multiple PLN-related sites and operational environments in Indonesia.",
    icon: TowerControl,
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
    "The PDF positions Moncube as a C.E.R.M.A.T. system: an intelligent monitoring asset platform integrated with AI. It focuses on early detection, continuous visibility, and faster preventive response for switchgear environments.",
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
    name: "Regional Installation Program",
    location: "NTB",
    summary: "Example implementation reference highlighted in the company profile.",
  },
  {
    name: "Operational Asset Deployment",
    location: "Manokwari",
    summary: "Field implementation reference from the PDF portfolio slides.",
  },
  {
    name: "Protection Rollout",
    location: "Timika",
    summary: "Deployment example supporting Staris field-readiness positioning.",
  },
  {
    name: "Monitoring Installation",
    location: "Merauke",
    summary: "Moncube-related installation documentation reference from the PDF.",
  },
  {
    name: "Additional Site Reference",
    location: "Nabire",
    summary: "Project footprint reference listed in the company profile material.",
  },
  {
    name: "Additional Site Reference",
    location: "Ternate",
    summary: "Portfolio coverage showing broader implementation reach.",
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
