import React from "react";
import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import { MotionSection } from "@/components/shared/MotionSection";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { buttonVariants } from "@/components/ui/button";
import { apiFetch } from "@/lib/apis/public-api";
import { cn } from "@/lib/utils";
import type { ApiResponse, IWeddingService, WeddingService } from "@/types/wedding";

function toCardService(service: IWeddingService): WeddingService {
  const imageUrl =
    service.featuredImage ||
    service.image ||
    (Array.isArray(service.images) ? service.images[0] : service.images) ||
    "";

  return {
    ...(service as unknown as WeddingService),
    id: service._id,
    featuredImage: imageUrl,
  };
}

export async function FeaturedServices() {
  let services: IWeddingService[] = [];

  try {
    const res = await apiFetch<ApiResponse<IWeddingService[]>>(
      "/service?isActive=true&status=approved",
      { cache: "no-store" }
    );
    services = res.data ?? [];
  } catch {
    services = [];
  }

  const featured = services
    .filter((s) => s.isActive === true && s.status === "approved")
    .slice(0, 6);

  return (
    <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeader
        eyebrow="Portfolio"
        title="Featured wedding services"
        subtitle="Venues, documentary photographers, and bespoke ateliers vetted for your celebration."
        action={
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-lg h-10 px-4 text-sm font-medium text-deep-ink border-border hover:bg-soft-pearl"
            )}
          >
            <span>Explore all services</span>
            <ArrowRight className="size-4 ml-1.5" strokeWidth={1.5} />
          </Link>
        }
      />

      {featured.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((service) => (
            <ServiceCard key={service._id} service={toCardService(service)} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Store}
          title="No featured services yet"
          description="Approved wedding services will appear here once published."
        />
      )}
    </MotionSection>
  );
}
