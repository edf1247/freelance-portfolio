import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const demos = [
  {
    id: "roofing",
    industry: "Roofing",
    title: "Roofing Experts",
    description: "Full roofing company site with services, gallery, testimonials, and financing info.",
    liveUrl: "https://roofing-demo-site.vercel.app/",
    displayUrl: "yourbusiness.com",
    previewLabel: "Roofing",
  },
  {
    id: "hvac",
    industry: "HVAC",
    title: "Providence Elite Heating & Cooling",
    description: "HVAC service site with emergency CTAs, service areas, and customer reviews.",
    liveUrl: "https://hvac-demo-site-rho.vercel.app/",
    displayUrl: "yourbusiness.com",
    previewLabel: "HVAC",
  },
  {
    id: "plumbing",
    industry: "Plumbing",
    title: "Providence PlumbPro",
    description: "Licensed plumbing contractor site with services, project gallery, and testimonials.",
    liveUrl: "https://plumbing-gamma-five.vercel.app/",
    displayUrl: "yourbusiness.com",
    previewLabel: "Plumbing",
  },
];

function SiteEmbed({ url, displayUrl, label }: { url: string; displayUrl: string; label: string }) {
  return (
    <div className="relative w-full aspect-[16/10] bg-gray-100 rounded-t-lg overflow-hidden border-b border-gray-200 group">
      {/* Browser chrome */}
      <div className="bg-gray-200 px-3 py-2 flex items-center gap-1.5">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-2">
          <div className="bg-white rounded-md px-2 py-1 text-[10px] text-gray-500 truncate">
            {displayUrl}
          </div>
        </div>
      </div>
      {/* Embedded site */}
      <div className="relative w-full h-[calc(100%-36px)] overflow-hidden">
        <iframe
          src={url}
          title={`${label} demo site preview`}
          className="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none"
          sandbox="allow-same-origin allow-scripts"
          loading="lazy"
        />
        {/* Click overlay to prevent interaction */}
        <div className="absolute inset-0 cursor-pointer" aria-hidden="true" />
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <Section
      id="portfolio"
      title="Here are demo sites we've built to showcase our work."
      subtitle="Click through to see live examples."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((demo) => (
          <Card key={demo.id} className="flex flex-col overflow-hidden">
            <SiteEmbed url={demo.liveUrl} displayUrl={demo.displayUrl} label={demo.previewLabel} />
            <div className="p-5 flex flex-col flex-1">
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {demo.industry}
              </span>
              <h3 className="mt-1 text-lg font-bold text-foreground">
                {demo.title}
              </h3>
              <p className="mt-2 text-foreground/80 text-sm flex-1">
                {demo.description}
              </p>
              <Link
                href={demo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center font-semibold text-accent hover:underline min-h-[44px] min-w-[44px] touch-manipulation"
              >
                View live site →
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
