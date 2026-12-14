import { HelpCircle, Truck, ShieldCheck, Headphones } from "lucide-react";

const serviceItems = [
  {
    icon: HelpCircle,
    title: "Product Assistance",
    description: "Clear specification comparisons to match output volume and desk space.",
  },
  {
    icon: Truck,
    title: "Delivery Information",
    description: "Placeholder 2–5 business day dispatch model with protective carton transit.",
  },
  {
    icon: ShieldCheck,
    title: "Demonstration Checkout",
    description: "Safe storefront preview with no live card collection or payment processing.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Structured enquiry routing for pre-purchase guidance and office sizing.",
  },
];

export function ServiceStrip() {
  return (
    <section
      aria-label="Storefront service information"
      className="bg-white border-b border-[#E2E6E9]"
    >
      <div className="pf-container py-8 md:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {serviceItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <Icon
                  className="w-5 h-5 text-[#315D7D] shrink-0 mt-0.5 stroke-[1.6]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-[family-name:var(--font-manrope)] text-[14.5px] font-semibold text-[#18232D]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
