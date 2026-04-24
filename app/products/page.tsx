import type { Metadata } from "next";
import { ProductsPageSections } from "@/components/sections/products/products-page";

export const metadata: Metadata = {
  title: "Produk | PT Staris Semesta Perkasa",
  description:
    "Jelajahi Moncube, Cover Protector 20 kV, serta solusi proteksi panel dari PT Staris Semesta Perkasa.",
};

export default function ProductsPage() {
  return <ProductsPageSections />;
}
