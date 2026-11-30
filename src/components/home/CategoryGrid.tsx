import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Building2,
  Flower2,
  UtensilsCrossed,
  Palette,
  Shirt,
  ArrowRight,
} from "lucide-react";
import {
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/shared/MotionSection";
import { ServiceCategory } from "@/types/wedding";

interface CategoryMeta {
  index: string;
  title: ServiceCategory;
  tagline: string;
  image: string;
  icon: React.ElementType;
}

const CATEGORIES_DATA: CategoryMeta[] = [
  {
    index: "01",
    title: "Photography & Videography",
    tagline: "Documentary cinema and 35mm heirloom stills",
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
    icon: Camera,
  },
  {
    index: "02",
    title: "Wedding Venues",
    tagline: "Historic châteaux, private estates, and garden pavilions",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    icon: Building2,
  },
  {
    index: "03",
    title: "Decoration & Florist",
    tagline: "Sculptural arches and organic botanical tablescapes",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80",
    icon: Flower2,
  },
  {
    index: "04",
    title: "Catering Services",
    tagline: "Seated tasting menus, patisserie, and sommelier service",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    icon: UtensilsCrossed,
  },
  {
    index: "05",
    title: "Makeup & Styling",
    tagline: "Editorial bridal hair and photographic makeup artistry",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
    icon: Palette,
  },
  {
    index: "06",
    title: "Wedding Fashion",
    tagline: "Made-to-measure couture gowns and bespoke tailoring",
    image:
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=80",
    icon: Shirt,
  },
];

export function CategoryGrid() {
  return (
    <div className="w-full bg-[#F7F6F3] border-y border-[#E4E4E7]">
      <MotionSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Editorial Heading */}
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="font-sans text-xs font-medium text-[#881337]">
            Disciplines
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]">
            Wedding service categories
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#52525B] leading-relaxed">
            Explore vetted partners across every essential discipline for your
            ceremony and reception
          </p>
        </div>

        {/* 6 Editorial Photography Category Cards */}
        <MotionStaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES_DATA.map((cat) => {
            const Icon = cat.icon;
            return (
              <MotionStaggerItem key={cat.title}>
                <Link
                  href={`/services?category=${encodeURIComponent(cat.title)}`}
                  className="group relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#18181B] transition-colors duration-200 hover:border-[#881337]"
                >
                  {/* Full-bleed Category Photography */}
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle Editorial Gradient Scrim */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#18181B]/90 via-[#18181B]/45 to-[#18181B]/20"
                    aria-hidden="true"
                  />

                  {/* Top Metadata Row */}
                  <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                    <Icon
                      className="size-5 text-white/90"
                      strokeWidth={1.25}
                    />
                    <span className="font-sans text-xs font-medium text-white/80 tabular-nums">
                      {cat.index}
                    </span>
                  </div>

                  {/* Bottom Text Overlay */}
                  <div className="relative z-10 p-5 sm:p-6 space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {cat.title}
                    </h3>
                    <div className="flex items-end justify-between gap-4 pt-2 border-t border-white/20">
                      <p className="font-sans text-xs text-white/80 leading-relaxed line-clamp-2">
                        {cat.tagline}
                      </p>
                      <span className="inline-flex items-center gap-1 shrink-0 font-sans text-xs font-medium text-white group-hover:text-[#F7F6F3] transition-colors duration-200">
                        <span>Explore</span>
                        <ArrowRight
                          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGrid>
      </MotionSection>
    </div>
  );
}
