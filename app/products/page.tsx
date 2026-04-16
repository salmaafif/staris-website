import type { Metadata } from "next";
import { ProductsPageSections } from "@/components/sections/products-page";

export const metadata: Metadata = {
  title: "Products | PT Staris Semesta Perkasa",
  description:
    "Explore Moncube, Cover Protector 20 kV, and panel protection solutions from PT Staris Semesta Perkasa.",
};

export default function ProductsPage() {
  return <ProductsPageSections />;
}
