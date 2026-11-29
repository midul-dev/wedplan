"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX, RotateCcw, Loader2 } from "lucide-react";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { ServiceCardSkeleton } from "@/components/shared/ServiceCardSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import {
  ServiceFilterBar,
  type FilterState,
} from "@/components/services/ServiceFilterBar";
import { apiFetch } from "@/lib/apis/public-api";
import type { ApiResponse, IWeddingService, WeddingService } from "@/types/wedding";

interface AllServicesProps {
  activeServices: IWeddingService[];
}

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

export function AllServices({ activeServices: initialServices }: AllServicesProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";
  const initialLocation = searchParams.get("location") || "all";

  const [services, setServices] = useState<IWeddingService[]>(initialServices);
  const [filters, setFilters] = useState<FilterState>({
    search: initialQuery,
    category: initialCategory,
    location: initialLocation,
    sortBy: "featured",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [simulateLoading, setSimulateLoading] = useState(false);
  const isFirstRender = useRef(true);

  const locations = useMemo(() => {
    const locSet = new Set(
      initialServices.map((s) => s.location).filter(Boolean)
    );
    return Array.from(locSet).sort();
  }, [initialServices]);

  const fetchFilteredServices = async (nextFilters: FilterState) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        isActive: "true",
        status: "approved",
      });

      if (nextFilters.search.trim()) {
        params.set("search", nextFilters.search.trim());
      }
      if (nextFilters.category && nextFilters.category !== "all") {
        params.set("category", nextFilters.category);
      }
      if (nextFilters.location && nextFilters.location !== "all") {
        params.set("location", nextFilters.location);
      }
      if (nextFilters.sortBy && nextFilters.sortBy !== "featured") {
        params.set("sortBy", nextFilters.sortBy);
      }

      const res = await apiFetch<ApiResponse<IWeddingService[]>>(
        `/service?${params.toString()}`,
        { cache: "no-store" }
      );
      setServices(res.data ?? []);
    } catch {
      setServices([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      fetchFilteredServices(filters);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: "",
      category: "all",
      location: "all",
      sortBy: "featured",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1 space-y-8">
      {/* Filter Toolbar */}
      <div className="space-y-3">
        <ServiceFilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
          locations={locations}
          totalResults={services.length}
        />

        {/* Preview Skeleton Toggle */}
        <div className="flex items-center justify-end gap-3 text-xs text-muted-foreground font-sans">
          <button
            type="button"
            onClick={() => setSimulateLoading((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border bg-pure-alabaster hover:bg-soft-pearl text-deep-ink transition-colors cursor-pointer select-none"
          >
            <Loader2 className="size-3 text-rosewood" strokeWidth={1.5} />
            <span>
              {simulateLoading ? "Show real cards" : "Preview loading skeletons"}
            </span>
          </button>
        </div>
      </div>

      {/* Service Cards Grid / Skeleton / Empty State */}
      {isLoading || simulateLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ServiceCardSkeleton key={idx} />
          ))}
        </div>
      ) : services.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service._id} service={toCardService(service)} />
          ))}
        </div>
      ) : (
        <div className="py-8">
          <EmptyState
            icon={SearchX}
            title="No wedding services found"
            description="No services matched your current filters. Try refining your keyword, selecting another category, or resetting your filters."
            action={
              <Button
                onClick={handleResetFilters}
                className="bg-rosewood hover:bg-rosewood-hover text-pure-alabaster rounded-lg h-10 px-5 text-sm font-medium transition-colors"
              >
                <RotateCcw className="size-3.5 mr-2" strokeWidth={1.5} />
                Reset all filters
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}
