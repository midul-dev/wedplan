import React, { Suspense } from "react";
import { ServiceCardSkeleton } from "@/components/shared/ServiceCardSkeleton";
import { AllServices } from "@/app/(public)/services/_components/allServices";
import { apiFetch } from "@/lib/apis/public-api";
import type { ApiResponse, IWeddingService } from "@/types/wedding";

export const metadata = {
  title: "Browse Services — WedPlan",
  description:
    "Compare private estates, documentary photographers, florists, and couture ateliers for your celebration.",
};

interface BrowseServicesPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    location?: string;
    sortBy?: string;
  }>;
}

export default async function BrowseServicesPage({
  searchParams,
}: BrowseServicesPageProps) {
  const params = await searchParams;
  const query = new URLSearchParams({
    isActive: "true",
    status: "approved",
  });
  if (params.q) query.set("search", params.q);
  if (params.category && params.category !== "all") {
    query.set("category", params.category);
  }
  if (params.location && params.location !== "all") {
    query.set("location", params.location);
  }
  if (params.sortBy && params.sortBy !== "featured") {
    query.set("sortBy", params.sortBy);
  }

  let activeServices: IWeddingService[] = [];

  try {
    const res = await apiFetch<ApiResponse<IWeddingService[]>>(
      `/service?${query.toString()}`,
      { cache: "no-store" }
    );
    activeServices = res.data ?? [];
  } catch {
    activeServices = [];
  }

  return (
    <div className="w-full min-h-screen bg-[#FFFFFF] flex flex-col overflow-x-clip">
      {/* 1. Header Band */}
      <div className="w-full bg-[#F7F6F3] border-b border-[#E4E4E7] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <p className="font-sans text-xs font-medium text-[#881337]">
            Wedding directory
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#18181B]">
            Browse wedding services
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#52525B] max-w-2xl leading-relaxed">
            Compare private estates, documentary photographers, florists, and
            couture ateliers for your celebration.
          </p>
        </div>
      </div>

      {/* 2. Client Interactive Directory */}
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ServiceCardSkeleton key={idx} />
            ))}
          </div>
        }
      >
        <AllServices activeServices={activeServices} />
      </Suspense>
    </div>
  );
}
