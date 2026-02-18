import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  size?: "default" | "lg";
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  size = "default",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-colors min-h-[44px] min-w-[44px] touch-manipulation";
  const variants = {
    primary: "bg-accent text-white hover:bg-accent/90",
    secondary: "bg-primary text-white hover:bg-primary/90",
    outline: "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white",
  };
  const sizes = {
    default: "px-5 py-2.5 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button type="button" className={classes}>{children}</button>;
}
