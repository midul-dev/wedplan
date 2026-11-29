export { cn } from "cn";

export function getDashboardPathByRole(role?: string | null): string {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  return "/dashboard/customer";
}

export interface ProfileImageSource {
  image?: string | null;
  avatar?: string | null;
  avatarUrl?: string | null;
  logo?: string | null;
  vendorImage?: string | null;
  data?: {
    image?: string | null;
    avatar?: string | null;
    avatarUrl?: string | null;
    logo?: string | null;
  } | null;
}

export function resolveProfileImage(
  user?: ProfileImageSource | null,
  vendor?: ProfileImageSource | null,
  fallback?: string
): string | undefined {
  return (
    user?.image ||
    user?.avatarUrl ||
    user?.avatar ||
    vendor?.image ||
    vendor?.avatarUrl ||
    vendor?.logo ||
    vendor?.vendorImage ||
    vendor?.data?.image ||
    vendor?.data?.logo ||
    fallback ||
    undefined
  );
}
