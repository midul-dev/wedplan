import React from "react";
import { AdminUsersTable } from "@/components/dashboard/AdminUsersTable";
import type { ApiResponse, UserProfile } from "@/types/wedding";
import { serverAuthFetch } from "@/lib/apis/server-api";

export const metadata = {
  title: "Manage Users — Admin Portal",
  description:
    "View, filter, and moderate platform customer, vendor, and administrator accounts.",
};

type UserDoc = UserProfile & { _id?: string; isBlocked?: boolean };

export default async function AdminUsersPage() {
  let users: (UserProfile & { isBlocked?: boolean })[] = [];

  try {
    const res = await serverAuthFetch<ApiResponse<UserDoc[]>>("/users", {
      cache: "no-store",
    });
    users = (res.data ?? []).map((u) => ({
      ...u,
      id: u._id || u.id,
      isBlocked: Boolean(u.isBlocked),
    }));
  } catch {
    users = [];
  }

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-border space-y-1">
        <p className="text-xs font-medium text-rosewood">User moderation</p>
        <h1 className="font-serif text-2xl sm:text-3xl font-medium text-deep-ink tracking-tight">
          Platform user accounts
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground font-sans">
          Manage registered couples, wedding vendors, and administrator
          permissions.
        </p>
      </div>

      <AdminUsersTable users={users} />
    </div>
  );
}
