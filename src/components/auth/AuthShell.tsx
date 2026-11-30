import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function AuthShell({
  eyebrow = "WedPlan Studio",
  title,
  subtitle,
  children,
  footer,
  className,
}: AuthShellProps) {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#F7F6F3] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-x-clip">
      <div className="w-full max-w-5xl mx-auto bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Photography Column (5 Cols on Desktop) */}
        <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 xl:p-10 bg-[#18181B] overflow-hidden min-h-[560px]">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85"
            alt="Candlelit reception tables inside an estate wedding venue"
            fill
            priority
            sizes="42vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#18181B]/95 via-[#18181B]/40 to-[#18181B]/45"
            aria-hidden="true"
          />

          {/* Top Editorial Eyebrow */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/20 pb-4">
            <span className="font-sans text-xs font-medium tracking-widest uppercase text-white/90">
              WedPlan
            </span>
            <span className="font-sans text-xs text-white/70">
              Wedding Directory
            </span>
          </div>

          {/* Bottom Editorial Statement & Hairline Pillars */}
          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <p className="font-serif text-3xl font-semibold tracking-tight text-white leading-tight">
                Curated venues and artisans for your celebration.
              </p>
              <p className="font-sans text-xs text-[#F7F6F3]/80 leading-relaxed">
                Every estate, studio, and atelier is reviewed for quality and
                transparent pricing.
              </p>
            </div>

            <div className="pt-4 border-t border-white/20 space-y-2 text-xs font-sans text-[#F7F6F3]/85">
              <div className="flex items-center justify-between">
                <span>Vetted vendor portfolios</span>
                <span className="text-white/60 tabular-nums">01</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Direct date inquiries</span>
                <span className="text-white/60 tabular-nums">02</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Unified booking ledger</span>
                <span className="text-white/60 tabular-nums">03</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column (7 Cols on Desktop) */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#FFFFFF]">
          <div className={cn("w-full max-w-md mx-auto space-y-6", className)}>
            {/* Heading & Subtitle */}
            <div className="space-y-2 text-left">
              <p className="font-sans text-xs font-medium text-[#881337]">
                {eyebrow}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]">
                {title}
              </h1>
              <p className="font-sans text-sm text-[#52525B] leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Form Body */}
            <div className="pt-1">{children}</div>

            {/* Optional Footer */}
            {footer && (
              <div className="pt-4 border-t border-[#E4E4E7] text-center">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
