import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Laksmiram Traders",
  description: "How Laksmiram Traders collects and uses information submitted through its website enquiry form.",
};

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <div className="wrap legal-wrap">
        <Link href="/" className="legal-back">← Back to Laksmiram Traders</Link>
        <p className="eyebrow">WEBSITE INFORMATION</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: 2 January 2027</p>
        <p>This policy explains how Laksmiram Traders handles information you choose to submit through this website.</p>
        <h2>Information you provide</h2>
        <p>When you submit an enquiry, we may collect your name, mobile number, email address (if provided), selected requirement, project location and the message you submit.</p>
        <h2>How we use your information</h2>
        <p>We use enquiry details to understand your request, contact you about the products or services you asked about, and respond to follow-up questions.</p>
        <h2>Storage and service providers</h2>
        <p>Website enquiries are processed using our website infrastructure and database service providers. Information may be handled by those providers to operate the enquiry service. We do not publish enquiry details on this website.</p>
        <h2>Sharing</h2>
        <p>We do not offer enquiry details for sale. We may use service providers to operate the website and handle enquiries, or disclose information where required by applicable law.</p>
        <h2>Your choices</h2>
        <p>You can choose not to submit the online form and contact us directly by phone or email. If you want to ask about information you have submitted, contact us using the details below.</p>
        <h2>Contact</h2>
        <p>Laksmiram Traders<br/>21/1/6, 4th Street, Gandhi Nagar, Tiruvannamalai – 606601, Tamil Nadu<br/>Phone: +91 81222 77007<br/>Email: laksmiramtraders@gmail.com</p>
        <p className="legal-note">This is a general website privacy notice and should be reviewed against the company’s actual data practices and applicable legal requirements.</p>
      </div>
    </main>
  );
}
