import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sun, House, Factory, Building2, BatteryCharging, ShieldCheck, Zap, Wrench, MapPin, Phone, Mail, CheckCircle2, Menu, ArrowRight, Settings2, ClipboardCheck, HardHat, Headset } from "lucide-react";
import EnquiryForm from "@/components/enquiry-form";

const phone = "tel:+918122277007";
const whatsapp = "https://wa.me/918122277007?text=Hello%20Laksmiram%20Traders%2C%20I%20would%20like%20to%20discuss%20a%20solar%20energy%20requirement.";

const solutions = [
  { icon: Sun, number: "01", title: "Solar power systems", text: "Solar energy solutions planned around your property, electricity usage and installation requirements.", tags: ["Residential", "Commercial"] },
  { icon: BatteryCharging, number: "02", title: "Solar UPS & backup", text: "Backup configurations designed to support essential loads when the grid supply is interrupted.", tags: ["Battery backup", "Power continuity"] },
  { icon: Zap, number: "03", title: "Industrial UPS", text: "Power protection options for facilities where dependable electrical supply is important to operations.", tags: ["Industrial", "Critical loads"] },
  { icon: Settings2, number: "04", title: "System integration", text: "Support with system sizing, equipment compatibility, configuration and installation planning.", tags: ["System planning", "Integration"] },
];

const applications = [
  { icon: House, title: "Homes", text: "Make informed decisions about household solar generation and backup power." },
  { icon: Building2, title: "Commercial spaces", text: "Explore energy solutions for shops, offices, apartments and business premises." },
  { icon: Factory, title: "Industries", text: "Review power and backup requirements for industrial facilities and operations." },
  { icon: ShieldCheck, title: "Hospitals & institutions", text: "Consider dependable backup options for essential equipment and facilities." },
];

const process = [
  { icon: ClipboardCheck, step: "01", title: "Understand", text: "We discuss your site, usage pattern and power requirements." },
  { icon: Settings2, step: "02", title: "Plan", text: "We identify suitable system options and configuration considerations." },
  { icon: HardHat, step: "03", title: "Implement", text: "The proposed solution moves into equipment, installation and commissioning planning." },
  { icon: Headset, step: "04", title: "Support", text: "We remain a point of contact for your solution-related queries." },
];

const faqs = [
  { q: "Do you provide solar solutions outside Tiruvannamalai?", a: "Laksmiram Traders is based in Tiruvannamalai and serves customers across Tamil Nadu. Contact our team with your project location to discuss availability." },
  { q: "Can you help me choose the right solar system capacity?", a: "Yes. Share your electricity usage, property details and intended loads. The team can discuss suitable system sizing and configuration." },
  { q: "Do you provide battery backup and UPS solutions?", a: "Yes. Our solutions include solar UPS, battery backup and industrial UPS options, depending on the application and requirement." },
  { q: "How do I request a consultation?", a: "Call +91 81222 77007, message us on WhatsApp or submit the enquiry form on this page." },
];

