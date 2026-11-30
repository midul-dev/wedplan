import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ProfileSettingsForm } from "@/components/dashboard/ProfileSettingsForm";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "Admin Profile Settings — WedPlan",
  description: "Manage your administrator account details and profile photo.",
};

export default async function AdminProfilePage() {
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
          Account preferences
        </p>
        <h1 className="font-serif text-3xl font-semibold text-[#18181B] tracking-tight">
          Profile settings
        </h1>
        <p className="text-sm text-[#52525B] font-sans">
          Manage your administrator name and profile photo.
        </p>
      </div>

      <ProfileSettingsForm user={session.user} />
    </div>
  );
}
