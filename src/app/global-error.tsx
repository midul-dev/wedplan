"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#fdfbf7] text-[#1f1b16] font-sans flex items-center justify-center px-4">
        <div className="w-full max-w-md p-8 rounded-xl bg-[#f7f4ee] border border-[#1f1b16]/10 text-center space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-medium tracking-tight">
              Application error
            </h2>
            <p className="text-sm text-[#5e554a] leading-relaxed">
              {error?.message || "A critical error occurred. Please reload."}
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-lg h-10 px-5 text-sm font-medium bg-[#881337] hover:bg-[#6f102d] text-[#fdfbf7] transition-colors cursor-pointer"
          >
            <RotateCcw className="size-4" strokeWidth={1.5} />
            Reload page
          </button>
        </div>
      </body>
    </html>
  );
}
