"use client";

import React, { useState } from "react";
import {
  Check,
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
        <h2 className="font-serif text-2xl font-medium text-deep-ink tracking-tight">
          Vendor membership tiers
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground font-sans">
          Upgrade once with a single one-time payment for lifetime unlimited
          service listings and verified trust badges.
        </p>
      </div>

      {/* Two Side-by-Side Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {/* FREE PLAN */}
        <div className="flex flex-col justify-between p-6 sm:p-8 bg-pure-alabaster border border-border rounded-xl space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground">
                Starter tier
              </span>
              <h3 className="font-serif text-2xl font-medium text-deep-ink">
                Free Vendor Plan
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                Ideal for emerging wedding artisans getting started on WedPlan.
              </p>
            </div>

            <div className="pt-2 flex items-baseline gap-1 font-sans tabular-nums">
              <span className="text-3xl font-semibold text-deep-ink">
                $0
              </span>
              <span className="text-xs text-muted-foreground">/ forever</span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-border text-xs text-deep-ink/85">
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                <span>
                  Max <strong className="font-medium">3 active services</strong>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                <span>Basic inquiry & booking management</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                <span>Standard directory placement</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                <span>Direct client correspondence</span>
              </li>
            </ul>
          </div>

          <div className="pt-4">
            <Button
              variant="outline"
              disabled
              className="w-full rounded-lg h-10 border-border text-muted-foreground font-medium text-sm bg-soft-pearl cursor-not-allowed"
            >
              {isPremium ? "Included in Premium" : "Current active tier"}
            </Button>
          </div>
        </div>

        {/* PREMIUM PLAN */}
        <div className="flex flex-col justify-between p-6 sm:p-8 bg-pure-alabaster border border-rosewood/40 rounded-xl space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-champagne-amber">
                  Pro & studio tier
                </span>
                <StatusBadge
                  status={isPremium ? "Approved" : "Premium"}
                  showDot={false}
                  className="text-[11px]"
                />
              </div>
              <h3 className="font-serif text-2xl font-medium text-deep-ink">
                Premium Vendor Plan
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                Pay once for lifetime access across venues, studios, and ateliers.
              </p>
            </div>

            <div className="pt-2 flex items-baseline gap-1.5 font-sans tabular-nums">
              <span className="text-3xl font-semibold text-rosewood">
                $49
              </span>
              <span className="text-xs text-muted-foreground font-sans">
                / one-time payment
              </span>
            </div>

            <ul className="space-y-3 pt-4 border-t border-border text-xs text-deep-ink/85">
              <li className="flex items-center gap-2.5 font-medium text-deep-ink">
                <Check className="size-4 text-champagne-amber shrink-0" strokeWidth={1.5} />
                <span>Unlimited active services & packages</span>
              </li>
              <li className="flex items-center gap-2.5 font-medium text-deep-ink">
                <Check className="size-4 text-champagne-amber shrink-0" strokeWidth={1.5} />
                <span>Premium vendor badge on listings</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-champagne-amber shrink-0" strokeWidth={1.5} />
                <span>Priority placement in search & category grids</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-champagne-amber shrink-0" strokeWidth={1.5} />
                <span>Featured portfolio eligibility</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="size-4 text-champagne-amber shrink-0" strokeWidth={1.5} />
                <span>No recurring fees — pay once, keep forever</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 space-y-2">
            {isPremium ? (
              <Button
                disabled
                className="w-full bg-botanical-sage text-pure-alabaster rounded-lg h-10 text-sm font-medium cursor-not-allowed"
              >
                <ShieldCheck className="size-4 mr-2" strokeWidth={1.5} />
                Current active plan (Premium lifetime)
              </Button>
            ) : (
              <Button
                onClick={handleUpgrade}
                disabled={isUpgrading}
                className="w-full bg-rosewood hover:bg-rosewood-hover text-pure-alabaster rounded-lg h-10 text-sm font-medium transition-colors cursor-pointer disabled:opacity-70"
              >
                {isUpgrading ? (
                  <>
                    <Loader2 className="size-4 mr-2 animate-spin" strokeWidth={1.5} />
                    Redirecting to Stripe...
                  </>
                ) : (
                  <>
                    <CreditCard className="size-4 mr-2" strokeWidth={1.5} />
                    Upgrade to Premium ($49 one-time)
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

        <div className="rounded-xl border border-border bg-pure-alabaster overflow-hidden">
          <Table>
            <TableHeader className="bg-soft-pearl">
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead className="font-medium text-deep-ink text-xs py-3.5 pl-6">
                  Session ID
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Plan
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Amount
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Payment type
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Status
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5 text-right pr-6">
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
