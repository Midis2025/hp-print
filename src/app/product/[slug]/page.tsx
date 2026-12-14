import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductDetailsClient } from "@/components/products/ProductDetailsClient";
import { ProductCard } from "@/components/products/ProductCard";
import { StaggerGrid } from "@/components/motion/StaggerGrid";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Printer Not Found" };

  return {
    title: `${product.name} (${product.modelNumber})`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  const specRows = [
    { label: "Model Number", value: product.modelNumber },
    { label: "Print Technology", value: product.printTechnology },
    { label: "Print Speed (Demo)", value: product.printSpeed },
    { label: "Maximum Print Resolution", value: product.maxResolution },
    { label: "Color Capability", value: product.colourCapability },
    {
      label: "Duplex Printing",
      value: product.duplexSupport ? "Automatic two-sided" : "Manual two-sided",
    },
    { label: "Multifunction", value: product.multifunction ? "Print, Scan & Copy" : "Print Only" },
    { label: "Paper Capacity", value: product.paperCapacity },
    { label: "Dimensions (W x D x H)", value: product.dimensions },
    { label: "Weight", value: product.weight },
  ];

  return (
    <div className="bg-[#F8F9F7] py-10 md:py-14">
      <div className="pf-container">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            {
              label: product.categoryLabel,
              href: `/shop/category/${product.category}`,
            },
            { label: product.name },
          ]}
        />

        <ProductDetailsClient product={product} />

        {/* Lower Details: Overview, Spec Table, Connectivity, Media, Package Contents */}
        <div className="mt-16 pt-12 border-t border-[#E2E6E9] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="pf-subheading text-[#18232D] mb-3">Product Overview</h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                {product.fullDescription}
              </p>
              <p className="mt-3 text-[12.5px] text-[#64748B]">
                All hardware descriptions and metrics above are demonstration placeholder specifications.
              </p>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] mb-3">
                Printing Features
              </h3>
              <ul className="space-y-2 text-[14.5px] text-[#475569]">
                {product.printingFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#315D7D] mt-2 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-semibold text-[#18232D] mb-3">
                Package Contents (Demo Spec)
              </h3>
              <ul className="space-y-2 text-[14.5px] text-[#475569]">
                {product.packageContents.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#64748B] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="pf-subheading text-[#18232D] mb-4">Technical Specifications</h2>
              <div className="bg-white border border-[#E2E6E9] rounded-[4px] overflow-hidden">
                <dl className="divide-y divide-[#E2E6E9] text-[14px]">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4"
                    >
                      <dt className="text-[#64748B]">{row.label}</dt>
                      <dd className="font-medium text-[#18232D]">{row.value}</dd>
                    </div>
                  ))}
                  <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4">
                    <dt className="text-[#64748B]">Connectivity Interfaces</dt>
                    <dd className="font-medium text-[#18232D]">
                      {product.connectivity.join(" · ")}
                    </dd>
                  </div>
                  <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4">
                    <dt className="text-[#64748B]">Supported Paper Sizes</dt>
                    <dd className="font-medium text-[#18232D]">
                      {product.paperSizes.join(", ")}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-[#E2E6E9]">
          <h2 className="pf-section-title text-[#18232D] mb-8">Related printers</h2>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </StaggerGrid>
        </section>
      </div>
    </div>
  );
}
