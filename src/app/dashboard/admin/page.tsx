import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  Users,
  Store,
  Heart,
  FolderKanban,
  AlertCircle,
  Receipt,
  ArrowRight,
} from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";
import { AdminServicesTable } from "@/components/dashboard/AdminServicesTable";
import { auth } from "@/lib/auth";
import { serverAuthFetch } from "@/lib/apis/server-api";
import type { ApiResponse, IUser, IWeddingService } from "@/types/wedding";

interface TransactionDoc {
  _id?: string;
  amount: number;
  status: string;
}

export default async function AdminOverviewPage() {
  const [session, usersRes, servicesRes, pendingQueueRes, transactionsRes] =
    await Promise.all([
      auth.api.getSession({ headers: await headers() }),
      serverAuthFetch<ApiResponse<IUser[]>>("/users", {
        cache: "no-store",
      }).catch(() => ({
        success: false,
        data: [] as IUser[],
      })),
      serverAuthFetch<ApiResponse<IWeddingService[]>>("/service", {
        cache: "no-store",
      }).catch(() => ({
        success: false,
        data: [] as IWeddingService[],
      })),
      serverAuthFetch<ApiResponse<IWeddingService[]>>(
        "/service?status=pending&limit=3",
        { cache: "no-store" }
      ).catch(() => ({
        success: false,
        data: [] as IWeddingService[],
      })),
      serverAuthFetch<ApiResponse<TransactionDoc[]>>("/payments/transactions", {
        cache: "no-store",
      }).catch(() => ({
        success: false,
        data: [] as TransactionDoc[],
      })),
    ]);

  if (!session?.user) {
    redirect("/sign-in");
  }

  const users = usersRes.data ?? [];
  const services = servicesRes.data ?? [];
  const pendingQueueServices = pendingQueueRes.data ?? [];
  const transactions = transactionsRes.data ?? [];
  const totalRevenue = transactions
    .filter((t) => t.status === "paid")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  const vendors = users.filter((u) => u.role === "vendor");
  const freeVendors = vendors.filter((u) => u.vendorTier !== "premium").length;
  const premiumVendors = vendors.filter((u) => u.vendorTier === "premium").length;
  const customers = users.filter((u) => u.role === "customer");
  const pendingServices = services.filter(
    (s) => (s.status ?? "pending") === "pending"
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <p className="text-xs font-medium text-rosewood">
            Platform administration
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-deep-ink tracking-tight">
            Director overview — {session.user.name}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-sans">
            Monitor platform metrics, curate pending artisan listings, and manage system users.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-botanical-sage border border-emerald-200/80 text-xs font-medium">
            <span className="size-1.5 rounded-full bg-botanical-sage" />
            System status: Healthy
          </span>
        </div>
      </div>

      {/* 6 StatCards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label="Total Users"
          value={users.length}
          description="Registered accounts"
          icon={Users}
        />
        <StatCard
          label="Vendors"
          value={vendors.length}
          description={`${freeVendors} Free, ${premiumVendors} Premium`}
          icon={Store}
        />
        <StatCard
          label="Customers"
          value={customers.length}
          description="Planning clients"
          icon={Heart}
        />
        <StatCard
          label="Total Services"
          value={services.length}
          description="Across 6 categories"
          icon={FolderKanban}
        />
        <StatCard
          label="Pending Services"
          value={pendingServices.length}
          trend={{ value: "Action Required", isPositive: false }}
          description="Awaiting moderation"
          icon={AlertCircle}
        />
        <StatCard
          label="Transactions"
          value={transactions.length}
          trend={{ value: `$${totalRevenue.toFixed(0)} USD`, isPositive: true }}
          description="Stripe ledger"
          icon={Receipt}
        />
      </div>

      {/* Pending Services Moderation Queue */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-medium text-deep-ink tracking-tight">
              Service moderation queue
            </h2>
            <p className="text-xs text-muted-foreground font-sans mt-0.5">
              Review and approve pending wedding vendor package submissions
            </p>
          </div>
          <Link
            href="/dashboard/admin/services"
            className="inline-flex items-center gap-1 text-xs font-medium text-rosewood hover:underline tabular-nums"
          >
            <span>Manage all services ({services.length})</span>
            <ArrowRight className="size-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <AdminServicesTable
          services={pendingQueueServices}
          initialStatusFilter="pending"
          backendLimit={3}
        />
      </div>
    </div>
  );
}
