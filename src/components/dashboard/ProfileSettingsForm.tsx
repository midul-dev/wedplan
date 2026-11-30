"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  Lock,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { IUser } from "@/types/wedding";
import { authClient } from "@/lib/auth-client";
import { authApiFetch } from "@/lib/apis/client-api";
import { resolveProfileImage } from "@/lib/utils";

interface ProfileSettingsFormProps {
  user?: IUser;
}

export function ProfileSettingsForm({ user }: ProfileSettingsFormProps) {
  const router = useRouter();
  const [businessName, setBusinessName] = useState(user?.businessName || "");
  const [avatarUrl, setAvatarUrl] = useState(resolveProfileImage(user) || "");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const getInitials = (n: string) => {
    if (!n) return "U";
    return n
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setIsSaved(false);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;

    try {
      await authClient.updateUser(
        {
          name,
          image: avatarUrl || undefined,
          businessName:
            user?.role === "vendor"
              ? businessName.trim() || undefined
              : undefined,
        },
        {
          onSuccess: async () => {
            if (user?.id) {
              await authApiFetch(`/users/${user.id}`, {
                method: "PATCH",
                body: JSON.stringify({
                  name,
                  image: avatarUrl || undefined,
                  avatarUrl: avatarUrl || undefined,
                  businessName: businessName || undefined,
                }),
              }).catch(() => null);
            }
            setIsSaving(false);
            setIsSaved(true);
            toast.success("Profile saved successfully", {
              description: "Your account details and preferences were updated.",
            });
            router.refresh();
            setIsSaved(false);
          },
          onError: (ctx) => {
            setIsSaving(false);
            const err = ctx.error?.message || "Failed to update profile";
            setErrorMessage(err);
            toast.error("Profile update failed", {
              description: err,
            });
          },
        }
      );
    } catch (err: unknown) {
      setIsSaving(false);
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong while saving your profile";
      setErrorMessage(msg);
      toast.error("Profile update failed", {
        description: msg,
      });
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setAvatarUrl(data.data.display_url);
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

  const roleLabel =
    user?.role === "vendor"
      ? "Vendor"
      : user?.role === "admin"
      ? "Administrator"
      : "Customer";

  const planLabel =
    user?.role === "vendor"
      ? user?.vendorTier === "premium"
        ? "Premium Vendor (Lifetime)"
        : "Free Vendor Plan (Max 3 Services)"
      : user?.role === "admin"
      ? "Platform Administration"
      : "Standard Customer Account";

  return (
    <div className="max-w-3xl space-y-6">
      {isSaved && (
        <div className="p-3.5 bg-emerald-50 text-botanical-sage border border-emerald-200 rounded-lg text-xs flex items-center gap-2">
          <CheckCircle2
            className="size-4 shrink-0 text-botanical-sage"
            strokeWidth={1.5}
          />
          <span>Profile preferences saved successfully.</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-lg text-xs flex items-center gap-2">
          <AlertCircle
            className="size-4 shrink-0 text-rose-700"
            strokeWidth={1.5}
          />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleUpdateProfile} className="space-y-6">
        {/* Card 1: Profile Avatar & Upload */}
        <section className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <Avatar className="size-16 shrink-0 ring-1 ring-[#E4E4E7] bg-[#F7F6F3]">
                {avatarUrl && (
                  <AvatarImage src={avatarUrl} alt={user?.name || ""} />
                )}
                <AvatarFallback className="bg-[#F7F6F3] text-[#881337] text-lg font-serif font-semibold">
                  {getInitials(user?.name || "")}
                </AvatarFallback>
              </Avatar>

              <div className="space-y-1">
                <p className="font-serif text-lg font-semibold tracking-tight text-[#18181B]">
                  Profile photo
                </p>
                <p className="font-sans text-xs text-[#52525B]">
                  JPG, PNG, or WebP up to 2MB
                </p>
              </div>
            </div>

            <label className="inline-flex items-center justify-center gap-2 px-4 h-10 rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] hover:bg-[#F7F6F3] hover:border-[#881337] text-xs font-medium text-[#18181B] cursor-pointer transition-colors duration-200 shrink-0">
              {isUploading ? (
                <>
                  <Loader2
                    className="size-4 animate-spin text-[#881337]"
                    strokeWidth={1.5}
                  />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload
                    className="size-4 text-[#52525B]"
                    strokeWidth={1.5}
                  />
                  <span>Upload new photo</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={isUploading || isSaving}
                className="sr-only"
              />
            </label>
          </div>
        </section>

        {/* Card 2: Editable Identity & Locked Account Metadata */}
        <section className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-medium text-[#18181B]">
                Full name
              </label>
              <Input
                type="text"
                name="name"
                required
                defaultValue={user?.name || ""}
                disabled={isSaving}
                className="h-11 rounded-lg bg-[#FFFFFF] border-[#E4E4E7] text-sm text-[#18181B] focus-visible:ring-[#881337]/25 focus-visible:border-[#881337]"
              />
            </div>

            {user?.role === "vendor" && (
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-medium text-[#18181B]">
                  Business / studio name
                </label>
                <Input
                  type="text"
                  name="businessName"
                  placeholder="e.g. Velvet & Vine Botanical Florals"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  disabled={isSaving}
                  className="h-11 rounded-lg bg-[#FFFFFF] border-[#E4E4E7] text-sm text-[#18181B] focus-visible:ring-[#881337]/25 focus-visible:border-[#881337]"
                />
              </div>
            )}
          </div>

          {/* Quiet Read-Only Account Metadata */}
          <div className="pt-5 border-t border-[#E4E4E7] space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-sans text-xs font-medium text-[#52525B]">
                Locked account specifications
              </p>
              <Lock className="size-3.5 text-[#52525B]" strokeWidth={1.5} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-lg bg-[#F7F6F3] border border-[#E4E4E7] space-y-1 min-w-0">
                <span className="block font-sans text-[11px] text-[#52525B]">
                  Email address
                </span>
                <span className="block font-sans text-xs font-medium text-[#18181B] truncate">
                  {user?.email || "—"}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F7F6F3] border border-[#E4E4E7] space-y-1">
                <span className="block font-sans text-[11px] text-[#52525B]">
                  Assigned role
                </span>
                <span className="block font-sans text-xs font-medium text-[#18181B]">
                  {roleLabel}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F7F6F3] border border-[#E4E4E7] space-y-1">
                <span className="block font-sans text-[11px] text-[#52525B]">
                  Subscription plan
                </span>
                <span className="block font-sans text-xs font-medium text-[#18181B]">
                  {planLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Save CTA */}
          <div className="pt-2 flex justify-end">
            <Button
              type="submit"
              disabled={isSaving || isUploading}
              className="bg-[#881337] hover:bg-[#6f102d] text-white rounded-lg h-11 px-6 text-sm font-medium transition-colors duration-200 disabled:opacity-60 cursor-pointer"
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <Loader2
                    className="size-4 animate-spin shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>Saving changes...</span>
                </span>
              ) : (
                "Save profile changes"
              )}
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
