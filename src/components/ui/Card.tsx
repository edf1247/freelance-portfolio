import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-primary/20 bg-white shadow-sm overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}
