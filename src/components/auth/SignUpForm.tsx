"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Upload, User, Store, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { signIn, signUp } from "@/lib/auth-client";
import {
  buildSignInUrl,
  getDefaultDashboardPath,
  getSafeCallbackUrl,
} from "@/lib/auth-redirect";

export function SignUpForm({
  initialCallbackUrl = null,
}: {
  initialCallbackUrl?: string | null;
}) {
  const searchParams = useSearchParams();
  const callbackUrl =
    getSafeCallbackUrl(searchParams.get("callbackUrl")) ||
    getSafeCallbackUrl(initialCallbackUrl);
  const [role, setRole] = useState<"customer" | "vendor">("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    try {
      const target =
        callbackUrl ||
        getSafeCallbackUrl(
          typeof window !== "undefined"
            ? new URLSearchParams(window.location.search).get("callbackUrl")
            : null
        ) ||
        "/dashboard/customer";
      await signIn.social({
        provider: "google",
        callbackURL: target,
      });
    } catch (err: unknown) {
      setGoogleLoading(false);
      toast.error("Google sign up failed", {
        description:
          err instanceof Error ? err.message : "Unable to connect to Google.",
      });
    }
  };

  const hasMinLength = password.length >= 6;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {

       const file = e.target.files?.[0];
          if (!file) return;
          if (file.size > 2 * 1024 * 1024) {
            toast.error("File too large", {
              description: "Please upload an image smaller than 2MB.",
            });
            return;
          }

          const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
          if (!apiKey) {
            toast.error("Upload unavailable", {
              description: "Image upload service is not configured.",
            });
            return;
          }
      
          const formData = new FormData();
          formData.append("image", file);
      
          const toastId = toast.loading("Uploading image...");
      
          try {
            const res = await fetch(
              `https://api.imgbb.com/1/upload?key=${apiKey}`,
              {
                method: "POST",
                body: formData,
              },
            );
            const data = await res.json();
            if (data.success) {
              setFileUrl(data.data.display_url); 
              toast.success("Image uploaded!", { id: toastId });
            } else {
              throw new Error(data.error?.message || "Upload failed");
            }
          } catch (error) {
            toast.error("Upload failed", {
              id: toastId,
              description:
                error instanceof Error
                  ? error.message
                  : "Something went wrong while uploading.",
            });
          }

  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries()) as {
      email: string;
      name: string;
      password: string;
      businessName?: string;
      image?: string;
    };

    if (role === "vendor" && !user.businessName?.trim()) {
      toast.error("Business name is required", {
        description: "Please enter your studio or business name.",
      });
      return;
    }

    if (
      user.password.length < 6 ||
      !/[A-Z]/.test(user.password) ||
      !/[a-z]/.test(user.password)
    ) {
      toast.error("Password does not meet requirements", {
        description:
          "Use at least 6 characters with one uppercase and one lowercase letter.",
      });
      return;
    }

    setLoading(true);

    try {
      await signUp.email(
        {
          email: user.email,
          password: user.password,
          name: user.name,
          role: role,
          businessName:
            role === "vendor" ? user.businessName?.trim() : undefined,
          image: fileUrl ?? undefined,
        },
        {
          onRequest: () => {
            setLoading(true);
          },
          onSuccess: () => {
            setLoading(false);
            const targetUrl =
              callbackUrl ||
              getSafeCallbackUrl(
                typeof window !== "undefined"
                  ? new URLSearchParams(window.location.search).get(
                      "callbackUrl"
                    )
                  : null
              ) ||
              getDefaultDashboardPath(role);

            toast.success("Account created successfully!", {
              description:
                targetUrl !== getDefaultDashboardPath(role)
                  ? "Welcome to WedPlan! Returning to your page..."
                  : `Welcome to WedPlan! Redirecting to your ${
                      role === "vendor" ? "vendor" : "customer"
                    } dashboard...`,
            });
            window.location.assign(targetUrl);
          },
          onError: (ctx) => {
            setLoading(false);
            toast.error(ctx.error?.message || "Failed to create account", {
              description: "Please check your details and try again.",
            });
          },
        }
      );
    } catch (err: unknown) {
      setLoading(false);
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      toast.error("Registration failed", {
        description: message,
      });
    }
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Account Role Selector (Customer vs Vendor Only) */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-deep-ink">
            I want to join WedPlan as:
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {/* Customer Pill */}
            <button
              type="button"
              onClick={() => setRole("customer")}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer focus:outline-hidden",
                role === "customer"
                  ? "border-rosewood bg-rose-50/50 text-rosewood font-medium shadow-xs ring-1 ring-rosewood"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              )}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <User className="size-3.5" />
                <span className="text-xs font-semibold">Customer / Couple</span>
              </div>
              <span className="text-[10px] text-zinc-500">
                Plan & book services
              </span>
            </button>

            {/* Vendor Pill */}
            <button
              type="button"
              onClick={() => setRole("vendor")}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer focus:outline-hidden",
                role === "vendor"
                  ? "border-rosewood bg-rose-50/50 text-rosewood font-medium shadow-xs ring-1 ring-rosewood"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              )}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <Store className="size-3.5" />
                <span className="text-xs font-semibold">Wedding Vendor</span>
              </div>
              <span className="text-[10px] text-zinc-500">
                List services & receive bookings
              </span>
            </button>
          </div>
        </div>

        {/* Full Name */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-deep-ink">
            Full Name
          </label>
          <Input
            type="text"
            required
            placeholder="e.g. Eleanor Vance"
            name="name"
            className="rounded-xl bg-white border-zinc-200 h-10 text-sm focus-visible:ring-rosewood/30 focus-visible:border-rosewood"
          />
        </div>

        {/* Business / Studio Name (Vendors only) */}
        {role === "vendor" && (
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold text-deep-ink">
              Business / Studio Name
            </label>
            <Input
              type="text"
              required
              placeholder="e.g. Atelier Lumière Studio"
              name="businessName"
              className="rounded-xl bg-white border-zinc-200 h-10 text-sm focus-visible:ring-rosewood/30 focus-visible:border-rosewood"
            />
          </div>
        )}

        {/* Email Address */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-deep-ink">
            Email Address
          </label>
          <Input
            type="email"
            required
            placeholder="you@example.com"
            name="email"
            className="rounded-xl bg-white border-zinc-200 h-10 text-sm focus-visible:ring-rosewood/30 focus-visible:border-rosewood"
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-deep-ink">
            Password
          </label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              name="password"
              className="rounded-xl bg-white border-zinc-200 h-10 text-sm pr-10 focus-visible:ring-rosewood/30 focus-visible:border-rosewood"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 focus:outline-hidden"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {/* Live Password Rules */}
          <ul className="space-y-1 pt-1 text-[11px] font-sans">
            <li
              className={cn(
                "flex items-center gap-1.5 transition-colors",
                hasMinLength ? "text-botanical-sage font-medium" : "text-muted-foreground"
              )}
            >
              <Check className="size-3 shrink-0" strokeWidth={1.75} />
              <span>Minimum 6 characters</span>
            </li>
            <li
              className={cn(
                "flex items-center gap-1.5 transition-colors",
                hasUppercase ? "text-botanical-sage font-medium" : "text-muted-foreground"
              )}
            >
              <Check className="size-3 shrink-0" strokeWidth={1.75} />
              <span>One uppercase letter</span>
            </li>
            <li
              className={cn(
                "flex items-center gap-1.5 transition-colors",
                hasLowercase ? "text-botanical-sage font-medium" : "text-muted-foreground"
              )}
            >
              <Check className="size-3 shrink-0" strokeWidth={1.75} />
              <span>One lowercase letter</span>
            </li>
          </ul>
        </div>

        {/* Optional Profile Image Dropzone UI */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold text-deep-ink flex items-center justify-between">
            <span>Profile Photo</span>
            <span className="text-zinc-400 font-normal">Optional</span>
          </label>
          <label className="relative flex flex-col items-center justify-center p-3.5 border-2 border-dashed border-zinc-200 rounded-xl bg-soft-pearl/40 hover:bg-soft-pearl/70 transition-colors cursor-pointer text-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
            {fileUrl ? (
              <div className="flex items-center gap-2 text-xs text-botanical-sage font-medium">
                <Check className="size-3.5" />
                <span className="truncate max-w-[200px]">{fileUrl}</span>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-center size-8 mx-auto rounded-lg bg-white border border-zinc-200 text-zinc-400">
                  <Upload className="size-3.5" />
                </div>
                <p className="text-xs text-zinc-600 font-medium">
                  Click or drag to upload avatar
                </p>
                <p className="text-[10px] text-zinc-400">
                  PNG, JPG or WEBP up to 5MB
                </p>
              </div>
            )}
          </label>
        </div>

        {/* Submit Rosewood CTA */}
        <Button
          type="submit"
          disabled={loading || googleLoading || (password.length > 0 && !isPasswordValid)}
          className="w-full bg-rosewood hover:bg-rosewood-hover text-white rounded-xl h-11 text-sm font-medium transition-colors shadow-xs mt-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="size-4 animate-spin shrink-0" />
              <span>Creating Account...</span>
            </span>
          ) : (
            "Create Account"
          )}
        </Button>
      </form>

      {/* Subtle Divider */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-pure-alabaster px-3 text-zinc-400 font-medium">
            or continue with
          </span>
        </div>
      </div>

      {/* Google Sign In Button */}
      <Button
        type="button"
        variant="outline"
        disabled={loading || googleLoading}
        onClick={handleGoogleSignUp}
        className="w-full h-11 rounded-xl border-zinc-200 text-deep-ink hover:bg-zinc-50 font-medium text-sm flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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

      {/* Redirect to Sign In */}
      <p className="text-center text-xs text-zinc-600 font-sans pt-1">
        Already have an account?{" "}
        <Link
          href={buildSignInUrl(callbackUrl)}
          className="font-medium text-rosewood hover:underline transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