function SectionIntro({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className="max-w-[700px]"><p className={light ? "eyebrow eyebrow-light" : "eyebrow"}>{eyebrow}</p><h2 className={light ? "section-title section-title-light mt-4" : "section-title mt-4"}>{title}</h2>{text && <p className={light ? "section-copy section-copy-light mt-5" : "section-copy mt-5"}>{text}</p>}</div>;
}

export default function Home() {
  return (
    <main>
      <div className="topline"><div className="site-container topline-inner"><span>Solar energy & power solutions · Tiruvannamalai, Tamil Nadu</span><a href={phone}><Phone size={13}/> +91 81222 77007</a></div></div>
      <header className="site-header">
        <nav className="site-container nav-wrap" aria-label="Main navigation">
          <Link href="#" className="brand" aria-label="Laksmiram Traders home"><Image src="/laksmiram-logo.webp" alt="Laksmiram Traders" width={190} height={150} priority className="brand-logo"/></Link>
          <div className="desktop-nav"><a href="#about">About</a><a href="#solutions">Solutions</a><a href="#applications">Applications</a><a href="#approach">Our approach</a><a href="#contact">Contact</a></div>
          <a className="nav-cta" href={phone}>Talk to an expert <ArrowUpRight size={16}/></a>
          <details className="mobile-menu"><summary aria-label="Open navigation"><Menu size={23}/></summary><div className="mobile-menu-panel"><a href="#about">About</a><a href="#solutions">Solutions</a><a href="#applications">Applications</a><a href="#approach">Our approach</a><a href="#contact">Contact</a><a href={phone}>Call +91 81222 77007</a></div></details>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-image" aria-hidden="true"/>
        <div className="hero-shade" aria-hidden="true"/>
        <div className="site-container hero-inner">
          <div className="hero-content">
            <div className="hero-kicker"><span className="kicker-dot"/><span>Energy solutions, thoughtfully planned</span></div>
            <h1>Powering better<br/><em>energy decisions.</em></h1>
            <p className="hero-description">Complete solar energy and power backup solutions for homes, businesses and industries across Tamil Nadu.</p>
            <div className="hero-actions"><a href={phone} className="button-gold">Book a consultation <ArrowUpRight size={18}/></a><a href="#solutions" className="button-quiet">Explore our solutions <ArrowRight size={17}/></a></div>
            <div className="hero-location"><MapPin size={16}/><span>Based in Tiruvannamalai · Serving Tamil Nadu</span></div>
          </div>
          <div className="hero-side-note"><span className="side-line"/><span>Solar · Backup · Power protection</span></div>
        </div>
        <div className="hero-bottom"><div className="site-container hero-bottom-inner"><span>01 / COMPLETE ENERGY SOLUTIONS</span><span>Built around your requirements <ArrowDownIcon/></span></div></div>
      </section>

      <section id="about" className="section section-about">
        <div className="site-container about-grid">
          <div className="about-photo-wrap"><Image src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1400&q=85" alt="Solar panels installed across a rooftop" fill sizes="(max-width: 900px) 100vw, 50vw" className="cover-photo"/><div className="photo-caption"><span className="caption-mark">LT</span><span><strong>LAKSMIRAM TRADERS</strong><small>Tiruvannamalai, Tamil Nadu</small></span></div></div>
          <div className="about-copy"><p className="eyebrow">A considered approach to energy</p><h2 className="section-title mt-4">The right energy solution starts with understanding your needs.</h2><p className="section-copy mt-6">Laksmiram Traders provides complete solar energy and power backup solutions for residential, commercial and industrial requirements.</p><p className="section-copy mt-4">Based in Tiruvannamalai, we work with customers across Tamil Nadu to explore suitable systems, equipment compatibility and practical configurations for their properties and operations.</p><a href="#contact" className="text-link mt-8">Get in touch with our team <ArrowUpRight size={17}/></a></div>
        </div>
      </section>

      <section id="solutions" className="section section-solutions">
        <div className="site-container"><div className="section-heading-row"><SectionIntro eyebrow="What we do" title="Integrated solutions for your power needs." text="From solar generation to backup and power protection, explore solutions shaped around the way you use energy."/><span className="section-index">OUR<br/>CAPABILITIES / 04</span></div>
          <div className="solution-grid">{solutions.map((s)=><article className="solution-card" key={s.number}><div className="solution-top"><span className="solution-number">{s.number}</span><s.icon size={27} strokeWidth={1.5}/></div><h3>{s.title}</h3><p>{s.text}</p><div className="tag-row">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a href="#contact" aria-label={"Enquire about "+s.title} className="card-arrow"><ArrowUpRight size={19}/></a></article>)}</div>
        </div>
      </section>

      <section id="applications" className="section section-applications">
        <div className="site-container"><SectionIntro eyebrow="Where we work" title="Energy requirements differ. Your solution should too." text="We support conversations across a range of residential, commercial, institutional and industrial applications."/>
          <div className="application-grid">{applications.map((a,i)=><article className="application-item" key={a.title}><span className="application-number">0{i+1}</span><div className="application-icon"><a.icon size={26} strokeWidth={1.5}/></div><h3>{a.title}</h3><p>{a.text}</p></article>)}</div>
        </div>
      </section>

      <section className="image-break"><div className="image-break-photo"/><div className="image-break-overlay"/><div className="site-container image-break-content"><p className="eyebrow eyebrow-light">A more considered energy future</p><h2>Make your energy<br/>work smarter.</h2><p>Start with a conversation about your site, your usage and what matters most to your operation.</p><a href={phone} className="button-gold">Discuss your requirement <ArrowUpRight size={18}/></a></div></section>

      <section id="approach" className="section section-approach"><div className="site-container"><SectionIntro eyebrow="How we work" title="A clear process. From first conversation to solution." text="Every project begins with understanding the requirement. These are the key stages we work through with customers."/><div className="process-grid">{process.map(p=><article className="process-item" key={p.step}><div className="process-top"><span>{p.step}</span><p.icon size={25} strokeWidth={1.5}/></div><h3>{p.title}</h3><p>{p.text}</p></article>)}</div></div></section>

      <section id="why-us" className="section section-why"><div className="site-container why-grid"><div><SectionIntro eyebrow="Why Laksmiram Traders" title="Good decisions begin with the right guidance." text="We focus on understanding the application before discussing the system — helping you evaluate options with clarity." light/><a href="#contact" className="button-gold mt-8">Start a conversation <ArrowUpRight size={18}/></a></div><div className="why-points"><div><CheckCircle2/><span><strong>Requirement-led discussions</strong><small>Start with your actual usage and site needs.</small></span></div><div><CheckCircle2/><span><strong>Solutions across applications</strong><small>Residential, commercial and industrial requirements.</small></span></div><div><CheckCircle2/><span><strong>System and equipment guidance</strong><small>Consider capacity, compatibility and configuration.</small></span></div><div><CheckCircle2/><span><strong>Local base, state-wide reach</strong><small>Based in Tiruvannamalai, serving Tamil Nadu.</small></span></div></div></div></section>

      <section className="section section-faq"><div className="site-container faq-grid"><SectionIntro eyebrow="Helpful information" title="Questions before you get started?" text="A few common questions about our solutions and service coverage."/><div className="faq-list">{faqs.map((f)=><details key={f.q}><summary>{f.q}<span>+</span></summary><p>{f.a}</p></details>)}</div></div></section>

      <section id="contact" className="section section-contact"><div className="site-container"><div className="contact-heading"><SectionIntro eyebrow="Let's talk" title="Tell us what you need. We'll take it from there." text="Share a few details about your requirement and our team can get in touch to discuss the next step."/><div className="contact-direct"><span>Prefer to speak directly?</span><a href={phone}><Phone size={17}/> +91 81222 77007</a><a href={whatsapp} target="_blank" rel="noreferrer"><ArrowUpRight size={16}/> Message on WhatsApp</a></div></div><div className="contact-layout"><div className="contact-details"><div className="contact-detail"><span><MapPin size={19}/></span><div><small>Visit our office</small><strong>21/1/6, 4th Street, Gandhi Nagar,<br/>Tiruvannamalai – 606601</strong></div></div><div className="contact-detail"><span><Mail size={19}/></span><div><small>Email</small><a href="mailto:laksmiramtraders@gmail.com">laksmiramtraders@gmail.com</a></div></div><div className="contact-detail"><span><Phone size={19}/></span><div><small>Phone</small><a href={phone}>+91 81222 77007</a></div></div><div className="contact-note"><Sun size={21}/><p>Solar energy and power backup solutions for homes, businesses and industries across Tamil Nadu.</p></div></div><EnquiryForm/></div></div></section>

      <footer className="site-footer"><div className="site-container"><div className="footer-main"><div className="footer-brand"><Image src="/laksmiram-logo.webp" alt="Laksmiram Traders" width={190} height={150} className="footer-logo"/><p>Leaders in solar power solutions.</p><span>Based in Tiruvannamalai. Serving Tamil Nadu.</span></div><div className="footer-links"><strong>Explore</strong><a href="#about">About</a><a href="#solutions">Solutions</a><a href="#applications">Applications</a><a href="#approach">Our approach</a></div><div className="footer-links"><strong>Connect</strong><a href={phone}>+91 81222 77007</a><a href="mailto:laksmiramtraders@gmail.com">Email our team</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href="#contact">Request a consultation</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Laksmiram Traders. All rights reserved.</span><span>Solar energy · Power backup · System integration</span></div></div></footer>
      <a href={whatsapp} target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Chat with Laksmiram Traders on WhatsApp"><span className="whatsapp-dot"/> WhatsApp us</a>
    </main>
  );
}

function ArrowDownIcon() { return <span aria-hidden="true">↓</span>; }
