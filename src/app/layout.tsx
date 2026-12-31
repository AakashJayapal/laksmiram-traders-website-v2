import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://laksmiram-traders-website-v2-5vmy.vercel.app"),
  title: "Laksmiram Traders | Solar Energy & Power Solutions in Tamil Nadu",
  description: "Explore solar power systems, solar UPS, battery backup and industrial UPS solutions from Laksmiram Traders, based in Tiruvannamalai and serving across Tamil Nadu.",
  keywords: ["Laksmiram Traders", "solar panels Tiruvannamalai", "solar installation Tamil Nadu", "solar power systems", "solar UPS", "industrial UPS", "battery backup Tamil Nadu"],
  openGraph: {
    title: "Laksmiram Traders | Solar Energy & Power Solutions",
    description: "Complete solar energy and power backup solutions for homes, businesses and industries across Tamil Nadu.",
    url: "https://laksmiram-traders-website-v2-5vmy.vercel.app",
    siteName: "Laksmiram Traders",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
