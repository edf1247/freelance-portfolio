import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Contact() {
  return (
    <Section
      id="contact"
      title="Get in touch"
      subtitle="Ready to get started? Fill out our short form and we’ll get back quickly."
    >
      <div className="max-w-xl mx-auto flex justify-center">
        <Button href="/contact" variant="primary" size="lg">
          Get started
        </Button>
      </div>
    </Section>
  );
}
