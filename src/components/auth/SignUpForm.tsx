"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Upload, User, Store, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  const [isUploading, setIsUploading] = useState(false);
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
          setIsUploading(true);
      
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
          } finally {
            setIsUploading(false);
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
          <label className="text-xs font-medium text-[#18181B]">
            Account role
          </label>
          <div className="grid grid-cols-2 gap-3">
            {/* Customer Card */}
            <button
              type="button"
              onClick={() => setRole("customer")}
              className={cn(
                "flex flex-col items-start p-3.5 rounded-lg border text-left transition-colors duration-200 cursor-pointer focus:outline-hidden",
                role === "customer"
                  ? "border-[#881337] bg-[#F7F6F3] text-[#18181B]"
                  : "border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:bg-[#F7F6F3]/60"
              )}
            >
              <div className="w-full flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <User
                    className={cn(
                      "size-4 shrink-0",
                      role === "customer" ? "text-[#881337]" : "text-[#52525B]"
                    )}
                    strokeWidth={1.35}
                  />
                  <span className="text-xs font-semibold text-[#18181B]">
                    Customer
                  </span>
                </div>
                {role === "customer" && (
                  <Check className="size-3.5 text-[#881337] shrink-0" strokeWidth={2} />
                )}
              </div>
              <span className="text-[11px] text-[#52525B]">
                Plan & book services
              </span>
            </button>

            {/* Vendor Card */}
            <button
              type="button"
              onClick={() => setRole("vendor")}
              className={cn(
                "flex flex-col items-start p-3.5 rounded-lg border text-left transition-colors duration-200 cursor-pointer focus:outline-hidden",
                role === "vendor"
                  ? "border-[#881337] bg-[#F7F6F3] text-[#18181B]"
                  : "border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:bg-[#F7F6F3]/60"
              )}
            >
              <div className="w-full flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <Store
                    className={cn(
                      "size-4 shrink-0",
                      role === "vendor" ? "text-[#881337]" : "text-[#52525B]"
                    )}
                    strokeWidth={1.35}
                  />
                  <span className="text-xs font-semibold text-[#18181B]">
                    Vendor
                  </span>
                </div>
                {role === "vendor" && (
                  <Check className="size-3.5 text-[#881337] shrink-0" strokeWidth={2} />
                )}
              </div>
              <span className="text-[11px] text-[#52525B]">
                List & manage bookings
              </span>
            </button>
          </div>
        </div>

        {/* Full Name */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-medium text-[#18181B]">
            Full name
          </label>
          <Input
            type="text"
            required
            placeholder="e.g. Eleanor Vance"
            name="name"
            disabled={loading || googleLoading}
            className="h-11 rounded-lg bg-[#FFFFFF] border-[#E4E4E7] text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus-visible:ring-[#881337]/25 focus-visible:border-[#881337] disabled:opacity-70"
          />
        </div>

        {/* Business / Studio Name (Vendors only) */}
        {role === "vendor" && (
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-medium text-[#18181B]">
              Business / studio name
            </label>
            <Input
              type="text"
              required
              placeholder="e.g. Atelier Lumière Studio"
              name="businessName"
              disabled={loading || googleLoading}
              className="h-11 rounded-lg bg-[#FFFFFF] border-[#E4E4E7] text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus-visible:ring-[#881337]/25 focus-visible:border-[#881337] disabled:opacity-70"
            />
          </div>
        )}

        {/* Email Address */}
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

        {/* Password */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-medium text-[#18181B]">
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
          {/* Quiet Password Requirements */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-sans">
            <span
              className={cn(
                "inline-flex items-center gap-1 transition-colors",
                hasMinLength ? "text-botanical-sage font-medium" : "text-[#52525B]"
              )}
            >
              <Check className="size-3 shrink-0" strokeWidth={1.75} />
              <span>Min 6 chars</span>
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 transition-colors",
                hasUppercase ? "text-botanical-sage font-medium" : "text-[#52525B]"
              )}
            >
              <Check className="size-3 shrink-0" strokeWidth={1.75} />
              <span>1 uppercase</span>
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 transition-colors",
                hasLowercase ? "text-botanical-sage font-medium" : "text-[#52525B]"
              )}
            >
              <Check className="size-3 shrink-0" strokeWidth={1.75} />
              <span>1 lowercase</span>
            </span>
          </div>
        </div>

        {/* Compact Horizontal Profile Image Uploader */}
        <div className="space-y-1.5 text-left">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#18181B]">Profile photo</span>
            <span className="text-[#52525B]">Optional</span>
          </div>
          <div className="flex items-center gap-3.5">
            <Avatar className="size-12 shrink-0 border border-[#E4E4E7] bg-[#F7F6F3]">
              {fileUrl && <AvatarImage src={fileUrl} alt="Profile preview" />}
              <AvatarFallback className="bg-[#F7F6F3] text-[#52525B]">
                <User className="size-4" strokeWidth={1.5} />
              </AvatarFallback>
            </Avatar>

            <label className="flex-1 min-w-0 flex items-center justify-between gap-3 px-3.5 h-11 rounded-lg border border-dashed border-[#E4E4E7] bg-[#FFFFFF] hover:bg-[#F7F6F3] hover:border-[#881337] transition-colors duration-200 cursor-pointer">
              <div className="flex items-center gap-2 min-w-0">
                {isUploading ? (
                  <Loader2
                    className="size-4 animate-spin text-[#881337] shrink-0"
                    strokeWidth={1.5}
                  />
                ) : (
                  <Upload
                    className="size-4 text-[#52525B] shrink-0"
                    strokeWidth={1.5}
                  />
                )}
                <span className="text-xs font-medium text-[#18181B] truncate">
                  {isUploading
                    ? "Uploading photo..."
                    : fileUrl
                    ? "Change uploaded photo"
                    : "Upload photo"}
                </span>
              </div>
              <span className="text-[11px] text-[#52525B] shrink-0">
                Max 2MB
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isUploading || loading || googleLoading}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {/* Submit Rosewood CTA */}
        <Button
          type="submit"
          disabled={
            loading ||
            googleLoading ||
            isUploading ||
            (password.length > 0 && !isPasswordValid)
          }
          className="w-full bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-11 text-sm font-medium transition-colors duration-200 mt-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="size-4 animate-spin shrink-0" strokeWidth={1.5} />
              <span>Creating Account...</span>
            </span>
          ) : (
            "Create Account"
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
        onClick={handleGoogleSignUp}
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

      {/* Redirect to Sign In */}
      <p className="text-center text-xs text-[#52525B] font-sans pt-1">
        Already have an account?{" "}
        <Link
          href={buildSignInUrl(callbackUrl)}
          className="font-medium text-[#881337] hover:underline transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
