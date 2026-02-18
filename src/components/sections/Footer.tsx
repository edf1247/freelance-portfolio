import Link from "next/link";

const email = "edf1247@gmail.com";
const phone = "(203) 962-3409";

const navLinks = [
  { href: "/#portfolio", label: "Work" },
  { href: "/#offer", label: "Free mockup" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#contact", label: "Contact" },
  { href: "/contact", label: "Get Started" },
];

export function Footer() {
  return (
    <footer className="bg-primary/10 border-t border-primary/20 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-foreground/80 text-sm">
            Ethan&apos;s Design — Providence-area web design for contractors.
          </p>
          <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-accent min-h-[44px] min-w-[44px] inline-flex items-center justify-center touch-manipulation"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-foreground/80">
          <a href={`mailto:${email}`} className="hover:text-accent">
            {email}
          </a>
          <a href={`tel:${phone}`} className="hover:text-accent">
            {phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
