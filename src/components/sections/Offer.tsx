import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Offer() {
  return (
    <Section
      id="offer"
      title="Get a free mockup of your business"
      subtitle="No commitment. We design a one-page mockup so you can see exactly what your new site would look like—with your name and trade."
    >
      <div className="max-w-2xl mx-auto space-y-6 text-foreground/90 text-lg">
        <p>
          When you reach out, we’ll create a <strong>free mockup</strong> of
          your contractor site: a single homepage tailored to your trade and
          business name.
        </p>
        <ul className="list-disc list-inside space-y-2 pl-2">
          <li>One-page mockup (homepage)</li>
          <li>Mobile-responsive so it looks great on any device</li>
          <li>Fast turnaround—usually within a few days</li>
          <li>No obligation to buy; you decide after you see it</li>
        </ul>
        <p>
          It’s the same offer we use in our outreach. Land here from an email?
          This is what we meant—and you can claim it below.
        </p>
      </div>
      <div className="mt-10 flex justify-center">
        <Button href="/contact" variant="primary" size="lg">
          Request your free mockup
        </Button>
      </div>
    </Section>
  );
}
