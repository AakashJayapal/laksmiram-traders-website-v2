import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BatteryCharging, Building2, Check, ChevronDown, Factory, Home as HomeIcon, Layers3, MapPin, Menu, Phone, ShieldCheck, Sun, Zap, Cable, Settings2, ClipboardCheck, HardHat, Headset, Mail, MessageCircle, Sparkles } from "lucide-react";
import EnquiryForm from "@/components/enquiry-form";
import ThemeToggle from "@/components/theme-toggle";

const phone = "tel:+918122277007";
const phoneDisplay = "+91 81222 77007";
const whatsapp = "https://wa.me/918122277007?text=Hello%20Laksmiram%20Traders%2C%20I%20would%20like%20to%20discuss%20a%20solar%20or%20power%20backup%20requirement.";
const services = [
  { no:"01", image:"https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85", icon:Sun, title:"Solar power systems", desc:"Solar energy systems planned around your property, electricity usage and installation requirements.", tags:["Homes","Commercial","Industrial"] },
  { no:"02", image:"https://images.unsplash.com/photo-1620714223084-8fcace6b6b5a?auto=format&fit=crop&w=900&q=85", icon:BatteryCharging, title:"Solar UPS & battery backup", desc:"Backup configurations designed to support essential electrical loads when grid supply is interrupted.", tags:["Backup","Power continuity"] },
  { no:"03", image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", icon:Zap, title:"Industrial UPS", desc:"Power protection options for facilities where dependable electrical supply is important to operations.", tags:["Industrial","Critical loads"] },
  { no:"04", image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", icon:Settings2, title:"System integration", desc:"Guidance on system sizing, equipment compatibility, configuration and installation planning.", tags:["Planning","Integration"] },
];
const segments = [
  { image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85", icon:HomeIcon, title:"Residential", text:"Explore solar generation and backup options for independent homes and residential properties." },
  { image:"https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85", icon:Building2, title:"Commercial", text:"Consider energy solutions for offices, retail spaces, apartments, hotels and business premises." },
  { image:"https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85", icon:Factory, title:"Industrial", text:"Review solar and power protection requirements for factories and industrial operations." },
  { image:"https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=85", icon:ShieldCheck, title:"Institutions", text:"Plan backup power options for hospitals, educational facilities and essential services." },
];
const steps = [
  {icon:ClipboardCheck,no:"01",title:"Understand",text:"We learn about your location, usage pattern, site and power requirements."},
  {icon:Settings2,no:"02",title:"Evaluate",text:"We discuss suitable system types, capacity considerations and equipment compatibility."},
  {icon:HardHat,no:"03",title:"Plan & implement",text:"The agreed solution moves into proposal, equipment and installation planning."},
  {icon:Headset,no:"04",title:"Stay connected",text:"Our team remains a point of contact for solution-related questions and support."},
];
const faqs = [
  ["Do you serve customers outside Tiruvannamalai?","Laksmiram Traders is based in Tiruvannamalai and serves customers across Tamil Nadu. Share your project location with our team to discuss service availability."],
  ["Can you recommend the right solar capacity?","Yes. Share your recent electricity usage, site location, available roof area and the type of loads you want to support. The system requirement can then be discussed."],
  ["Do you provide UPS and battery backup solutions?","Yes. Our solution areas include solar UPS, battery backup and industrial UPS, depending on the application and requirement."],
  ["Can I enquire for a home, business or factory?","Yes. The enquiry form allows you to select residential, commercial, industrial or power backup requirements."],
  ["How do I get started?","Call our team, send a WhatsApp message or submit the enquiry form. Include your location and a brief description of your requirement."],
];
function Eyebrow({children,light=false}:{children:React.ReactNode;light?:boolean}){return <p className={light?"eyebrow eyebrow-light":"eyebrow"}>{children}</p>}
function SectionTitle({eyebrow,title,copy,light=false}:{eyebrow:string;title:string;copy:string;light?:boolean}){return <div className="section-intro"><Eyebrow light={light}>{eyebrow}</Eyebrow><h2 className={light?"section-title title-light":"section-title"}>{title}</h2><p className={light?"section-copy copy-light":"section-copy"}>{copy}</p></div>}
export default function Home(){
 return <main id="top">
  <div className="utility-bar"><div className="wrap utility-inner"><span><MapPin size={13}/> Tiruvannamalai, Tamil Nadu <i/> Serving across Tamil Nadu</span><a href={phone}><Phone size={13}/>{phoneDisplay}</a></div></div>
  <header className="header"><nav className="wrap nav" aria-label="Main navigation">
   <Link href="#" className="logo" aria-label="Laksmiram Traders home"><Image src="/laksmiram-logo.webp" alt="Laksmiram Traders" width={190} height={80} priority/></Link>
   <div className="nav-links"><a href="#solutions">Solutions</a><a href="#sectors">Who we serve</a><a href="#approach">Our process</a><a href="#about">About us</a><a href="#faq">FAQs</a></div>
   <div className="nav-tools"><ThemeToggle/><a href="#contact" className="nav-action">Talk to our team <ArrowUpRight size={16}/></a></div>
   <details className="mobile-nav"><summary aria-label="Open navigation"><Menu/></summary><div className="mobile-nav-panel"><a href="#solutions">Solutions</a><a href="#sectors">Who we serve</a><a href="#approach">Our process</a><a href="#about">About us</a><a href="#faq">FAQs</a><a href="#contact">Contact</a><a href={phone}>Call {phoneDisplay}</a></div></details>
  </nav></header>

  <section className="hero">
   <div className="hero-bg"/><div className="hero-wash"/>
   <div className="wrap hero-layout">
    <div className="hero-copy">
     <div className="eyebrow hero-eyebrow"><span className="live-dot"/> Complete solar & power solutions</div>
     <h1>Energy that works<br/><em>for your world.</em></h1>
     <p className="hero-lead">Solar power, UPS and battery backup solutions for homes, businesses and industries — thoughtfully planned around your requirements.</p>
     <div className="hero-ctas"><a className="btn-primary" href="#contact">Discuss your requirement <ArrowUpRight size={17}/></a><a className="btn-underline" href="#solutions">Explore solutions <ArrowDown size={15}/></a></div>
     <div className="hero-local"><MapPin size={15}/><span>Based in Tiruvannamalai. Serving customers across Tamil Nadu.</span></div>
    </div>
    <div className="hero-aside solar-cycle" aria-label="Solar energy day and night cycle"><div className="solar-cycle-head"><span>ENERGY, DAY & NIGHT</span><span className="cycle-live"><i/> LIVE CYCLE</span></div><div className="solar-scene"><div className="scene-sky-glow"/><div className="scene-sun"><i/></div><div className="scene-horizon"/><div className="scene-ground"/><div className="scene-3d-house"><div className="house-side"/><div className="house-front"><i className="window window-left"/><i className="window window-right"/><i className="house-door"/></div><div className="house-roof-3d"/><div className="house-roof-side"/></div><div className="scene-3d-panel"><div className="panel-frame"><i/><i/><i/><i/><i/><i/></div><span className="panel-leg"/><span className="panel-shadow"/></div><div className="scene-battery"><i/><b/><span/></div><span className="scene-star star-one">✦</span><span className="scene-star star-two">✦</span><span className="scene-light-beam"/></div><div className="cycle-status"><div className="cycle-day"><span className="cycle-indicator"/><b>Sunrise</b><small>Solar charging · Lights off</small></div><div className="cycle-night"><span className="cycle-indicator"/><b>Sunset</b><small>Battery backup · Lights on</small></div></div><div className="cycle-caption"><Sun size={14}/> Solar generation by day. Backup power after dark.</div></div>
   </div>
   <div className="hero-foot"><div className="wrap hero-foot-inner"><span>LAKSMIRAM TRADERS <b> / </b> SOLAR POWER SOLUTIONS</span><span>Explore what we do <ArrowDown size={14}/></span></div></div>
  </section>

  <section className="trust-strip"><div className="wrap trust-grid">
   <div><Sun/><span><b>Solar energy</b><small>Generation solutions</small></span></div>
   <div><BatteryCharging/><span><b>Power backup</b><small>UPS & battery systems</small></span></div>
   <div><Factory/><span><b>Multiple sectors</b><small>Homes to industries</small></span></div>
   <div><MapPin/><span><b>Tamil Nadu</b><small>Local base, state-wide reach</small></span></div>
  </div></section>

  <section id="solutions" className="section solutions-section"><div className="wrap">
   <div className="section-head-row"><SectionTitle eyebrow="Our solutions" title="One partner for your energy requirements." copy="Explore our core solution areas. Each recommendation starts with understanding your site, usage and the equipment you need to support."/><div className="head-note">01 <span>/</span> SOLUTIONS</div></div>
   <div className="service-grid">{services.map(s=><article className="service-card" key={s.no}><div className="service-image"><Image src={s.image} alt={s.title} fill sizes="(max-width: 760px) 90vw, 25vw"/></div><div className="service-meta"><span>{s.no}</span><s.icon size={26} strokeWidth={1.55}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="service-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a href="#contact" aria-label={"Enquire about "+s.title} className="service-link"><ArrowUpRight size={19}/></a></article>)}</div>
  </div></section>

  <section id="sectors" className="section sectors-section"><div className="wrap">
   <SectionTitle eyebrow="Solutions by application" title="Different spaces. Different power needs." copy="The right system depends on how a building or facility uses electricity. Start with the application that best describes your requirement."/>
   <div className="sector-grid">{segments.map((s,i)=><a className="sector-card" href="#contact" key={s.title}><div className="sector-image"><Image src={s.image} alt={s.title+" energy solutions"} fill sizes="(max-width: 760px) 90vw, 25vw"/></div><div className="sector-top"><span>0{i+1}</span><s.icon size={27}/></div><h3>{s.title}</h3><p>{s.text}</p><span className="sector-more">Discuss your needs <ArrowUpRight size={15}/></span></a>)}</div>
  </div></section>

  <section id="about" className="about-section"><div className="about-visual"><Image src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1500&q=88" alt="Rooftop solar panels in a commercial setting" fill sizes="(max-width: 800px) 100vw, 50vw" className="image-cover"/><div className="image-label"><span>LT</span><div><b>LAKSMIRAM TRADERS</b><small>Tiruvannamalai, Tamil Nadu</small></div></div></div><div className="about-content"><Eyebrow>About Laksmiram Traders</Eyebrow><h2 className="section-title">Practical energy solutions, built around your needs.</h2><p className="section-copy">Laksmiram Traders provides complete solar energy and power backup solutions for residential, commercial and industrial requirements.</p><p className="section-copy">Based in Tiruvannamalai, we work with customers across Tamil Nadu to understand their applications, discuss suitable systems and plan practical configurations.</p><div className="about-checks"><span><Check/> Requirement-led discussions</span><span><Check/> Solar and backup solutions</span><span><Check/> Residential to industrial applications</span></div><a className="inline-link" href="#contact">Speak with our team <ArrowUpRight size={16}/></a></div></section>

  <section className="feature-band"><div className="feature-image"/><div className="feature-overlay"/><div className="wrap feature-content"><Eyebrow light>Plan with clarity</Eyebrow><h2>Start with your requirement.<br/><em>Build the right solution.</em></h2><p>Tell us about your property, electricity usage and power needs. Our team can help you take the next step.</p><a href="#contact" className="btn-primary">Request a callback <ArrowUpRight size={17}/></a></div></section>

  <section id="approach" className="section process-section"><div className="wrap"><SectionTitle eyebrow="How we work" title="A straightforward path from enquiry to solution." copy="A clear conversation helps identify what your property or operation needs before system options are discussed."/><div className="process-grid">{steps.map(s=><article className="process-card" key={s.no}><div className="process-icon"><s.icon size={23}/><span>{s.no}</span></div><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></div></section>

  <section className="why-section"><div className="wrap why-layout"><div><Eyebrow light>Why work with us</Eyebrow><h2 className="section-title title-light">Clear information.<br/>Thoughtful planning.</h2><p className="section-copy copy-light">Choosing an energy system is an important decision. We focus on understanding the application and discussing options in terms you can evaluate.</p><a href="#contact" className="btn-light">Talk to our team <ArrowUpRight size={16}/></a></div><div className="why-list"><div><span><ClipboardCheck/></span><p><b>Understand the requirement</b><small>Start with site, usage and priorities.</small></p></div><div><span><Layers3/></span><p><b>Consider the complete system</b><small>Discuss capacity, compatibility and configuration.</small></p></div><div><span><Cable/></span><p><b>Solutions across applications</b><small>Residential, commercial and industrial needs.</small></p></div><div><span><MapPin/></span><p><b>Based in Tiruvannamalai</b><small>Serving customers across Tamil Nadu.</small></p></div></div></div></section>

  <section id="faq" className="section faq-section"><div className="wrap faq-layout"><div><SectionTitle eyebrow="FAQs" title="A few things you may want to know." copy="If you have a question that is not covered here, contact our team directly."/></div><div className="faq-items">{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div></div></section>

  <section id="contact" className="contact-section"><div className="wrap"><div className="contact-intro"><div><Eyebrow>Contact our team</Eyebrow><h2 className="section-title">Let's understand your<br/>power requirement.</h2><p className="section-copy">Share a few details. We’ll get in touch to discuss your requirement and the next step.</p></div><div className="contact-callout"><small>Prefer to speak directly?</small><a href={phone}><Phone size={19}/><strong>{phoneDisplay}</strong></a><a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Message us on WhatsApp <ArrowUpRight size={14}/></a></div></div>
   <div className="contact-grid"><div className="contact-info"><div className="contact-info-row"><span><MapPin/></span><div><small>Office address</small><b>21/1/6, 4th Street, Gandhi Nagar,<br/>Tiruvannamalai – 606601</b></div></div><div className="contact-info-row"><span><Phone/></span><div><small>Call us</small><a href={phone}>{phoneDisplay}</a></div></div><div className="contact-info-row"><span><Mail/></span><div><small>Email</small><a href="mailto:laksmiramtraders@gmail.com">laksmiramtraders@gmail.com</a></div></div><div className="contact-info-note"><Sparkles size={19}/><p>Not sure which solution you need? Tell us about your property or business and we can start there.</p></div></div><EnquiryForm/></div>
  </div></section>

  <footer className="footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Image src="/laksmiram-logo.webp" alt="Laksmiram Traders" width={190} height={80}/><p>Leaders in solar power solutions.</p><small>Complete solar energy and power backup solutions.</small></div><div className="footer-col"><b>Explore</b><a href="#solutions">Our solutions</a><a href="#sectors">Who we serve</a><a href="#approach">Our process</a><a href="#about">About us</a><a href="#faq">FAQs</a></div><div className="footer-col"><b>Our solutions</b><a href="#solutions">Solar power systems</a><a href="#solutions">Solar UPS & battery backup</a><a href="#solutions">Industrial UPS</a><a href="#solutions">System integration</a></div><div className="footer-col footer-contact"><b>Get in touch</b><a className="footer-phone" href={phone}>{phoneDisplay}</a><a href="mailto:laksmiramtraders@gmail.com">laksmiramtraders@gmail.com</a><span>21/1/6, 4th Street, Gandhi Nagar,<br/>Tiruvannamalai – 606601</span><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Laksmiram Traders. All rights reserved.</span><span>Based in Tiruvannamalai · Serving Tamil Nadu</span><a href="#top">Back to top ↑</a></div></div></footer>
  <div className="floating-contact" aria-label="Quick contact"><a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Laksmiram Traders on WhatsApp" title="WhatsApp us"><MessageCircle size={22}/><span>WhatsApp</span></a><a className="floating-call" href={phone} aria-label={"Call Laksmiram Traders at "+phoneDisplay} title={"Call "+phoneDisplay}><Phone size={21}/><span>Call us</span></a></div>
  <div className="mobile-contact-bar"><a href={phone}><Phone size={17}/> Call</a><a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a><a href="#contact"><ArrowUpRight size={17}/> Enquire</a></div>
 </main>
}