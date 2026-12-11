"use client";

import Link from "next/link";
import Logo from "./Logo";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/jobs", label: "Jobs", match: (p: string) => p.startsWith("/jobs"), className: "" },
  { href: "/ai-proof-jobs", label: "AI-Proof Jobs", match: (p: string) => p === "/ai-proof-jobs", className: "hidden sm:inline" },
  { href: "/blog", label: "Blog", match: (p: string) => p.startsWith("/blog"), className: "hidden md:inline" },
  { href: "/faq", label: "FAQ", match: (p: string) => p === "/faq", className: "hidden md:inline" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-brand-border bg-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0" aria-label="Jobs AI Will Replace home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${item.className} text-sm font-medium transition-colors ${
                item.match(pathname)
                  ? "text-brand-black nav-active"
                  : "text-brand-gray hover:text-brand-black"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/survey"
            className={`text-sm font-semibold transition-colors ${
              pathname === "/survey"
                ? "text-brand-black nav-active"
                : "text-brand-red hover:text-brand-black"
            }`}
          >
            <span className="sm:hidden">Check My Risk</span>
            <span className="hidden sm:inline">Take the Assessment</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
