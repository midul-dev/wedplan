import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AddServiceForm } from "@/components/dashboard/AddServiceForm";
import { auth } from "@/lib/auth";
import { serverAuthFetch } from "@/lib/apis/server-api";
import { ApiResponse, IUser, IWeddingService } from "@/types/wedding";

export const metadata = {
  title: "Add New Service — Vendor Studio",
  description:
    "Publish a new wedding service listing to the WedPlan marketplace.",
};

export default async function AddServicePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const user = session.user as IUser;
  const vendorTier = user.vendorTier === "premium" ? "premium" : "free";

  let currentCount = 0;
  try {
    const res = await serverAuthFetch<ApiResponse<IWeddingService[]>>(
      `/service?vendorId=${user.id}`,
      { cache: "no-store" }
    );
    currentCount = res.data?.length ?? 0;
  } catch {
    currentCount = 0;
  }

  const isFreeLimitReached = vendorTier === "free" && currentCount >= 3;

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-zinc-200">
        <p className="text-xs uppercase tracking-wider font-semibold text-rosewood">
          Create Listing
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-deep-ink tracking-tight mt-0.5">
          Add a New Wedding Service
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 font-sans mt-1">
          Submit your package details, transparent pricing, and high-resolution
          photography for curation.
          {vendorTier === "free" && (
            <span className="ml-1 font-medium text-deep-ink">
              ({currentCount}/3 Free Plan services used)
            </span>
          )}
        </p>
      </div>

      <AddServiceForm
        isFreeLimitReached={isFreeLimitReached}
        currentActiveCount={currentCount}
      />
    </div>
  );
}
