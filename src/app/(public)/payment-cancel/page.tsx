import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { X, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { buildSignInUrl } from "@/lib/auth-redirect";
import { cn, getDashboardPathByRole } from "@/lib/utils";

export const metadata = {
  title: "Checkout Cancelled — WedPlan",
  description: "Your checkout session was cancelled. No charges were incurred.",
};

export default async function PaymentCancelPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    redirect(buildSignInUrl("/payment-cancel"));
  }

  if (session.user.role !== "vendor") {
    redirect(getDashboardPathByRole(session.user.role));
  }

  return (
    <div className="min-h-[80vh] bg-[#F7F6F3] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-lg mx-auto bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-8 sm:p-10 space-y-8">
        {/* Top Muted Status Icon & Copy */}
        <div className="text-center space-y-4">
          <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-[#F7F6F3] border border-[#E4E4E7] text-[#52525B]">
            <X className="size-5" strokeWidth={1.5} />
          </div>

          <div className="space-y-2">
            <p className="font-sans text-xs font-medium text-[#52525B]">
              Checkout incomplete
            </p>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#18181B]">
              Payment not completed
            </h1>
            <p className="font-sans text-sm text-[#52525B] leading-relaxed">
              Your Stripe checkout session was cancelled before completion. No
              charge was made to your payment method, and your current plan
              remains unchanged.
            </p>
          </div>
        </div>

        {/* Calm Account Status Note */}
        <div className="p-4 rounded-xl bg-[#F7F6F3] border border-[#E4E4E7] text-xs font-sans text-[#52525B] leading-relaxed">
          Your existing service listings and client inquiries remain active. You
          can return to your membership plans whenever you are ready to upgrade.
        </div>

        {/* Navigation Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-3">
          <Link
            href="/dashboard/vendor/subscription"
            className={cn(
              buttonVariants({ variant: "default" }),
              "flex-1 bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-11 text-sm font-medium transition-colors duration-200"
            )}
          >
            Try Again / View Plans
          </Link>

          <Link
            href="/dashboard/vendor"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "flex-1 border-[#E4E4E7] bg-[#FFFFFF] hover:bg-[#F7F6F3] text-[#18181B] rounded-lg h-11 text-sm font-medium transition-colors duration-200"
            )}
          >
            <ArrowLeft className="size-4 mr-1.5" strokeWidth={1.5} />
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
