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
    <div className="space-y-6">
      <div className="pb-6 border-b border-border space-y-1">
        <p className="text-xs font-medium text-rosewood">
          Account preferences
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-medium text-deep-ink tracking-tight">
          Profile settings
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground font-sans">
          Manage your administrator name, profile photo, and contact details.
        </p>
      </div>

      <ProfileSettingsForm user={session.user} />
    </div>
  );
}
