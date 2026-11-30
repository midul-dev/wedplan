import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { WeddingService } from "@/types/wedding";

interface ServiceCardProps {
  service: WeddingService;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const isPremiumVendor = service.vendorTier === "premium";
  const imageSrc = service.featuredImage || service.images?.[0] || "";
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(service.price) || 0);

  return (
    <article
      className={cn(
        "group flex flex-col bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl overflow-hidden transition-colors duration-200 hover:border-[#881337]/50",
        className
      )}
    >
      {/* 4/3 Aspect Image with subtle hover zoom */}
      <Link
        href={`/services/${service.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F6F3] block focus:outline-hidden"
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#52525B]">
            <Store className="size-6" strokeWidth={1.5} />
          </div>
        )}
      </Link>

      {/* Card Content: Category -> Title -> Metadata -> Price + Action */}
      <div className="flex flex-1 flex-col p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#F7F6F3] text-[#18181B] border border-[#E4E4E7] truncate">
            {service.category}
          </span>
          {isPremiumVendor && (
            <StatusBadge
              status="Featured"
              showDot={false}
              className="shrink-0 py-0.5 px-2 text-[11px]"
            />
          )}
        </div>

        <h3 className="font-serif text-xl font-semibold tracking-tight text-[#18181B] line-clamp-1 group-hover:text-[#881337] transition-colors duration-200">
          <Link
            href={`/services/${service.id}`}
            className="focus:outline-hidden"
          >
            {service.title}
          </Link>
        </h3>

        <div className="flex items-center justify-between gap-3 text-xs text-[#52525B]">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin
              className="size-4 shrink-0 text-[#52525B]"
              strokeWidth={1.5}
            />
            <span className="truncate">{service.location}</span>
          </div>
          <span className="truncate text-right font-medium text-[#18181B]/80 max-w-[45%]">
            {service.vendorName}
          </span>
        </div>

        {/* Bottom Price & Action Row */}
        <div className="pt-4 mt-auto border-t border-[#E4E4E7] flex items-center justify-between gap-4">
          <div className="font-sans tabular-nums min-w-0">
            <span className="text-lg font-semibold text-[#18181B]">
              {formattedPrice}
            </span>
            {service.priceUnit && (
              <span className="text-xs text-[#52525B] font-sans ml-1">
                /{service.priceUnit}
              </span>
            )}
          </div>

          <Link
            href={`/services/${service.id}`}
            className={cn(
              buttonVariants({ variant: "default" }),
              "shrink-0 bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-9 px-4 text-sm font-medium transition-colors duration-200"
            )}
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
