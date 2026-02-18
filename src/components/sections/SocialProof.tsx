import { Section } from "@/components/ui/Section";

const industries = [
  "Roofing",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Landscaping",
  "General contracting",
];

export function SocialProof() {
  return (
    <Section
      id="about"
      title="Built for Providence-area contractors"
      subtitle="We focus on trades and local businesses that need a simple, professional web presence."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-primary/5 border border-primary/10 p-6">
          <h3 className="font-bold text-foreground">Where we serve</h3>
          <p className="mt-2 text-foreground/80">
            Providence and surrounding areas. Local expertise, local results.
          </p>
        </div>
        <div className="rounded-xl bg-primary/5 border border-primary/10 p-6">
          <h3 className="font-bold text-foreground">Industries we work with</h3>
          <ul className="mt-2 text-foreground/80 space-y-1">
            {industries.map((ind) => (
              <li key={ind}>{ind}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-primary/5 border border-primary/10 p-6">
          <h3 className="font-bold text-foreground">What you get</h3>
          <p className="mt-2 text-foreground/80">
            Clear turnaround times, mobile-first design, and straightforward
            pricing. No surprises.
          </p>
        </div>
      </div>
    </Section>
  );
}
