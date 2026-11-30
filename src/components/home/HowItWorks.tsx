import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, CalendarCheck2, ShieldCheck } from "lucide-react";
import {
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/shared/MotionSection";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    step: "01",
    title: "Discover & Compare",
    subtitle: "Curated visual portfolios",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?auto=format&fit=crop&w=1200&q=80",
    description:
      "Explore vetted estates, photographers, and florists with transparent pricing, capacity notes, and itemized inclusions.",
  },
  {
    step: "02",
    title: "Request Your Date",
    subtitle: "Direct calendar inquiries",
    icon: CalendarCheck2,
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    description:
      "Send your celebration date, guest count, and event vision directly to each vendor without awkward back-and-forth emails.",
  },
  {
    step: "03",
    title: "Track & Confirm",
    subtitle: "One cohesive ledger",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1200&q=80",
    description:
      "Monitor approval statuses, compare confirmed proposals, and keep your entire wedding vendor roster organized in one place.",
  },
];

export function HowItWorks() {
  return (
    <div className="w-full bg-[#F7F6F3] border-t border-[#E4E4E7]">
      <MotionSection
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2">
            <p className="font-sans text-xs font-medium text-[#881337]">
              Three-step booking
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]">
              How WedPlan works
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#52525B] leading-relaxed">
              From initial discovery to confirmed celebration dates, coordinate
              every vendor inquiry with effortless clarity
            </p>
          </div>

          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-lg h-10 px-5 text-sm font-medium border-[#E4E4E7] bg-[#FFFFFF] text-[#18181B] hover:border-[#881337] hover:text-[#881337] transition-colors duration-200 shrink-0 self-start md:self-auto"
            )}
          >
            <span>Explore directory</span>
            <ArrowRight className="size-4 ml-1.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* 3 Photo-Backed Architectural Step Cards */}
        <MotionStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <MotionStaggerItem
                key={s.step}
                className="group flex flex-col overflow-hidden bg-[#FFFFFF] border border-[#E4E4E7] hover:border-[#881337]/40 rounded-xl transition-colors duration-200"
              >
                {/* Top Editorial Photo Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#18181B]">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#18181B]/70 via-[#18181B]/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF]/95 text-[#881337] font-serif text-sm font-semibold tabular-nums">
                      {s.step}
                    </span>
                    <span className="font-sans text-xs font-medium text-white/90">
                      {s.subtitle}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className="size-4 text-[#881337] shrink-0"
                      strokeWidth={1.5}
                    />
                    <h3 className="font-serif text-xl font-semibold tracking-tight text-[#18181B]">
                      {s.title}
                    </h3>
                  </div>

                  <p className="font-sans text-sm text-[#52525B] leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGrid>

        {/* Bottom Editorial Invitation Bar */}
        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#18181B]">
              Ready to assemble your wedding team?
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#52525B]">
              Browse verified venues, photographers, florists, and couture
              ateliers available for your celebration date.
            </p>
          </div>
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-10 px-6 text-sm font-medium transition-colors duration-200 shrink-0"
            )}
          >
            <span>Browse all services</span>
            <ArrowRight className="size-4 ml-1.5" strokeWidth={1.5} />
          </Link>
        </div>
      </MotionSection>
    </div>
  );
}
