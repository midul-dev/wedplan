import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { auth } from "@/lib/auth";
import { getDashboardPathByRole, resolveProfileImage } from "@/lib/utils";
import type { IUser } from "@/types/wedding";

export const metadata = {
  title: "Admin Portal — WedPlan",
  description:
    "Platform administration, directory curation, user moderation, and financial ledgers.",
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  if (session.user.role !== "admin") {
    redirect(getDashboardPathByRole(session.user.role));
  }

  const user: IUser = {
    ...session.user,
    role: session.user.role as IUser["role"],
    avatar: resolveProfileImage(session.user),
  };

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
