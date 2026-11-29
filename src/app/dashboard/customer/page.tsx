import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import {
  CalendarCheck2,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
} from "lucide-react";
import { StatCard } from "@/components/shared/StatCard";
import { BookingsTable } from "@/components/dashboard/BookingsTable";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/auth";
import { serverAuthFetch } from "@/lib/apis/server-api";
import type { ApiResponse, BookingRequest } from "@/types/wedding";

type BookingDoc = BookingRequest & { _id?: string };

export default async function CustomerOverviewPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  let bookings: BookingRequest[] = [];

  try {
    const res = await serverAuthFetch<ApiResponse<BookingDoc[]>>(
      `/bookings?customerId=${session.user.id}`,
      { cache: "no-store" }
    );
    bookings = (res.data ?? []).map((b) => ({
      ...b,
      id: b._id || b.id,
    }));
  } catch {
    bookings = [];
  }

  const userName = session.user.name ?? "Guest";
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const acceptedCount = bookings.filter((b) => b.status === "accepted").length;
  const rejectedCount = bookings.filter((b) => b.status === "rejected").length;

  return (
    <div className="space-y-8">
      {/* Dashboard Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <p className="text-xs font-medium text-rosewood">
            Customer overview
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-deep-ink tracking-tight">
            {userName}&apos;s planning ledger
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-sans">
            Track celebration milestones, vendor responses, and active date requests.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-rosewood hover:bg-rosewood-hover text-pure-alabaster rounded-lg h-9 px-4 text-sm font-medium"
            )}
          >
            <Search className="size-4 mr-1.5" strokeWidth={1.5} />
            Find services
          </Link>
        </div>
      </div>

      {/* 4 StatCards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Inquiries"
          value={bookings.length}
          description="Services contacted"
          icon={CalendarCheck2}
        />
        <StatCard
          label="Pending Review"
          value={pendingCount}
          trend={{ value: "Awaiting Vendor", isPositive: true }}
          description="In review by artisans"
          icon={Clock}
        />
        <StatCard
          label="Confirmed Dates"
          value={acceptedCount}
          trend={{ value: "Accepted", isPositive: true }}
          description="Date locked in"
          icon={CheckCircle2}
        />
        <StatCard
          label="Declined Inquiries"
          value={rejectedCount}
          trend={{ value: "Schedule Clash", isPositive: false }}
          description="Needs alternative"
          icon={XCircle}
        />
      </div>

      {/* Recent Bookings Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-medium text-deep-ink tracking-tight">
              Recent booking inquiries
            </h2>
            <p className="text-xs text-muted-foreground font-sans mt-0.5">
              Direct inquiries submitted to vendor calendars
            </p>
          </div>
          <Link
            href="/dashboard/customer/bookings"
            className="text-xs font-medium text-rosewood hover:underline tabular-nums"
          >
            View all ({bookings.length})
          </Link>
        </div>

        <BookingsTable bookings={bookings} limit={3} showViewAll={true} />
      </div>
    </div>
  );
}
