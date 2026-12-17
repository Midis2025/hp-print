import { Settings, Wifi, Wrench, ClipboardList } from "lucide-react";

const serviceItems = [
  {
    icon: Settings,
    title: "Printer Setup Assistance",
    description: "Structured preparation, USB pairing, and first-page configuration steps.",
  },
  {
    icon: Wifi,
    title: "Wireless Connectivity",
    description: "Guidance for 2.4 GHz / 5 GHz Wi-Fi joins, router changes, and discovery.",
  },
  {
    icon: Wrench,
    title: "Troubleshooting Guidance",
    description: "Practical checks for offline queues, stalled print jobs, and paper feeds.",
  },
  {
    icon: ClipboardList,
    title: "Technical Support Requests",
    description: "Submit your printer model, OS, and issue details for structured review.",
  },
];

export function ServiceStrip() {
  return (
    <section
      aria-label="Technical support highlights"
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
