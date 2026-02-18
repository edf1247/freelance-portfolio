import Link from "next/link";

export function StickyCTA() {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <Link
        href="/contact"
        className="inline-flex items-center justify-center font-semibold rounded-lg min-h-[48px] px-6 py-3 text-base bg-accent text-white hover:bg-accent/90 transition-colors touch-manipulation shadow-lg"
      >
        Get Started
      </Link>
    </div>
  );
}
