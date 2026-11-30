import React, { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { RedirectToSignIn } from "@/components/auth/RedirectToSignIn";
import { auth } from "@/lib/auth";
import { getDashboardPathByRole, resolveProfileImage } from "@/lib/utils";
import type { IUser } from "@/types/wedding";

export const metadata = {
  title: "Customer Dashboard — WedPlan",
  description:
    "Manage your wedding bookings, artisan inquiries, and profile settings.",
};

export default async function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return (
      <Suspense fallback={null}>
        <RedirectToSignIn />
      </Suspense>
    );
  }

  const role = session.user.role;
  if (role === "admin" || role === "vendor") {
    redirect(getDashboardPathByRole(role));
  }

  const user: IUser = {
    ...session.user,
    role: session.user.role as IUser["role"],
    avatar: resolveProfileImage(session.user),
  };

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
