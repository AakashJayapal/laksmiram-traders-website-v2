import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Laksmiram Traders",
  description: "Terms for using the Laksmiram Traders website and submitting an enquiry.",
};

export default function Terms() {
  return (
    <main className="legal-page">
      <div className="wrap legal-wrap">
        <Link href="/" className="legal-back">← Back to Laksmiram Traders</Link>
        <p className="eyebrow">WEBSITE INFORMATION</p>
        <h1>Terms &amp; Conditions</h1>
        <p className="legal-updated">Last updated: 2 January 2027</p>
        <p>By accessing this website, you agree to use it lawfully and in accordance with these terms.</p>
        <h2>Website information</h2>
        <p>The website provides general information about solar power systems, UPS, battery backup and related solutions offered by Laksmiram Traders. Website content is provided for general information and does not by itself constitute a technical proposal, quotation or confirmed offer.</p>
        <h2>Enquiries and quotations</h2>
        <p>Submitting an enquiry does not create a contract or guarantee product availability, pricing, installation dates or service acceptance. Any project scope, equipment specification, price, warranty and delivery or installation terms will be confirmed separately in writing.</p>
        <h2>Technical suitability</h2>
        <p>System sizing and suitability depend on factors such as site conditions, electrical loads, usage patterns and equipment requirements. Final recommendations should be based on a project-specific assessment.</p>
        <h2>Accuracy and availability</h2>
        <p>We aim to keep website information accurate and available, but content may change and uninterrupted access is not guaranteed. Please confirm important specifications and commercial details with our team before making a purchase decision.</p>
        <h2>Intellectual property</h2>
        <p>Website text, branding and original design materials belong to their respective owners. They may not be copied or reused for commercial purposes without permission.</p>
        <h2>External links</h2>
        <p>This website may link to third-party services. Laksmiram Traders does not control those websites and their own terms and privacy policies apply.</p>
        <h2>Contact</h2>
        <p>Laksmiram Traders<br/>21/1/6, 4th Street, Gandhi Nagar, Tiruvannamalai – 606601, Tamil Nadu<br/>Phone: +91 81222 77007<br/>Email: laksmiramtraders@gmail.com</p>
        <p className="legal-note">These general website terms should be reviewed by a qualified professional before being treated as final legal terms.</p>
      </div>
    </main>
  );
}
