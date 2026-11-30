import React from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { resolveProfileImage } from "@/lib/utils";
import type { WeddingService } from "@/types/wedding";

interface VendorInfoCardProps {
  service: WeddingService;
}

export function VendorInfoCard({ service }: VendorInfoCardProps) {
  const isPremium = service.vendorTier === "premium";

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const vendorAvatarSrc = resolveProfileImage(undefined, service);

  return (
    <div className="p-5 bg-[#F7F6F3] border border-[#E4E4E7] rounded-xl space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="size-11 border border-[#E4E4E7] shrink-0">
            {vendorAvatarSrc && (
              <AvatarImage src={vendorAvatarSrc} alt={service.vendorName} />
            )}
            <AvatarFallback className="bg-[#FFFFFF] text-[#881337] text-sm font-sans font-semibold">
              {getInitials(service.vendorName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h4 className="font-serif text-lg font-semibold tracking-tight text-[#18181B] leading-tight truncate">
              {service.vendorName}
            </h4>
            <p className="text-xs text-[#52525B] font-sans mt-0.5">
              Verified studio partner
            </p>
          </div>
        </div>

        {isPremium && (
          <StatusBadge
            status="Premium"
            showDot={false}
            className="shrink-0 py-0.5 px-2 text-[11px]"
          />
        )}
      </div>

      <div className="pt-3 border-t border-[#E4E4E7] space-y-2 text-xs text-[#52525B]">
        {service.vendorEmail && (
          <div className="flex items-center gap-2 min-w-0">
            <Mail
              className="size-4 text-[#52525B] shrink-0"
              strokeWidth={1.5}
            />
            <span className="truncate">{service.vendorEmail}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-botanical-sage font-medium">
          <CheckCircle2 className="size-4 shrink-0" strokeWidth={1.5} />
          <span>Verified WedPlan Partner</span>
        </div>
      </div>
    </div>
  );
}
