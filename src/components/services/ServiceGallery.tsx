"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Store } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceGalleryProps {
  images: string[];
  title: string;
}

export function ServiceGallery({ images, title }: ServiceGalleryProps) {
  const galleryImages = images && images.length > 0 ? images : [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeImage = galleryImages[selectedIndex] || galleryImages[0] || "";
  const hasMultiple = galleryImages.length > 1;

  const handlePrev = () => {
    if (!hasMultiple) return;
    setSelectedIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    setSelectedIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="space-y-4 w-full">
      {/* Primary Aspect 4/3 Large Image Display */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7F6F3] border border-[#E4E4E7]">
        {activeImage ? (
          <Image
            src={activeImage}
            alt={`${title} — photograph ${selectedIndex + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-opacity duration-300 ease-out"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#52525B]">
            <Store className="size-8" strokeWidth={1.5} />
          </div>
        )}

        {galleryImages.length > 0 && (
          <>
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#18181B]/30 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex size-9 items-center justify-center rounded-lg bg-[#FFFFFF]/90 border border-[#E4E4E7] text-[#18181B] hover:border-[#881337] hover:text-[#881337] transition-colors duration-200 cursor-pointer"
                >
                  <ChevronLeft className="size-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex size-9 items-center justify-center rounded-lg bg-[#FFFFFF]/90 border border-[#E4E4E7] text-[#18181B] hover:border-[#881337] hover:text-[#881337] transition-colors duration-200 cursor-pointer"
                >
                  <ChevronRight className="size-4" strokeWidth={1.5} />
                </button>
              </>
            )}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#18181B]/75 backdrop-blur-sm text-white text-xs font-sans font-medium tabular-nums">
              {selectedIndex + 1} / {galleryImages.length}
            </div>
          </>
        )}
      </div>

      {/* Clickable Thumbnail Strip */}
      {hasMultiple && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {galleryImages.map((img, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "relative aspect-[4/3] w-20 sm:w-24 shrink-0 overflow-hidden rounded-lg bg-[#F7F6F3] border transition-opacity duration-200 cursor-pointer focus:outline-hidden",
                  isSelected
                    ? "ring-2 ring-[#881337] ring-offset-2 border-transparent opacity-100"
                    : "border-[#E4E4E7] opacity-65 hover:opacity-100"
                )}
                aria-label={`View photo ${idx + 1}`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
