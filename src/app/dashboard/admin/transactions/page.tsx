import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  AdminTransactionsTable,
  AdminTransactionItem,
} from "@/components/dashboard/AdminTransactionsTable";
import { auth } from "@/lib/auth";
import { serverAuthFetch } from "@/lib/apis/server-api";
import type { ApiResponse, IUser } from "@/types/wedding";

export const metadata = {
  title: "Transactions Ledger — Admin Portal",
  description:
    "Immutable read-only ledger of all platform Stripe payments and vendor upgrades.",
};

interface BackendTransaction {
  _id?: string;
  vendorId: string;
  vendorEmail?: string;
  plan: string;
  paymentType?: string;
  amount: number;
  currency?: string;
  stripeSessionId: string;
  stripePaymentIntentId?: string | null;
  status: string;
  createdAt: string;
}

export default async function AdminTransactionsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    redirect("/sign-in");
  }

  const [transactionsRes, usersRes] = await Promise.all([
    serverAuthFetch<ApiResponse<BackendTransaction[]>>(
      "/payments/transactions",
      { cache: "no-store" }
    ).catch(() => ({ success: false, data: [] as BackendTransaction[] })),
    serverAuthFetch<ApiResponse<IUser[]>>("/users", {
      cache: "no-store",
    }).catch(() => ({ success: false, data: [] as IUser[] })),
  ]);

  const userMap = new Map<string, IUser>();
  for (const user of usersRes.data ?? []) {
    if (user.id) userMap.set(String(user.id), user);
    if (user._id) userMap.set(String(user._id), user);
  }

  const transactions: AdminTransactionItem[] = (transactionsRes.data ?? []).map(
    (tx) => {
      const vendor = userMap.get(String(tx.vendorId));
      return {
        id: tx._id || tx.stripeSessionId,
        vendorId: tx.vendorId,
        vendorName:
          vendor?.businessName ||
          vendor?.name ||
          tx.vendorEmail ||
          "Vendor Partner",
        plan: tx.plan || "premium",
        paymentType: tx.paymentType || "one_time",
        amount: Number(tx.amount) || 0,
        currency: (tx.currency || "USD").toUpperCase(),
        stripePaymentIntentId: tx.stripePaymentIntentId || tx.stripeSessionId,
        status: tx.status || "paid",
        createdAt: tx.createdAt,
      };
    }
  );

  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-zinc-200 space-y-1">
        <p className="text-xs uppercase tracking-wider font-semibold text-rosewood">
          Financial Records
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-deep-ink tracking-tight">
          Vendor Transactions Ledger
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 font-sans">
          Read-only record of all Stripe vendor upgrade payments, payment IDs,
          and timestamps.
        </p>
      </div>

      <AdminTransactionsTable transactions={transactions} />
    </div>
  );
}
