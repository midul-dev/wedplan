import React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-pure-alabaster flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="flex justify-center">
          <Logo size="md" />
        </div>

        <div className="p-8 rounded-xl bg-soft-pearl border border-border space-y-4">
          <p className="text-xs font-medium text-rosewood tabular-nums">
            404 — Page not found
          </p>
          <h1 className="font-serif text-3xl font-medium text-deep-ink tracking-tight">
            This page could not be found
          </h1>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            The listing or page you are looking for may have been moved,
            removed, or the link may be incorrect.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full sm:w-auto rounded-lg h-10 px-4 text-sm font-medium border-border text-deep-ink hover:bg-pure-alabaster"
              )}
            >
              <ArrowLeft className="size-4 mr-1.5" strokeWidth={1.5} />
              Back to home
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "default" }),
                "w-full sm:w-auto rounded-lg h-10 px-4 text-sm font-medium bg-rosewood hover:bg-rosewood-hover text-pure-alabaster"
              )}
            >
              <Search className="size-4 mr-1.5" strokeWidth={1.5} />
              Browse services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
