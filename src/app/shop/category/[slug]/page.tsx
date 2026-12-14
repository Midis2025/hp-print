import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategoryBySlug } from "@/data/categories";
import { products } from "@/data/products";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ShopCatalogueClient } from "@/components/products/ShopCatalogueClient";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: category.name,
    description: category.editorialIntro,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: category.name },
          ]}
        />

        <div className="mb-8 pb-8 border-b border-[#E2E6E9] max-w-3xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#315D7D] mb-2">
            Printer Category · {category.idealFor}
          </p>
          <h1 className="pf-page-title text-[#18232D]">{category.name}</h1>
          <p className="mt-3 text-[15.5px] text-[#64748B] leading-relaxed">
            {category.editorialIntro}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-12 text-[14px] text-[#64748B]">Loading category printers...</div>
          }
        >
          <ShopCatalogueClient allProducts={products} fixedCategory={category.slug} />
        </Suspense>
      </div>
    </div>
  );
}
