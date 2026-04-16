import type { Metadata } from "next";
import { MoncubePageSections } from "@/components/sections/moncube-page";

export const metadata: Metadata = {
  title: "Moncube Monitoring EWS | PT Staris Semesta Perkasa",
  description:
    "Moncube is the flagship monitoring solution from PT Staris Semesta Perkasa, built for early warning visibility across switchgear environments.",
};

export default function MoncubePage() {
  return <MoncubePageSections />;
}
