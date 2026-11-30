import React from "react";
import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import {
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/shared/MotionSection";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { buttonVariants } from "@/components/ui/button";
import { apiFetch } from "@/lib/apis/public-api";
import { cn } from "@/lib/utils";
import type {
  ApiResponse,
  IWeddingService,
  WeddingService,
} from "@/types/wedding";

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
      "/service?limit=6&isActive=true&status=approved",
      { cache: "no-store" }
    );
    services = res.data ?? [];
  } catch {
    services = [];
  }

  return (
    <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <SectionHeader
        eyebrow="Portfolio"
        title="Featured wedding services"
        subtitle="Venues, documentary photographers, and bespoke ateliers vetted for your celebration"
        action={
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-lg h-10 px-4 text-sm font-medium text-deep-ink border-border hover:bg-soft-pearl transition-colors"
            )}
          >
            <span>Explore all services</span>
            <ArrowRight className="size-4 ml-1.5" strokeWidth={1.5} />
          </Link>
        }
      />

      {services.length > 0 ? (
        <MotionStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <MotionStaggerItem key={service._id}>
              <ServiceCard service={toCardService(service)} className="h-full" />
            </MotionStaggerItem>
          ))}
        </MotionStaggerGrid>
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
