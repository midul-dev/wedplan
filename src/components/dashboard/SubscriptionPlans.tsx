"use client";

import React, { useState } from "react";
import {
  Check,
  Sparkles,
  CreditCard,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { authApiFetch } from "@/lib/apis/client-api";
import { VendorTier } from "@/types/wedding";

export interface VendorTransaction {
  _id: string;
  vendorId: string;
  plan: string;
  paymentType?: string;
  amount: number;
  currency: string;
  stripeSessionId: string;
  status: string;
  createdAt: string;
}

interface SubscriptionPlansProps {
  vendorTier?: VendorTier;
  transactions?: VendorTransaction[];
}

export function SubscriptionPlans({
  vendorTier = "free",
  transactions = [],
}: SubscriptionPlansProps) {
  const [isUpgrading, setIsUpgrading] = useState(false);

  const isPremium = vendorTier === "premium";

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    try {
      const res = await authApiFetch<{
        success: boolean;
        url?: string;
        message?: string;
      }>("/payments/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({}),
      });

      if (res.success && res.url) {
        window.location.href = res.url;
        return;
      }

      toast.error("Unable to start Stripe Checkout", {
        description: res.message || "Please try again in a moment.",
      });
    } catch (error) {
      toast.error("Checkout failed", {
        description:
          error instanceof Error
            ? error.message
            : "Could not connect to payment server.",
      });
    } finally {
      setIsUpgrading(false);
    }
  };

  return (
    <div className="space-y-10 max-w-5xl">
      {/* Header */}
      <div className="space-y-1 text-center sm:text-left">
        <h2 className="font-serif text-2xl font-semibold text-deep-ink tracking-tight">
          Vendor Membership Tiers
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 font-sans">
          Upgrade once with a single one-time payment for lifetime unlimited
          service listings and verified trust badges.
        </p>
      </div>

      {/* Two Side-by-Side Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {/* FREE PLAN */}
        <div className="flex flex-col justify-between p-6 sm:p-8 bg-pure-alabaster border border-zinc-200 rounded-2xl shadow-xs space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Starter Tier
              </span>
              <h3 className="font-serif text-2xl font-semibold text-deep-ink">
                Free Vendor Plan
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                Ideal for emerging wedding artisans getting started on WedPlan.
              </p>
            </div>

            <div className="pt-2 flex items-baseline gap-1">
              <span className="font-serif text-4xl font-bold text-deep-ink">
                $0
              </span>
              <span className="text-xs text-zinc-500">/ forever</span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-zinc-100 text-xs text-zinc-700">
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-zinc-400 shrink-0" />
                <span>
                  Max <strong>3 Active Services</strong>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-zinc-400 shrink-0" />
                <span>Basic Inquiry & Booking Management</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-zinc-400 shrink-0" />
                <span>Standard Directory Placement</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-zinc-400 shrink-0" />
                <span>Direct Client Email Correspondence</span>
              </li>
            </ul>
          </div>

          <div className="pt-4">
            <Button
              variant="outline"
              disabled
              className="w-full rounded-xl h-11 border-zinc-200 text-zinc-400 font-medium text-xs sm:text-sm bg-zinc-50 cursor-not-allowed"
            >
              {isPremium ? "Included in Premium" : "Current Active Tier"}
            </Button>
          </div>
        </div>

        {/* PREMIUM PLAN */}
        <div className="relative flex flex-col justify-between p-6 sm:p-8 bg-pure-alabaster border-2 border-champagne-amber/70 rounded-2xl shadow-md space-y-6">
          {/* Top Recommendation Badge */}
          <div className="absolute -top-3 left-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-champagne-amber text-white text-[11px] font-semibold tracking-wide shadow-xs">
            <Sparkles className="size-3" />
            <span>
              {isPremium
                ? "Active Premium Studio"
                : "One-Time Lifetime Upgrade"}
            </span>
          </div>

          <div className="space-y-4 pt-1">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-champagne-amber">
                Pro & Studio Tier
              </span>
              <h3 className="font-serif text-2xl font-semibold text-deep-ink">
                Premium Vendor Plan
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                Pay once and unlock lifetime access for established venues,
                studios, and artisans.
              </p>
            </div>

            <div className="pt-2 flex items-baseline gap-1.5">
              <span className="font-serif text-4xl font-bold text-rosewood">
                $49
              </span>
              <span className="text-xs text-zinc-500 font-sans">
                / one-time payment
              </span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-zinc-100 text-xs text-zinc-700">
              <li className="flex items-center gap-2.5 font-medium text-deep-ink">
                <div className="flex size-4 items-center justify-center rounded-full bg-amber-100 text-champagne-amber shrink-0">
                  <Check className="size-3 stroke-[3]" />
                </div>
                <span>
                  <strong>Unlimited Active Services</strong> & Packages
                </span>
              </li>
              <li className="flex items-center gap-2.5 font-medium text-deep-ink">
                <div className="flex size-4 items-center justify-center rounded-full bg-amber-100 text-champagne-amber shrink-0">
                  <Check className="size-3 stroke-[3]" />
                </div>
                <span>
                  <strong>Champagne Amber Premium Vendor Badge</strong>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-champagne-amber shrink-0" />
                <span>Priority Placement in Search & Category Grids</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-champagne-amber shrink-0" />
                <span>Featured on Homepage Curated Portfolio</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-champagne-amber shrink-0" />
                <span>No recurring fees — pay once, keep forever</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 space-y-2">
            {isPremium ? (
              <Button
                disabled
                className="w-full bg-botanical-sage/90 text-white rounded-xl h-11 text-xs sm:text-sm font-medium cursor-not-allowed"
              >
                <ShieldCheck className="size-4 mr-2" />
                Current Active Plan (Premium Lifetime)
              </Button>
            ) : (
              <Button
                onClick={handleUpgrade}
                disabled={isUpgrading}
                className="w-full bg-rosewood hover:bg-rosewood-hover text-white rounded-xl h-11 text-xs sm:text-sm font-medium transition-colors shadow-xs cursor-pointer disabled:opacity-70"
              >
                {isUpgrading ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" />
                    Redirecting to Stripe...
                  </>
                ) : (
                  <>
                    <CreditCard className="size-4 mr-2" />
                    Upgrade to Premium ($49 One-Time)
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Stripe Transaction Ledger */}
      <div className="space-y-4 pt-6 border-t border-zinc-200">
        <div>
          <h3 className="font-serif text-xl font-semibold text-deep-ink">
            Payment & Billing Ledger
          </h3>
          <p className="text-xs text-zinc-500 font-sans mt-0.5">
            Historical Stripe payments and invoice receipts.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-pure-alabaster overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-soft-pearl/80">
              <TableRow className="border-b border-zinc-200 hover:bg-transparent">
                <TableHead className="font-semibold text-deep-ink text-xs uppercase tracking-wider py-3.5 pl-6">
                  Session ID
                </TableHead>
                <TableHead className="font-semibold text-deep-ink text-xs uppercase tracking-wider py-3.5">
                  Plan
                </TableHead>
                <TableHead className="font-semibold text-deep-ink text-xs uppercase tracking-wider py-3.5">
                  Amount
                </TableHead>
                <TableHead className="font-semibold text-deep-ink text-xs uppercase tracking-wider py-3.5">
                  Payment Type
                </TableHead>
                <TableHead className="font-semibold text-deep-ink text-xs uppercase tracking-wider py-3.5">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-deep-ink text-xs uppercase tracking-wider py-3.5 text-right pr-6">
                  Date
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-8 text-center text-xs text-zinc-500"
                  >
                    No Stripe payments yet.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((tx) => (
                  <TableRow
                    key={tx._id || tx.stripeSessionId}
                    className="border-b border-zinc-100 hover:bg-soft-pearl/30 text-xs"
                  >
                    <TableCell className="py-3 pl-6 font-mono text-zinc-600 max-w-[180px] truncate">
                      {tx.stripeSessionId}
                    </TableCell>
                    <TableCell className="py-3 font-medium text-deep-ink capitalize">
                      {tx.plan}
                    </TableCell>
                    <TableCell className="py-3 font-semibold text-deep-ink">
                      ${tx.amount} {tx.currency?.toUpperCase() || "USD"}
                    </TableCell>
                    <TableCell className="py-3 text-zinc-600">
                      {tx.paymentType === "one_time" ? "One-Time" : "One-Time"}
                    </TableCell>
                    <TableCell className="py-3">
                      <StatusBadge status={tx.status} />
                    </TableCell>
                    <TableCell className="py-3 text-right pr-6 text-zinc-500">
                      {tx.createdAt ? String(tx.createdAt).slice(0, 10) : "N/A"}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
