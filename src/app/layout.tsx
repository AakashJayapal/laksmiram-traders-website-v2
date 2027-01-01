import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://laksmiram-traders-website-v2-5vmy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Laksmiram Traders | Solar & Power Backup Solutions in Tamil Nadu",
    template: "%s | Laksmiram Traders",
  },
  description: "Laksmiram Traders provides solar power systems, solar UPS, battery backup, industrial UPS and system integration for homes, businesses and industries. Based in Tiruvannamalai, serving Tamil Nadu.",
  applicationName: "Laksmiram Traders",
  keywords: [
    "Laksmiram Traders",
    "solar company Tiruvannamalai",
    "solar power solutions Tamil Nadu",
    "solar panels Tiruvannamalai",
    "commercial solar Tamil Nadu",
    "industrial solar solutions",
    "solar UPS",
    "battery backup",
    "industrial UPS Tamil Nadu",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Laksmiram Traders | Solar & Power Backup Solutions",
    description: "Solar power, UPS and battery backup solutions for homes, businesses and industries across Tamil Nadu.",
    url: siteUrl,
    siteName: "Laksmiram Traders",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&h=630&q=85", width: 1200, height: 630, alt: "Solar panels for Laksmiram Traders" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Laksmiram Traders | Solar & Power Backup Solutions",
    description: "Solar power, UPS and battery backup solutions across Tamil Nadu.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" data-theme="light"><body>{children}</body></html>;
}