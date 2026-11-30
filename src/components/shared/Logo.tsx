import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
  size?: "sm" | "md" | "lg";
  withWordmark?: boolean;
}

export function Logo({
  className,
  href = "/",
  size = "md",
}: LogoProps) {
  const heightClass = {
    sm: "h-8 w-auto",
    md: "h-10 w-auto",
    lg: "h-12 w-auto",
  }[size];

  const content = (
    <div
      className={cn(
        "inline-flex items-center select-none font-serif tracking-tight",
        className
      )}
    >
      <Image
        src="/logo.png"
        alt="WedPlan — Your Complete Wedding Partner"
        width={180}
        height={84}
        priority
        className={cn(heightClass, "object-contain rounded-md")}
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-hidden">
        {content}
      </Link>
    );
  }

  return content;
}
