import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { MotionReveal } from "@/components/shared/MotionSection";
import { cn } from "@/lib/utils";

export function HeroBanner() {
  return (
    <section className="relative w-full min-h-[75vh] flex items-center overflow-hidden bg-[#18181B]">
      {/* Full-bleed wedding editorial photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85"
          alt="Outdoor wedding ceremony table and floral setting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle dark warm scrim for WCAG AA text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#18181B]/90 via-[#18181B]/65 to-[#18181B]/30" />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <MotionReveal
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl space-y-6 text-left"
        >
          <p className="font-sans text-xs font-medium tracking-wide text-[#F7F6F3]/80">
            Welcome to WedPlan, the premier wedding planning platform
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white">
            Find vetted venues and artisans for your wedding day
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#F7F6F3]/90 max-w-xl font-normal leading-relaxed">
            Compare private estates, documentary photographers, florists, and
            bridal ateliers with itemized pricing and direct date inquiries.
          </p>

          {/* Primary Rosewood CTA */}
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-11 px-6 text-sm font-medium transition-colors duration-200"
              )}
            >
              <span>Explore Wedding Services</span>
              <ArrowRight className="size-4 ml-2" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Minimal Inline Directory Search */}
          <div className="pt-4 max-w-2xl">
            <form
              action="/services"
              method="GET"
              className="bg-white rounded-xl p-2 border border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
            >
              <div className="sm:col-span-5 flex items-center gap-2.5 px-3 py-2 border-b sm:border-b-0 sm:border-r border-[#E4E4E7]">
                <Search
                  className="size-4 shrink-0 text-[#52525B]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  name="q"
                  aria-label="Search services"
                  placeholder="Venue, florist, photographer"
                  className="w-full min-w-0 bg-transparent font-sans text-sm text-[#18181B] placeholder:text-[#52525B]/70 focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-4 flex items-center gap-2.5 px-3 py-2">
                <MapPin
                  className="size-4 shrink-0 text-[#52525B]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  name="location"
                  aria-label="Search location"
                  placeholder="City or region"
                  className="w-full min-w-0 bg-transparent font-sans text-sm text-[#18181B] placeholder:text-[#52525B]/70 focus:outline-hidden"
                />
              </div>

              <div className="sm:col-span-3">
                <Button
                  type="submit"
                  className="w-full bg-[#18181B] hover:bg-[#27272A] text-white rounded-lg h-10 font-sans text-sm font-medium transition-colors duration-200 cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="size-4 ml-1.5" strokeWidth={1.5} />
                </Button>
              </div>
            </form>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
