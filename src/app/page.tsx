import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Offer } from "@/components/sections/Offer";
import { SocialProof } from "@/components/sections/SocialProof";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
        <Hero />
        <Portfolio />
        <Offer />
        <Pricing />
        <Contact />
        <Footer />
      </main>
  );
}
