export function getSafeCallbackUrl(rawUrl?: string | null): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return null;
  }
  if (trimmed.startsWith("/sign-in") || trimmed.startsWith("/sign-up")) {
    return null;
  }
  return trimmed;
}

export function buildSignInUrl(callbackUrl?: string | null): string {
  const safe = getSafeCallbackUrl(callbackUrl);
  return safe ? `/sign-in?callbackUrl=${encodeURIComponent(safe)}` : "/sign-in";
}

export function buildSignUpUrl(callbackUrl?: string | null): string {
  const safe = getSafeCallbackUrl(callbackUrl);
  return safe ? `/sign-up?callbackUrl=${encodeURIComponent(safe)}` : "/sign-up";
}

export function getDefaultDashboardPath(role?: string | null): string {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  return "/dashboard/customer";
}
