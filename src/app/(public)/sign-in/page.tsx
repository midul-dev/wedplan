import React, { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignInForm } from "@/components/auth/SignInForm";
import { getSafeCallbackUrl } from "@/lib/auth-redirect";

export const metadata = {
  title: "Sign In — WedPlan Wedding Platform",
  description:
    "Sign in to manage your wedding plans, vendor bookings, and client requests.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl);

  return (
    <AuthShell
      eyebrow="Member access"
      title="Welcome back"
      subtitle="Sign in to your WedPlan account to manage your celebration details and vendor bookings."
    >
      <Suspense fallback={null}>
        <SignInForm initialCallbackUrl={safeCallbackUrl} />
      </Suspense>
    </AuthShell>
  );
}
