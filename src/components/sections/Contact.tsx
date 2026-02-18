import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

const email = "hello@example.com";
const phone = "(401) 555-0123";

export function Contact() {
  return (
    <Section
      id="contact"
      title="Get in touch"
      subtitle="Reply to our email, call, or use the short form. We’ll get back quickly."
    >
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={`mailto:${email}`} variant="primary" size="lg">
            Email us
          </Button>
          <Button href={`tel:${phone}`} variant="outline" size="lg">
            Call us
          </Button>
        </div>
        <p className="text-center text-foreground/80">
          Or{" "}
          <a href="/contact" className="font-semibold text-accent hover:underline">
            get started
          </a>{" "}
          with our short form—just a few fields, no hassle.
        </p>
      </div>
    </Section>
  );
}
