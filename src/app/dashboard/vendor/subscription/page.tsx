import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  SubscriptionPlans,
  VendorTransaction,
} from "@/components/dashboard/SubscriptionPlans";
import { auth } from "@/lib/auth";
import { serverAuthFetch } from "@/lib/apis/server-api";
import { ApiResponse, IUser } from "@/types/wedding";

export const metadata = {
  title: "Subscription & Plan — Vendor Studio",
  description:
    "Manage your WedPlan vendor tier, Stripe billing, and transaction receipts.",
};

export default async function VendorSubscriptionPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const user = session.user as IUser;
  const vendorTier = user.vendorTier === "premium" ? "premium" : "free";

  let transactions: VendorTransaction[] = [];
  try {
    const res = await serverAuthFetch<ApiResponse<VendorTransaction[]>>(
      "/payments/transactions",
      { cache: "no-store" }
    );
    transactions = res.data ?? [];
  } catch {
    transactions = [];
  }

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-zinc-200">
        <p className="text-xs uppercase tracking-wider font-semibold text-rosewood">
          Growth & Billing
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-deep-ink tracking-tight mt-0.5">
          Subscription & Billing
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 font-sans mt-1">
          Upgrade to Premium for unlimited service listings, verified trust
          badges, and priority couple reach.
        </p>
      </div>

      <SubscriptionPlans vendorTier={vendorTier} transactions={transactions} />
    </div>
  );
}
