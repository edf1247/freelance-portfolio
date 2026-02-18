import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
};

export function Section({
  id,
  children,
  className,
  title,
  subtitle,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto", className)}
    >
      {(title || subtitle) && (
        <header className="text-center mb-10">
          {title && (
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-2 text-lg text-foreground/80 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
