import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-8 bg-cream">
      <div className="max-w-4xl mx-auto w-full text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
          Professional websites for Providence contractors
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">
          Local expertise, fast turnaround, fair pricing. Get a site that brings
          in more jobs—without the hassle.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button href="#contact" variant="primary" size="lg">
            Get a free mockup of your business
          </Button>
        </div>
        <p className="mt-6 text-sm text-foreground/70">
          No commitment. See what your new site could look like—free.
        </p>
      </div>
    </section>
  );
}
