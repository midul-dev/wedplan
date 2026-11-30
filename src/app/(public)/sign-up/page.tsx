import React, { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { getSafeCallbackUrl } from "@/lib/auth-redirect";

export const metadata = {
  title: "Create Account — WedPlan Wedding Platform",
  description:
    "Join WedPlan to connect with premier wedding vendors and curate your celebration.",
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl);

  return (
    <AuthShell
      eyebrow="Join WedPlan"
      title="Create your account"
      subtitle="Connect with premier wedding artisans or showcase your studio services."
    >
      <Suspense fallback={null}>
        <SignUpForm initialCallbackUrl={safeCallbackUrl} />
      </Suspense>
    </AuthShell>
  );
}
