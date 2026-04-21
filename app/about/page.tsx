import type { Metadata } from "next";
import { AboutPageSections } from "@/components/sections/about/about-page";

export const metadata: Metadata = {
  title: "About | PT Staris Semesta Perkasa",
  description:
    "Company overview and partnership narrative for PT Staris Semesta Perkasa.",
};

export default function AboutPage() {
  return <AboutPageSections />;
}
