import React from "react";
import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ServiceNotFound() {
  return (
    <div className="w-full min-h-[70vh] bg-[#FFFFFF] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md p-8 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] text-center space-y-5">
        <div className="mx-auto flex size-11 items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] text-[#881337]">
          <SearchX className="size-5" strokeWidth={1.5} />
        </div>

        <div className="space-y-2">
          <p className="font-sans text-xs font-medium text-[#881337]">
            Service unavailable
          </p>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#18181B]">
            Service not found
          </h1>
          <p className="font-sans text-sm text-[#52525B] leading-relaxed">
            The service ID may be invalid, or this listing is no longer active
            in our directory.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-10 px-5 text-sm font-medium transition-colors duration-200"
            )}
          >
            <ArrowLeft className="size-4 mr-1.5" strokeWidth={1.5} />
            Back to Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
