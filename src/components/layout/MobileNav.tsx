"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight, LayoutDashboard, User, LogOut } from "lucide-react";
import { buildSignInUrl, buildSignUpUrl } from "@/lib/auth-redirect";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/shared/Logo";
import { SERVICE_CATEGORIES, type IUser } from "@/types/wedding";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  user?: IUser | null;
  onLogout?: () => void;
}

export function MobileNav({ user, onLogout }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const dashboardLink =
    user?.role === "vendor"
      ? "/dashboard/vendor"
      : user?.role === "admin"
      ? "/dashboard/admin"
      : "/dashboard/customer";

  const profileLink =
    user?.role === "vendor"
      ? "/dashboard/vendor/profile"
      : user?.role === "admin"
      ? "/dashboard/admin/profile"
      : "/dashboard/customer/profile";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden size-11 min-h-[44px] min-w-[44px] text-deep-ink hover:bg-soft-pearl rounded-lg"
            aria-label="Open navigation menu"
          />
        }
      >
        <Menu className="size-5" strokeWidth={1.5} />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[85vw] max-w-[320px] p-6 bg-pure-alabaster border-l border-border flex flex-col justify-between overflow-y-auto"
      >
        <div className="space-y-6">
          <SheetHeader className="p-0 border-b border-border pb-4 text-left">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <Logo size="sm" />
          </SheetHeader>

          {/* Primary Navigation Links */}
          <nav className="flex flex-col space-y-1" aria-label="Mobile">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={cn(
                "min-h-[44px] flex items-center px-3 text-sm font-medium rounded-lg transition-colors hover:bg-soft-pearl hover:text-rosewood",
                pathname === "/"
                  ? "bg-soft-pearl text-deep-ink"
                  : "text-deep-ink"
              )}
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className={cn(
                "min-h-[44px] flex items-center px-3 text-sm font-medium rounded-lg transition-colors hover:bg-soft-pearl hover:text-rosewood",
                pathname === "/services"
                  ? "bg-soft-pearl text-deep-ink"
                  : "text-deep-ink"
              )}
            >
              Browse Services
            </Link>
          </nav>

          {/* Wedding Categories Quick Links */}
          <div className="space-y-2 pt-4 border-t border-border">
            <p className="px-3 text-xs font-medium text-muted-foreground">
              Wedding categories
            </p>
            <div className="flex flex-col space-y-1">
              {SERVICE_CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  href={`/services?category=${encodeURIComponent(cat)}`}
                  onClick={() => setOpen(false)}
                  className="min-h-[44px] px-3 text-sm text-muted-foreground hover:text-rosewood hover:bg-soft-pearl rounded-lg transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">{cat}</span>
                  <ArrowRight className="size-3.5 shrink-0" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Auth / User Section */}
        <div className="pt-6 border-t border-border mt-6 space-y-3">
          {user ? (
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-soft-pearl border border-border min-w-0">
                <p className="text-sm font-medium text-deep-ink font-serif truncate">
                  {user.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href={dashboardLink}
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "w-full min-h-[44px] h-11 rounded-lg text-sm font-medium border-border justify-start px-3"
                  )}
                >
                  <LayoutDashboard
                    className="size-4 mr-2 shrink-0"
                    strokeWidth={1.5}
                  />
                  Dashboard
                </Link>
                <Link
                  href={profileLink}
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "w-full min-h-[44px] h-11 rounded-lg text-sm font-medium border-border justify-start px-3"
                  )}
                >
                  <User className="size-4 mr-2 shrink-0" strokeWidth={1.5} />
                  Profile Settings
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    onLogout?.();
                    setOpen(false);
                  }}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "w-full min-h-[44px] h-11 rounded-lg text-sm font-medium text-rosewood hover:bg-soft-pearl justify-start px-3 cursor-pointer"
                  )}
                >
                  <LogOut className="size-4 mr-2 shrink-0" strokeWidth={1.5} />
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              <Link
                href={
                  pathname && pathname !== "/"
                    ? buildSignInUrl(pathname)
                    : "/sign-in"
                }
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full min-h-[44px] rounded-lg h-11 border-border text-deep-ink text-sm font-medium"
                )}
              >
                Sign in
              </Link>
              <Link
                href={
                  pathname && pathname !== "/"
                    ? buildSignUpUrl(pathname)
                    : "/sign-up"
                }
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "w-full min-h-[44px] rounded-lg h-11 bg-rosewood hover:bg-rosewood-hover text-pure-alabaster text-sm font-medium"
                )}
              >
                Get started
              </Link>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
