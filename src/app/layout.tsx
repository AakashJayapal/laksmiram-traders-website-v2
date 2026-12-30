import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laksmiram Traders | Complete Solar Energy Solutions in Tamil Nadu",
  description: "Solar power and UPS solutions for homes, businesses and industries. Based in Tiruvannamalai, serving customers across Tamil Nadu.",
  keywords: ["solar panels Tiruvannamalai", "solar installation Tamil Nadu", "solar UPS", "industrial UPS", "Laksmiram Traders"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}