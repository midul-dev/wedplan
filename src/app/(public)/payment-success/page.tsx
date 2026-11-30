import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Check, AlertCircle, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { auth } from "@/lib/auth";
import { buildSignInUrl } from "@/lib/auth-redirect";
import { cn, getDashboardPathByRole } from "@/lib/utils";
import { serverAuthFetch } from "@/lib/apis/server-api";
import { ApiResponse } from "@/types/wedding";

export const metadata = {
  title: "Payment Confirmed — WedPlan",
  description: "Your Premium Vendor upgrade is confirmed and activated.",
};

interface VerifiedSessionData {
  sessionId: string;
  paymentStatus: string;
  amount: number;
  currency: string;
  plan: string;
  paymentType?: string;
}

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const [{ session_id: sessionId }, session] = await Promise.all([
    searchParams,
    auth.api.getSession({ headers: await headers() }),
  ]);

  if (!session?.user) {
    redirect(
      buildSignInUrl(
        sessionId
          ? `/payment-success?session_id=${encodeURIComponent(sessionId)}`
          : "/payment-success"
      )
    );
  }

  if (session.user.role !== "vendor") {
    redirect(getDashboardPathByRole(session.user.role));
  }

  if (!sessionId) {
    redirect("/dashboard/vendor/subscription");
  }

  let verified: VerifiedSessionData | null = null;
  let verifyError: string | null = null;

  try {
    const res = await serverAuthFetch<
      ApiResponse<VerifiedSessionData> & { message?: string }
    >(
      `/payments/verify-session?session_id=${encodeURIComponent(sessionId)}`,
      { cache: "no-store" }
    );
    if (res.success && res.data) {
      verified = res.data;
    } else {
      verifyError = res.message || "Could not verify payment session.";
    }
  } catch (error) {
    verifyError =
      error instanceof Error
        ? error.message
        : "Unable to verify Stripe session.";
  }

  const displayAmount = verified
    ? `$${verified.amount.toFixed(2)} ${verified.currency}`
    : "$49.00 USD";
  const displaySessionId = verified?.sessionId || sessionId || "Pending";

  return (
    <div className="min-h-[80vh] bg-[#F7F6F3] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-lg mx-auto bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-8 sm:p-10 space-y-8">
        {/* Top Understated Status Icon & Copy */}
        <div className="text-center space-y-4">
          <div
            className={cn(
              "mx-auto inline-flex size-12 items-center justify-center rounded-full border",
              verifyError
                ? "bg-amber-50 text-champagne-amber border-amber-200/80"
                : "bg-emerald-50 text-botanical-sage border-emerald-200/80"
            )}
          >
            {verifyError ? (
              <AlertCircle className="size-5" strokeWidth={1.5} />
            ) : (
              <Check className="size-5" strokeWidth={1.5} />
            )}
          </div>

          <div className="space-y-2">
            <p className="font-sans text-xs font-medium text-[#52525B]">
              {verifyError
                ? "Verification pending"
                : "Stripe verified payment"}
            </p>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#18181B]">
              {verifyError
                ? "Payment received, verification pending"
                : "Payment confirmed"}
            </h1>
            <p className="font-sans text-sm text-[#52525B] leading-relaxed">
              {verifyError
                ? verifyError
                : "Your one-time upgrade is complete and your Premium Vendor privileges—including unlimited service listings—are now active."}
            </p>
          </div>
        </div>

        {/* Compact Receipt Summary Strip */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] space-y-3 text-left">
          <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-2.5">
            <span className="font-sans text-xs font-medium text-[#52525B]">
              Receipt summary
            </span>
            <StatusBadge status={verifyError ? "pending" : "paid"} />
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-sans">
            <div>
              <span className="text-[#52525B] block">Plan</span>
              <span className="font-medium text-[#18181B]">
                Premium Vendor (Lifetime)
              </span>
            </div>
            <div className="text-right tabular-nums">
              <span className="text-[#52525B] block">Amount</span>
              <span className="font-semibold text-[#18181B]">
                {displayAmount}
              </span>
            </div>
            <div className="col-span-2 pt-1 border-t border-[#E4E4E7]">
              <span className="text-[#52525B] block">Session reference</span>
              <span className="font-mono text-[#18181B] text-[11px] break-all">
                {displaySessionId}
              </span>
            </div>
          </div>
        </div>

        {/* Primary & Secondary Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-3">
          <Link
            href="/dashboard/vendor"
            className={cn(
              buttonVariants({ variant: "default" }),
              "flex-1 bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-11 text-sm font-medium transition-colors duration-200"
            )}
          >
            <span>Vendor Dashboard</span>
            <ArrowRight className="size-4 ml-1.5" strokeWidth={1.5} />
          </Link>

          <Link
            href="/dashboard/vendor/subscription"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "flex-1 border-[#E4E4E7] bg-[#FFFFFF] hover:bg-[#F7F6F3] text-[#18181B] rounded-lg h-11 text-sm font-medium transition-colors duration-200"
            )}
          >
            Manage Subscription
          </Link>
        </div>
      </div>
    </div>
  );
}
