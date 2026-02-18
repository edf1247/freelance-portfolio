import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MobileNav } from "@/components/navigation/MobileNav";
import { StickyCTA } from "@/components/StickyCTA";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ethan's Design | Professional Websites for Providence Contractors",
  description:
    "Local web design for Providence-area contractors. Get a free mockup of your business site. Roofing, HVAC, plumbing, electrical, and more. Fast turnaround, fair pricing.",
  openGraph: {
    title: "Ethan's Design — Professional Websites for Providence Contractors",
    description:
      "Local web design for contractors. Free mockup offer. Fast turnaround, fair pricing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MobileNav />
        {children}
        <StickyCTA />
      </body>
    </html>
  );
}
