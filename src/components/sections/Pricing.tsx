import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const packages = [
  {
    name: "Basic",
    price: "$500",
    description: "Good for very small operations that just need a web presence.",
    features: [
      "One-page site",
      "Mobile responsive",
      "Contact form",
      "Google Maps embed",
      "Basic SEO setup",
    ],
    featured: false,
  },
  {
    name: "Standard",
    price: "$1,200",
    description: "Our most popular tier—everything most contractors need.",
    features: [
      "3–5 pages (Home, Services, About, Contact)",
      "Mobile responsive",
      "SEO optimization",
      "Contact form",
      "Google Business Profile setup",
      "Basic analytics",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "$2,500",
    description: "For established businesses that want a more hands-off experience.",
    features: [
      "Everything in Standard",
      "Custom copywriting",
      "More pages",
      "Photo sourcing/editing",
      "Ongoing monthly maintenance",
      "Priority support",
    ],
    featured: false,
  },
];

export function Pricing() {
  return (
    <Section
      id="pricing"
      title="Simple, clear pricing"
      subtitle="Contractors are practical. Here’s a ballpark—we’ll confirm details when you reach out."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <Card
            key={pkg.name}
            className={`flex flex-col ${pkg.featured ? "ring-2 ring-accent shadow-md" : ""}`}
          >
            {pkg.featured && (
              <div className="bg-accent text-white text-center text-sm font-semibold py-1.5">
                Most popular
              </div>
            )}
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-foreground">{pkg.name}</h3>
              <p className="mt-1 text-2xl font-bold text-accent">{pkg.price}</p>
              <p className="mt-2 text-foreground/80 text-sm">{pkg.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/80 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-secondary shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                href="/contact"
                variant={pkg.featured ? "primary" : "outline"}
                className="mt-6 w-full"
              >
                Get started
              </Button>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-10 rounded-xl bg-secondary/10 border border-secondary/20 p-6 sm:p-8 max-w-2xl mx-auto">
        <h3 className="font-bold text-foreground">Monthly maintenance add-on — $50/mo</h3>
        <p className="mt-2 text-foreground/80 text-sm">
          Available with any tier. Covers hosting, updates, minor edits, and keeping
          things running so you can focus on your trade.
        </p>
        <Button href="/contact" variant="outline" className="mt-4">
          Add maintenance to your package
        </Button>
      </div>
    </Section>
  );
}
