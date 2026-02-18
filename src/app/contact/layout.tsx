import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started | Ethan's Design",
  description: "Start your project or request a free mockup. Simple form or email.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
