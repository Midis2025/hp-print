import { Suspense } from "react";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ShopCatalogueClient } from "@/components/products/ShopCatalogueClient";

export const metadata: Metadata = {
  title: "Shop All Printers",
  description:
    "Browse the Printform demonstration catalogue of inkjet, laser, ink tank, and all-in-one printers.",
};

export default function ShopPage() {
  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs items={[{ label: "Shop" }]} />

        <div className="mb-8 pb-8 border-b border-[#E2E6E9] flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
              Demonstration Catalogue
            </p>
            <h1 className="pf-page-title text-[#18232D]">All Printers</h1>
            <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
              Filter by print technology, output capability, paper handling, and price across our{" "}
              {products.length} fictional demonstration printer models.
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="py-12 text-[14px] text-[#64748B]">Loading printer catalogue...</div>
          }
        >
          <ShopCatalogueClient allProducts={products} />
        </Suspense>
      </div>
    </div>
  );
}
