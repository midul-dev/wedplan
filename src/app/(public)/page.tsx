import React, { Suspense } from "react";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { WhyChooseWedPlan } from "@/components/home/WhyChooseWedPlan";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServiceCardSkeleton } from "@/components/shared/ServiceCardSkeleton";
import { SectionHeader } from "@/components/shared/SectionHeader";

export const metadata = {
  title: "WedPlan — Premier Wedding Planning Platform",
  description:
    "Discover verified private venues, documentary wedding photographers, bespoke florists, and couture artisans for an unforgettable celebration.",
};

function FeaturedServicesSkeleton() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <SectionHeader
        eyebrow="Portfolio"
        title="Featured wedding services"
        subtitle="Venues, documentary photographers, and bespoke ateliers vetted for your celebration"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <ServiceCardSkeleton key={idx} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-pure-alabaster overflow-x-clip">
      {/* 1. Hero Banner with Search */}
      <HeroBanner />

      {/* 2. Soft Pearl Band of 6 Wedding Categories */}
      <CategoryGrid />

      {/* 3. Featured Wedding Services Grid */}
      <Suspense fallback={<FeaturedServicesSkeleton />}>
        <FeaturedServices />
      </Suspense>

      {/* 4. Why Choose WedPlan */}
      <WhyChooseWedPlan />

      {/* 5. Deep Ink Contrast Section: How WedPlan Works */}
      <HowItWorks />
    </div>
  );
}
