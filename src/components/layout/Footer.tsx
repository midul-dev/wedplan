import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { SERVICE_CATEGORIES } from "@/types/wedding";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#F7F6F3] border-t border-[#E4E4E7] text-[#18181B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Balanced Multi-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column (wider on desktop) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <Logo size="sm" />
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#18181B]">
                WedPlan
              </span>
            </div>
            <p className="font-sans text-sm text-[#52525B] leading-relaxed max-w-sm">
              WedPlan connects engaged couples with vetted venues, documentary
              photographers, florists, and couture ateliers for one cohesive
              celebration.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="font-sans text-xs uppercase tracking-widest font-medium text-[#18181B]">
              Navigation
            </p>
            <ul className="space-y-2.5 font-sans text-sm text-[#52525B]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#881337] transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#881337] transition-colors duration-200"
                >
                  Browse Services
                </Link>
              </li>
              <li>
                <Link
                  href="/sign-in"
                  className="hover:text-[#881337] transition-colors duration-200"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/sign-up"
                  className="hover:text-[#881337] transition-colors duration-200"
                >
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Wedding Categories */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-sans text-xs uppercase tracking-widest font-medium text-[#18181B]">
              Categories
            </p>
            <ul className="space-y-2.5 font-sans text-sm text-[#52525B]">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/services?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#881337] transition-colors duration-200 truncate block"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-sans text-xs uppercase tracking-widest font-medium text-[#18181B]">
              Contact
            </p>
            <div className="space-y-2.5 font-sans text-sm text-[#52525B]">
              <div className="flex items-center gap-2.5">
                <Mail
                  className="size-4 text-[#52525B] shrink-0"
                  strokeWidth={1.5}
                />
                <span className="truncate">midul@wedplan.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="size-4 text-[#52525B] shrink-0"
                  strokeWidth={1.5}
                />
                <span className="tabular-nums">+1 (800) 555-0194</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin
                  className="size-4 text-[#52525B] shrink-0"
                  strokeWidth={1.5}
                />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Social Links */}
        <div className="mt-12 pt-8 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-[#52525B]">
            © {currentYear} WedPlan Platform Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-3 text-[#52525B]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center size-9 rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] hover:text-[#881337] hover:border-[#881337] transition-colors duration-200"
            >
              <svg
                className="size-4 fill-none stroke-current"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="flex items-center justify-center size-9 rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] hover:text-[#881337] hover:border-[#881337] transition-colors duration-200"
            >
              <svg className="size-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center size-9 rounded-lg bg-[#FFFFFF] border border-[#E4E4E7] hover:text-[#881337] hover:border-[#881337] transition-colors duration-200"
            >
              <svg
                className="size-4 fill-none stroke-current"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
