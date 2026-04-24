import { LucideIcon } from "lucide-react";

export type SectionId =
  | "home"
  | "solutions"
  | "products"
  | "technology"
  | "projects"
  | "contact";

export interface NavItem {
  label: string;
  href: string;
  sectionId?: SectionId;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  visual?: "reliability" | "protection" | "monitoring" | "implementation";
}

export interface Product {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  featured?: boolean;
  bullets: string[];
  stats?: string[];
}

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProjectReference {
  name: string;
  location: string;
  summary: string;
  image: string;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
  socials: Array<{ label: string; href: string }>;
}

export interface SiteMetadata {
  title: string;
  description: string;
}
