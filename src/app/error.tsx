"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft, AlertCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] w-full bg-pure-alabaster flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md p-8 rounded-xl bg-soft-pearl border border-border text-center space-y-5">
        <div className="mx-auto flex size-11 items-center justify-center rounded-lg bg-rose-50 text-rose-700 border border-rose-200/80">
          <AlertCircle className="size-5" strokeWidth={1.5} />
        </div>

        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-medium text-deep-ink tracking-tight">
            Something went wrong
          </h2>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            {error?.message ||
              "An unexpected error occurred while loading this page."}
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            type="button"
            onClick={reset}
            className="w-full sm:w-auto rounded-lg h-10 px-4 text-sm font-medium bg-rosewood hover:bg-rosewood-hover text-pure-alabaster"
          >
            <RotateCcw className="size-4 mr-1.5" strokeWidth={1.5} />
            Try again
          </Button>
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
        </div>
      </div>
    </div>
  );
}
