"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Ban, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { authApiFetch } from "@/lib/apis/client-api";
import { resolveProfileImage } from "@/lib/utils";
import type { ApiResponse, UserProfile, UserRole } from "@/types/wedding";

interface UserWithStatus extends UserProfile {
  _id?: string;
  isBlocked?: boolean;
}

interface AdminUsersTableProps {
  users?: UserWithStatus[];
}

export function AdminUsersTable({ users: initialUsers = [] }: AdminUsersTableProps) {
  const router = useRouter();
  const [users, setUsers] = useState<UserWithStatus[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [isFiltering, setIsFiltering] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const isFirstRender = useRef(true);

  const fetchFilteredUsers = async (nextRole: string, nextSearch: string) => {
    setIsFiltering(true);
    try {
      const params = new URLSearchParams();
      if (nextRole !== "all") params.set("role", nextRole);
      if (nextSearch.trim()) params.set("search", nextSearch.trim());
      const query = params.toString();

      const res = await authApiFetch<ApiResponse<UserWithStatus[]>>(
        `/users${query ? `?${query}` : ""}`,
        { cache: "no-store" }
      );
      const normalized = (res.data ?? []).map((u) => ({
        ...u,
        id: u._id || u.id,
        isBlocked: Boolean(u.isBlocked),
      }));
      setUsers(normalized);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to filter users"
      );
    } finally {
      setIsFiltering(false);
    }
  };

  // Debounced backend search when typing
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      fetchFilteredUsers(roleFilter, search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, roleFilter]);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const toggleBlockStatus = async (
    id: string,
    currentBlocked: boolean,
    name: string
  ) => {
    setUpdatingId(id);
    try {
      await authApiFetch(`/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ isBlocked: !currentBlocked }),
      });

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, isBlocked: !currentBlocked } : u))
      );
      const msg = currentBlocked
        ? `Account for ${name} has been unblocked.`
        : `Account for ${name} has been blocked.`;
      showFeedback(msg);

      if (currentBlocked) {
        toast.success("User unblocked", { description: msg });
      } else {
        toast.error("User blocked", { description: msg });
      }
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update user status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRoleChange = async (
    id: string,
    newRole: UserRole,
    name: string
  ) => {
    setUpdatingId(id);
    try {
      await authApiFetch(`/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ role: newRole }),
      });

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
      );
      const msg = `${name}'s role updated to ${newRole}.`;
      showFeedback(msg);
      toast.success("Role updated", { description: msg });
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update user role"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getInitials = (name: string) => {
    return (name || "U")
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="space-y-4">
      {/* Feedback Banner */}
      {feedback && (
        <div className="p-3 bg-soft-pearl text-deep-ink border border-border rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="size-4 shrink-0 text-botanical-sage" strokeWidth={1.5} />
          <span>{feedback}</span>
        </div>
      )}

      {/* Top Search & Filter Toolbar */}
      <div className="p-4 bg-pure-alabaster border border-border rounded-xl flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none"
            strokeWidth={1.5}
          />
          <Input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 rounded-lg bg-pure-alabaster border-border text-sm focus-visible:ring-rosewood/30 focus-visible:border-rosewood"
          />
        </div>

        <div className="w-full sm:w-48">
          <Select
            value={roleFilter}
            disabled={isFiltering}
            onValueChange={(val) => setRoleFilter(val || "all")}
          >
            <SelectTrigger className="w-full h-9 rounded-lg bg-pure-alabaster border-border text-sm font-sans">
              <SelectValue placeholder="All roles" />
            </SelectTrigger>
            <SelectContent className="bg-pure-alabaster border border-border rounded-xl">
              <SelectItem value="all">All roles</SelectItem>
              <SelectItem value="customer">Customer</SelectItem>
              <SelectItem value="vendor">Vendor</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Table */}
      {users.length === 0 ? (
        <EmptyState
          icon={ShieldAlert}
          title="No users match"
          description="Try broadening your search keyword or resetting the role filter."
        />
      ) : (
        <div className="rounded-xl border border-border bg-pure-alabaster overflow-hidden">
          <Table>
            <TableHeader className="bg-soft-pearl">
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead className="font-medium text-deep-ink text-xs py-3.5 pl-6">
                  User details
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Platform role
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Subscription tier
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5">
                  Account status
                </TableHead>
                <TableHead className="font-medium text-deep-ink text-xs py-3.5 text-right pr-6">
                  Account control
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => {
                const isBlocked = Boolean(u.isBlocked);
                const isRowUpdating = updatingId === u.id;

                return (
                  <TableRow
                    key={u.id}
                    className="border-b border-border hover:bg-soft-pearl/40 transition-colors"
                  >
                    {/* User Identity */}
                    <TableCell className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9 border border-border">
                          {resolveProfileImage(u) && (
                            <AvatarImage
                              src={resolveProfileImage(u)}
                              alt={u.name}
                            />
                          )}
                          <AvatarFallback className="bg-rose-50 text-rosewood text-xs font-sans font-medium">
                            {getInitials(u.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-sans font-medium text-sm text-deep-ink leading-tight truncate max-w-[180px] sm:max-w-[240px]">
                            {u.name}
                          </p>
                          <p className="text-xs text-muted-foreground font-sans mt-0.5 truncate max-w-[180px] sm:max-w-[240px]">
                            {u.email}
                          </p>
                          {u.businessName && (
                            <span className="text-[11px] text-muted-foreground font-sans truncate block max-w-[180px] sm:max-w-[240px]">
                              {u.businessName}
                            </span>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* Role */}
                    <TableCell className="py-4">
                      <StatusBadge
                        status={u.role}
                        showDot={false}
                        className="capitalize text-xs font-medium"
                      />
                    </TableCell>

                    {/* Subscription Tier */}
                    <TableCell className="py-4 text-xs font-sans text-muted-foreground">
                      {u.role === "vendor" ? (
                        u.vendorTier === "premium" ? (
                          <span className="font-medium text-champagne-amber">
                            Premium Plan ($49/mo)
                          </span>
                        ) : (
                          <span>Free Tier (Max 3)</span>
                        )
                      ) : (
                        <span>—</span>
                      )}
                    </TableCell>

                    {/* Account Status Badge */}
                    <TableCell className="py-4">
                      {isBlocked ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200/80">
                          <span className="size-1.5 rounded-full bg-rose-600" />
                          Blocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-botanical-sage border border-emerald-200/80">
                          <span className="size-1.5 rounded-full bg-botanical-sage" />
                          Active
                        </span>
                      )}
                    </TableCell>

                    {/* Role Change Select + Block / Unblock Action Button */}
                    <TableCell className="py-4 text-right pr-6">
                      {u.role === "admin" ? (
                        <span className="text-xs text-muted-foreground">
                          Protected admin
                        </span>
                      ) : (
                        <div className="flex items-center justify-end gap-2">
                          <Select
                            value={u.role}
                            disabled={isRowUpdating}
                            onValueChange={(val) => {
                              if (val && val !== u.role) {
                                handleRoleChange(u.id, val as UserRole, u.name);
                              }
                            }}
                          >
                            <SelectTrigger className="w-28 h-8 rounded-lg bg-pure-alabaster border-border text-xs font-sans capitalize">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-pure-alabaster border border-border rounded-xl">
                              <SelectItem value="customer">Customer</SelectItem>
                              <SelectItem value="vendor">Vendor</SelectItem>
                              <SelectItem value="admin">Admin</SelectItem>
                            </SelectContent>
                          </Select>

                          <Button
                            variant="outline"
                            size="sm"
                            disabled={isRowUpdating}
                            onClick={() => toggleBlockStatus(u.id, isBlocked, u.name)}
                            className={
                              isBlocked
                                ? "h-8 px-3 text-xs font-medium border-emerald-300 text-botanical-sage hover:bg-emerald-50 rounded-lg cursor-pointer"
                                : "h-8 px-3 text-xs font-medium border-rose-300 text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
                            }
                          >
                            {isBlocked ? (
                              <>
                                <CheckCircle2 className="size-3.5 mr-1 text-botanical-sage" strokeWidth={1.5} />
                                Unblock
                              </>
                            ) : (
                              <>
                                <Ban className="size-3.5 mr-1 text-rose-600" strokeWidth={1.5} />
                                Block
                              </>
                            )}
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
