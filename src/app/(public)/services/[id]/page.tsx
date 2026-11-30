import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import {
  MapPin,
  Star,
  Users,
  Check,
  ChevronRight,
  Clock,
  Info,
  Store,
} from "lucide-react";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { VendorInfoCard } from "@/components/services/VendorInfoCard";
import { BookingRequestModal } from "@/components/services/BookingRequestModal";
import { buttonVariants } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { buildSignInUrl } from "@/lib/auth-redirect";
import { cn } from "@/lib/utils";
import type {
  ApiResponse,
  IWeddingService,
  WeddingService,
} from "@/types/wedding";
import { serverAuthFetch } from "@/lib/apis/server-api";

interface ServiceDetailPageProps {
  params: Promise<{ id: string }>;
}

type DetailService = IWeddingService & {
  shortDescription?: string;
  amenities?: string[];
  rating?: number;
  reviewCount?: number;
  capacity?: string;
  packages?: WeddingService["packages"];
};

function getGalleryImages(service: DetailService): string[] {
  if (Array.isArray(service.images) && service.images.length > 0) {
    return service.images;
  }
  const single = service.featuredImage || service.image || service.images;
  return typeof single === "string" && single.trim() ? [single] : [];
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { id } = await params;

  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    redirect(buildSignInUrl(`/services/${id}`));
  }

  const serviceRes = await serverAuthFetch<ApiResponse<DetailService>>(
    `/service/${id}`,
    { cache: "no-store" }
  ).catch(() => null);

  const service = serviceRes?.data ?? null;
  const userRole = session.user.role;

  if (!service || service.status !== "approved" || service.isActive === false) {
    notFound();
  }

  const galleryImages = getGalleryImages(service);
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(service.price) || 0);

  const normalizedService = {
    ...(service as unknown as WeddingService),
    id: service._id,
    vendorName: service.vendorName || "WedPlan Vendor",
    vendorEmail: service.vendorEmail || "",
  };

  return (
    <div className="w-full min-h-screen bg-[#FFFFFF] overflow-x-clip">
      {/* 1. Breadcrumbs Bar */}
      <div className="border-b border-[#E4E4E7] bg-[#F7F6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#52525B] font-sans"
          >
            <Link href="/" className="hover:text-[#18181B] transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3 text-[#52525B]" strokeWidth={1.5} />
            <Link
              href="/services"
              className="hover:text-[#18181B] transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="size-3 text-[#52525B]" strokeWidth={1.5} />
            <Link
              href={`/services?category=${encodeURIComponent(service.category)}`}
              className="hover:text-[#18181B] transition-colors truncate max-w-[140px] sm:max-w-none"
            >
              {service.category}
            </Link>
            <ChevronRight className="size-3 text-[#52525B]" strokeWidth={1.5} />
            <span className="text-[#18181B] font-medium truncate max-w-[180px] sm:max-w-none">
              {service.title}
            </span>
          </nav>
        </div>
      </div>

      {/* 2. Asymmetric 12-Column Desktop Split Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* ================= LEFT CONTENT (7 Columns) ================= */}
          <div className="lg:col-span-7 min-w-0 space-y-10">
            {/* Gallery */}
            <ServiceGallery images={galleryImages} title={service.title} />

            {/* Editorial Title + Location & Vendor Strip */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#F7F6F3] text-[#18181B] border border-[#E4E4E7]">
                  {service.category}
                </span>

                {typeof service.rating === "number" && (
                  <div className="flex items-center gap-1.5 font-sans text-xs font-medium text-[#18181B] tabular-nums">
                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                    <span>{service.rating}</span>
                    {typeof service.reviewCount === "number" && (
                      <span className="text-[#52525B] font-normal">
                        ({service.reviewCount} reviews)
                      </span>
                    )}
                  </div>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B] leading-tight break-words">
                {service.title}
              </h1>

              <div className="py-3 border-y border-[#E4E4E7] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#52525B] font-sans">
                <div className="flex items-center gap-1.5">
                  <MapPin
                    className="size-4 text-[#881337] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>{service.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Store
                    className="size-4 text-[#52525B] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="font-medium text-[#18181B]">
                    {normalizedService.vendorName}
                  </span>
                </div>
                {service.capacity && (
                  <div className="flex items-center gap-1.5">
                    <Users
                      className="size-4 text-[#52525B] shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>{service.capacity}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#18181B]">
                About this service
              </h2>
              <p className="font-sans text-base text-[#52525B] leading-relaxed max-w-prose break-words">
                {service.description}
              </p>
              {service.shortDescription && (
                <div className="p-4 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] text-sm text-[#52525B] max-w-prose">
                  &ldquo;{service.shortDescription}&rdquo;
                </div>
              )}
            </section>

            {/* Key Amenities & Features */}
            {service.amenities && service.amenities.length > 0 && (
              <section className="space-y-4 pt-6 border-t border-[#E4E4E7]">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#18181B]">
                  Inclusions & highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.amenities.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] text-sm text-[#18181B] font-sans"
                    >
                      <Check
                        className="size-4 shrink-0 text-[#881337]"
                        strokeWidth={1.5}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Itemized Packages (If Available) */}
            {service.packages && service.packages.length > 0 && (
              <section className="space-y-4 pt-6 border-t border-[#E4E4E7]">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#18181B]">
                  Curated packages
                </h2>
                <div className="space-y-4">
                  {service.packages.map((pkg) => {
                    const pkgPrice = new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    }).format(pkg.price);

                    return (
                      <div
                        key={pkg.id}
                        className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E4E4E7] space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-xl font-semibold tracking-tight text-[#18181B]">
                            {pkg.name}
                          </h3>
                          <span className="font-sans font-semibold text-[#881337] text-base tabular-nums">
                            {pkgPrice}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B] font-sans leading-relaxed">
                          {pkg.description}
                        </p>
                        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#52525B]">
                          {pkg.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-2">
                              <span className="size-1 rounded-full bg-[#881337]" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* ================= RIGHT STICKY SIDEBAR (5 Columns) ================= */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-24 space-y-6">
            <div className="p-6 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl space-y-6">
              {/* Price Row */}
              <div className="p-4 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] flex items-baseline justify-between gap-4">
                <span className="font-sans text-xs font-medium text-[#52525B]">
                  Package pricing
                </span>
                <div className="text-right font-sans tabular-nums">
                  <span className="text-2xl font-semibold text-[#881337]">
                    {formattedPrice}
                  </span>
                  {service.priceUnit && (
                    <span className="text-xs text-[#52525B] font-sans ml-1">
                      /{service.priceUnit}
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Details List */}
              <div className="space-y-2.5 text-xs text-[#52525B] border-b border-[#E4E4E7] pb-5">
                <div className="flex items-center gap-2">
                  <MapPin
                    className="size-4 text-[#52525B] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>{service.location}</span>
                </div>
                {service.capacity && (
                  <div className="flex items-center gap-2">
                    <Users
                      className="size-4 text-[#52525B] shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>{service.capacity}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock
                    className="size-4 text-[#52525B] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>Prompt response (within 24–48 hours)</span>
                </div>
              </div>

              {/* Vendor Info Card Component */}
              <VendorInfoCard service={normalizedService} />

              {/* Booking Action or Role Notice */}
              <div className="space-y-2">
                {userRole === "customer" ? (
                  <>
                    <BookingRequestModal service={normalizedService} />
                    <p className="text-xs text-[#52525B] text-center font-sans">
                      No payment required now. Direct date inquiry with vendor.
                    </p>
                  </>
                ) : userRole === "vendor" || userRole === "admin" ? (
                  <div className="p-4 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] flex items-start gap-3">
                    <Info
                      className="size-4 text-[#881337] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <p className="text-xs text-[#18181B] font-sans leading-relaxed">
                      {userRole === "vendor" ? "Vendor" : "Admin"} accounts
                      cannot submit customer booking requests. Please sign in
                      with a Customer account to book services.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      href={buildSignInUrl(`/services/${id}`)}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "w-full bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-10 text-sm font-medium transition-colors duration-200"
                      )}
                    >
                      Sign in to book service
                    </Link>
                    <p className="text-xs text-[#52525B] text-center font-sans">
                      Sign in with a Customer account to send a date inquiry.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
