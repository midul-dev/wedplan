import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface ServiceCardSkeletonProps {
  className?: string;
}

export function ServiceCardSkeleton({ className }: ServiceCardSkeletonProps) {
  return (
    <div
      className={cn(
        "flex flex-col bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl overflow-hidden",
        className
      )}
    >
      {/* 4/3 Aspect Ratio Image Skeleton */}
      <Skeleton className="aspect-[4/3] w-full rounded-none bg-[#F7F6F3]" />

      {/* Content Skeleton: Pill -> Title -> Metadata -> Price + Action */}
      <div className="flex flex-1 flex-col p-6 space-y-4">
        <Skeleton className="h-5 w-28 rounded-md bg-[#F7F6F3]" />

        <Skeleton className="h-6 w-4/5 rounded-md bg-[#F7F6F3]" />

        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-4 w-28 rounded-md bg-[#F7F6F3]" />
          <Skeleton className="h-4 w-24 rounded-md bg-[#F7F6F3]" />
        </div>

        <div className="pt-4 mt-auto border-t border-[#E4E4E7] flex items-center justify-between gap-4">
          <Skeleton className="h-6 w-20 rounded-md bg-[#F7F6F3]" />
          <Skeleton className="h-9 w-28 rounded-lg bg-[#F7F6F3]" />
        </div>
      </div>
    </div>
  );
}
