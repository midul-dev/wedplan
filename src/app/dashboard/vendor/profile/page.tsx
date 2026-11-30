import React from "react";
import { ProfileSettingsForm } from "@/components/dashboard/ProfileSettingsForm";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const metadata = {
  title: "Studio Profile Settings — WedPlan",
  description:
    "Manage your business name, contact information, and public artisan profile.",
};

export default async function VendorProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="pb-6 border-b border-[#E4E4E7] space-y-1">
        <p className="font-sans text-xs font-medium text-[#881337]">
          Studio identity
        </p>
        <h1 className="font-serif text-3xl font-semibold text-[#18181B] tracking-tight">
          Studio profile settings
        </h1>
        <p className="text-sm text-[#52525B] font-sans">
          Update your public studio branding, business title, and profile photo.
        </p>
      </div>

      <ProfileSettingsForm user={session.user} />
    </div>
  );
}
