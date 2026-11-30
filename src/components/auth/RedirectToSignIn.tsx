"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { buildSignInUrl } from "@/lib/auth-redirect";

export function RedirectToSignIn() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const query = typeof window !== "undefined" ? window.location.search : "";
    const currentUrl = `${pathname}${query}`;
    router.replace(buildSignInUrl(currentUrl));
  }, [pathname, router]);

  return null;
}
