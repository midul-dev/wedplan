"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signIn } from "@/lib/auth-client";
import { toast } from "@/components/ui/sonner";
import {
  buildSignUpUrl,
  getDefaultDashboardPath,
  getSafeCallbackUrl,
} from "@/lib/auth-redirect";

export function SignInForm({
  initialCallbackUrl = null,
}: {
  initialCallbackUrl?: string | null;
}) {
  const searchParams = useSearchParams();
  const callbackUrl =
    getSafeCallbackUrl(searchParams.get("callbackUrl")) ||
    getSafeCallbackUrl(initialCallbackUrl);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const resolveCallbackUrl = () =>
    callbackUrl ||
    getSafeCallbackUrl(
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("callbackUrl")
        : null
    );

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await signIn.social({
        provider: "google",
        callbackURL: resolveCallbackUrl() || "/dashboard/customer",
      });
    } catch (err: unknown) {
      setGoogleLoading(false);
      toast.error("Google sign in failed", {
        description:
          err instanceof Error ? err.message : "Unable to connect to Google.",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    setLoading(true);

    try {
      await signIn.email(
        {
          email,
          password,
          rememberMe: false,
        },
        {
          onRequest: () => {
            setLoading(true);
          },
          onSuccess: (ctx) => {
            setLoading(false);
            const userName = (ctx.data as { user?: { name?: string; role?: string } })?.user?.name || "there";
            const userRole = (ctx.data as { user?: { name?: string; role?: string } })?.user?.role || "customer";

            const targetUrl =
              callbackUrl ||
              getSafeCallbackUrl(
                typeof window !== "undefined"
                  ? new URLSearchParams(window.location.search).get(
                      "callbackUrl"
                    )
                  : null
              ) ||
              getDefaultDashboardPath(userRole);

            toast.success(`Welcome back, ${userName}!`, {
              description:
                targetUrl !== getDefaultDashboardPath(userRole)
                  ? "Signed in successfully. Returning to your page..."
                  : "Signed in successfully. Redirecting to your dashboard...",
            });

            window.location.assign(targetUrl);
          },
          onError: (ctx) => {
            setLoading(false);
            toast.error(ctx.error?.message || "Invalid email or password", {
              description: "Please check your login details and try again.",
            });
          },
        }
      );
    } catch (err: unknown) {
      setLoading(false);
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      toast.error("Sign in failed", {
        description: message,
      });
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-medium text-[#18181B]">
            Email address
          </label>
          <Input
            type="email"
            required
            placeholder="you@example.com"
            name="email"
            disabled={loading || googleLoading}
            className="h-11 rounded-lg bg-[#FFFFFF] border-[#E4E4E7] text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus-visible:ring-[#881337]/25 focus-visible:border-[#881337] disabled:opacity-70"
          />
        </div>

        {/* Password Field */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-medium text-[#18181B]">
            Password
          </label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              required
              placeholder="••••••••"
              name="password"
              disabled={loading || googleLoading}
              className="h-11 rounded-lg bg-[#FFFFFF] border-[#E4E4E7] text-sm text-[#18181B] pr-10 placeholder:text-[#52525B]/60 focus-visible:ring-[#881337]/25 focus-visible:border-[#881337] disabled:opacity-70"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={loading || googleLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52525B] hover:text-[#18181B] focus:outline-hidden disabled:opacity-50"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="size-4" strokeWidth={1.5} />
              ) : (
                <Eye className="size-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Primary Rosewood Submit */}
        <Button
          type="submit"
          disabled={loading || googleLoading}
          className="w-full bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-11 text-sm font-medium transition-colors duration-200 mt-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="size-4 animate-spin shrink-0" strokeWidth={1.5} />
              <span>Signing In...</span>
            </span>
          ) : (
            "Sign In"
          )}
        </Button>
      </form>

      {/* Hairline Divider */}
      <div className="relative my-5">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#E4E4E7]" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-[#FFFFFF] px-3 text-xs uppercase tracking-widest text-[#52525B]">
            or continue with
          </span>
        </div>
      </div>

      {/* Google OAuth Button */}
      <Button
        type="button"
        variant="outline"
        disabled={loading || googleLoading}
        onClick={handleGoogleSignIn}
        className="w-full h-11 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] text-[#18181B] hover:bg-[#F7F6F3] font-medium text-sm flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200"
      >
        {googleLoading ? (
          <>
            <Loader2 className="size-4 animate-spin shrink-0" />
            <span>Connecting to Google...</span>
          </>
        ) : (
          <>
            <svg className="size-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </>
        )}
      </Button>

      {/* Redirect to Sign Up */}
      <p className="text-center text-xs text-[#52525B] font-sans pt-1">
        Don&apos;t have an account?{" "}
        <Link
          href={buildSignUpUrl(callbackUrl)}
          className="font-medium text-[#881337] hover:underline transition-colors"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
