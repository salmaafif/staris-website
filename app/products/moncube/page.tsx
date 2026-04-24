import type { Metadata } from "next";
import { MoncubePageSections } from "@/components/sections/moncube/moncube-page";

export const metadata: Metadata = {
  title: "Moncube Monitoring EWS | PT Staris Semesta Perkasa",
  description:
    "Moncube adalah produk monitoring unggulan dari PT Staris Semesta Perkasa untuk visibilitas early warning pada lingkungan switchgear.",
};

export default function MoncubePage() {
  return <MoncubePageSections />;
}
