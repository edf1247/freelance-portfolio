"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#portfolio", label: "Work" },
  { href: "/#offer", label: "Free mockup" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
  { href: "/contact", label: "Get Started" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between min-h-[56px]">
        <Link
          href="/"
          className="font-bold text-foreground text-lg min-h-[44px] min-w-[44px] flex items-center touch-manipulation"
        >
          Ethan&apos;s Design
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex flex-col items-center justify-center gap-1.5 w-11 h-11 rounded-lg border border-primary/20 touch-manipulation md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span
            className={cn(
              "h-0.5 w-5 bg-foreground transition-transform origin-center",
              open && "rotate-45 translate-y-2"
            )}
          />
          <span
            className={cn(
              "h-0.5 w-5 bg-foreground transition-opacity",
              open && "opacity-0"
            )}
          />
          <span
            className={cn(
              "h-0.5 w-5 bg-foreground transition-transform origin-center",
              open && "-rotate-45 -translate-y-2"
            )}
          />
        </button>
        <nav
          className={cn(
            "absolute top-full left-0 right-0 bg-cream border-b border-primary/10 py-4 px-4 md:static md:border-0 md:py-0 md:flex md:gap-6",
            !open && "hidden md:flex"
          )}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 px-2 font-medium text-foreground/80 hover:text-accent min-h-[44px] flex items-center touch-manipulation md:py-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
