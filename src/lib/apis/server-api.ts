import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function serverAuthFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const incomingHeaders = await headers();
  const { token } = await auth.api.getToken({
    headers: incomingHeaders,
  });
  console.log("JWT Token:", token);

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Server request failed");
  }

  return data as T;
}