import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  ReceiptText,
  CalendarCheck2,
  BookOpenCheck,
} from "lucide-react";
import {
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/shared/MotionSection";

const BENEFITS = [
  {
    number: "01",
    title: "Vetted Premier Artisans",
    highlight: "Portfolio & credential review",
    icon: ShieldCheck,
    description:
      "Every photographer, venue, and atelier on WedPlan undergoes portfolio validation, insurance checks, and background verification.",
  },
  {
    number: "02",
    title: "Transparent Package Pricing",
    highlight: "Zero hidden commissions",
    icon: ReceiptText,
    description:
      "Review clear price ranges and itemized package inclusions upfront without hidden commissions or unexpected fees.",
  },
  {
    number: "03",
    title: "Direct Date Availability",
    highlight: "24–48 hour studio response",
    icon: CalendarCheck2,
    description:
      "Submit availability inquiries directly to vendor schedules and receive documented responses tailored to your date and guest count.",
  },
  {
    number: "04",
    title: "Unified Planning Ledger",
    highlight: "Single shared workspace",
    icon: BookOpenCheck,
    description:
      "Organize quotes, keep track of confirmed bookings, and maintain clear communication with every wedding collaborator in one workspace.",
  },
];

export function WhyChooseWedPlan() {
  return (
    <div className="w-full bg-[#FFFFFF] border-t border-[#E4E4E7]">
      <MotionSection
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Portrait Frame (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full min-h-[380px] w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#18181B]">
              <Image
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85"
                alt="Couple walking together during wedding celebration"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#18181B]/85 via-[#18181B]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 space-y-2">
                <p className="font-sans text-xs font-medium text-[#F7F6F3]/80">
                  Editorial curation
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-snug">
                  Crafted for calm, deliberate celebration planning
                </p>
              </div>
            </div>
          </div>

          {/* Right Heading + 2x2 Benefit Cards (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-2 max-w-xl">
              <p className="font-sans text-xs font-medium text-[#881337]">
                The WedPlan standard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]">
                Why choose WedPlan
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#52525B] leading-relaxed">
                Replace scattered spreadsheets and opaque vendor quotes with one
                transparent, curated directory.
              </p>
            </div>

            <MotionStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {BENEFITS.map((b) => {
                const Icon = b.icon;
                return (
                  <MotionStaggerItem
                    key={b.number}
                    className="group flex flex-col justify-between p-6 bg-[#F7F6F3] border border-[#E4E4E7] hover:border-[#881337]/40 rounded-xl transition-colors duration-200 space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center justify-center size-9 rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] text-[#881337]">
                          <Icon className="size-4" strokeWidth={1.35} />
                        </div>
                        <span className="font-serif text-base font-semibold text-[#881337]/75 tabular-nums">
                          {b.number}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl font-semibold tracking-tight text-[#18181B]">
                        {b.title}
                      </h3>

                      <p className="font-sans text-sm text-[#52525B] leading-relaxed">
                        {b.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E4E4E7]">
                      <span className="font-sans text-xs font-medium text-[#18181B]">
                        {b.highlight}
                      </span>
                    </div>
                  </MotionStaggerItem>
                );
              })}
            </MotionStaggerGrid>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
