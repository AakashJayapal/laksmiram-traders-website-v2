import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sun, House, Factory, Building2, BatteryCharging, ShieldCheck, Zap, Wrench, MapPin, Phone, Mail, CheckCircle2, ChevronRight } from "lucide-react";
import EnquiryForm from "@/components/enquiry-form";

const services = [
  { icon: Sun, title: "Solar Power Systems", desc: "Thoughtfully planned solar solutions to help homes and organisations make better use of clean energy." },
  { icon: BatteryCharging, title: "Solar UPS & Backup", desc: "Power backup solutions designed to support continuity when the grid supply is interrupted." },
  { icon: Zap, title: "Industrial UPS", desc: "Scalable power protection solutions for demanding commercial and industrial environments." },
  { icon: Wrench, title: "System Integration", desc: "Guidance on system sizing, equipment compatibility, installation and ongoing support." },
];
const sectors = [
  { icon: House, name: "Homes", detail: "Residential energy solutions" },
  { icon: Factory, name: "Industries", detail: "Power for operations" },
  { icon: Building2, name: "Hospitals & offices", detail: "Reliable backup systems" },
  { icon: Building2, name: "Commercial spaces", detail: "Energy solutions for business" },
];

export default function Home() {
  return (
    <main>
      <div className="bg-[#091d36] text-white">
        <div className="container flex min-h-9 items-center justify-between gap-3 text-xs">
          <span className="text-white/75">Complete solar energy solutions across Tamil Nadu</span>
          <a href="tel:+918122277007" className="flex items-center gap-2 font-semibold"><Phone size={13}/> +91 81222 77007</a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="container flex h-[78px] items-center justify-between">
          <Link href="#" className="flex items-center gap-3">
            <Image src="/laksmiram-logo.webp" alt="Laksmiram Traders logo" width={190} height={150} className="h-[58px] w-auto object-contain"/>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#about" className="hover:text-[#b58a00]">About</a><a href="#solutions" className="hover:text-[#b58a00]">Solutions</a><a href="#sectors" className="hover:text-[#b58a00]">Applications</a><a href="#why-us" className="hover:text-[#b58a00]">Why us</a><a href="#contact" className="hover:text-[#b58a00]">Contact</a>
          </div>
          <a className="btn-primary hidden !px-5 !py-3 text-sm sm:inline-flex" href="tel:+918122277007">Get a consultation <ArrowRight size={16}/></a>
          <a className="rounded-full bg-[#f5c928] p-3 text-[#102b50] sm:hidden" href="tel:+918122277007" aria-label="Call Laksmiram Traders"><Phone size={19}/></a>
        </nav>
      </header>

      <section className="relative isolate overflow-hidden bg-[#102b50] text-white">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#091d36_0%,#102b50eF_43%,#102b5070_100%)]"/>
        <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{backgroundImage:"url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2200&q=85')"}}/>
        <div className="container grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-[#f5d95f]"><Sun size={15}/> Smarter energy. Brighter tomorrow.</div>
            <h1 className="text-5xl font-black leading-[1.03] tracking-[-.055em] sm:text-6xl lg:text-7xl">Power your future.<br/><span className="text-[#f5c928]">Harness the sun.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">Complete solar energy and power backup solutions for homes, businesses and industries — delivered across Tamil Nadu.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="tel:+918122277007" className="btn-primary">Get a free consultation <ArrowRight size={17}/></a><a href="#solutions" className="btn-outline">Explore solutions</a></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-blue-100"><span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#f5c928]"/> Residential & commercial</span><span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#f5c928]"/> Industrial solutions</span></div>
          </div>
          <div className="hidden lg:block">
            <div className="ml-auto max-w-[430px] rounded-[28px] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <div className="rounded-[20px] bg-[#f8fafc] p-7 text-[#102b50]">
                <div className="flex items-center justify-between"><span className="text-xs font-extrabold tracking-[.16em] text-slate-500">ENERGY SOLUTIONS</span><Sun className="text-[#d9a900]"/></div>
                <div className="mt-8 text-5xl font-black tracking-tight">1–300 <span className="text-xl">kVA</span></div>
                <p className="mt-2 text-sm text-slate-500">Capacity range featured in our product communication.</p>
                <div className="mt-8 space-y-3">{["Solar power systems","UPS & battery backup","Scalable power solutions"].map(x=><div key={x} className="flex items-center gap-3 rounded-xl bg-white p-3 text-sm font-bold shadow-sm"><span className="h-2 w-2 rounded-full bg-[#e6bd1c]"/>{x}</div>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container grid gap-12 py-24 lg:grid-cols-2 lg:items-center">
        <div className="relative min-h-[390px] overflow-hidden rounded-[28px] bg-slate-100">
          <Image src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=85" alt="Solar panels under a clear sky" fill className="object-cover"/>
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-5 shadow-xl"><div className="text-xs font-bold uppercase tracking-widest text-slate-500">Based in</div><div className="mt-1 text-xl font-black text-[#102b50]">Tiruvannamalai</div><div className="text-sm text-slate-500">Serving all of Tamil Nadu</div></div>
        </div>
        <div><div className="eyebrow">About Laksmiram Traders</div><h2 className="section-title mt-4">A practical approach to a brighter energy future.</h2><p className="mt-6 leading-8 text-slate-600">Laksmiram Traders provides complete solar energy and power backup solutions for residential, commercial and industrial requirements. Based in Tiruvannamalai, we serve customers across Tamil Nadu with a focus on suitable systems, dependable equipment and clear guidance.</p><p className="mt-4 leading-8 text-slate-600">From solar power systems to UPS and battery backup solutions, our aim is to help customers choose an energy setup that matches their needs.</p><a href="#contact" className="mt-8 inline-flex items-center gap-2 font-extrabold text-[#102b50]">Talk to our team <ArrowRight size={17}/></a></div>
      </section>

      <section id="solutions" className="bg-[#f5f8fc] py-24">
        <div className="container"><div className="max-w-2xl"><div className="eyebrow">What we do</div><h2 className="section-title mt-4">Complete solutions for your power needs.</h2><p className="mt-5 leading-7 text-slate-600">Explore energy and backup solutions for different applications. Our team can help you identify the right configuration for your requirement.</p></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map((s,i)=><article key={s.title} className="card group p-7 transition hover:-translate-y-1 hover:shadow-xl"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff6cc] text-[#102b50]"><s.icon size={27}/></div><div className="mt-7 text-xs font-black tracking-widest text-[#c39a00]">0{i+1}</div><h3 className="mt-2 text-xl font-extrabold text-[#102b50]">{s.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{s.desc}</p><a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#102b50]">Enquire <ChevronRight size={16}/></a></article>)}</div>
        </div>
      </section>

      <section id="sectors" className="container py-24"><div className="text-center"><div className="eyebrow">Who we serve</div><h2 className="section-title mt-4">Energy solutions for every setting.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">Different spaces have different energy needs. We support a broad range of residential, commercial and institutional applications.</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{sectors.map(s=><div key={s.name} className="rounded-2xl border border-slate-200 p-6"><s.icon className="text-[#b58a00]" size={30}/><h3 className="mt-5 font-extrabold text-[#102b50]">{s.name}</h3><p className="mt-2 text-sm text-slate-500">{s.detail}</p></div>)}</div></section>

      <section id="why-us" className="bg-[#102b50] py-24 text-white"><div className="container grid gap-12 lg:grid-cols-[.9fr_1.1fr]"><div><div className="eyebrow !text-[#f5c928]">Why Laksmiram Traders</div><h2 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Energy decisions deserve the right guidance.</h2><p className="mt-6 leading-8 text-blue-100">We work to understand your application and recommend a solution based on your power requirements, usage and site conditions.</p><a href="#contact" className="btn-primary mt-8">Discuss your requirement <ArrowRight size={17}/></a></div><div className="grid gap-4 sm:grid-cols-2">{[{i:ShieldCheck,t:"Requirement-led guidance",d:"Start with your actual energy and backup needs."},{i:Zap,t:"Solutions across applications",d:"Options for homes, businesses and industrial facilities."},{i:BatteryCharging,t:"Scalable configurations",d:"Explore system capacity and equipment compatibility."},{i:MapPin,t:"Tamil Nadu service reach",d:"Based in Tiruvannamalai and serving across the state."}].map(x=><div key={x.t} className="rounded-2xl border border-white/15 bg-white/5 p-6"><x.i className="text-[#f5c928]" size={27}/><h3 className="mt-5 font-bold">{x.t}</h3><p className="mt-2 text-sm leading-6 text-blue-100/75">{x.d}</p></div>)}</div></div></section>

      <section className="container py-24"><div className="rounded-[30px] bg-[#fff8dc] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between"><div><div className="eyebrow">Let's plan your energy needs</div><h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight text-[#102b50] sm:text-4xl">Have a project in mind? Let's talk.</h2><p className="mt-4 text-slate-600">Share your requirement and our team will get in touch.</p></div><a href="#contact" className="btn-primary mt-7 lg:mt-0">Start an enquiry <ArrowRight size={17}/></a></div></section>

      <section id="contact" className="bg-[#f5f8fc] py-24"><div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><div className="eyebrow">Contact us</div><h2 className="section-title mt-4">Let's find the right solution for you.</h2><p className="mt-5 leading-7 text-slate-600">Tell us what you need. Whether it is a home solar system, commercial installation or industrial power backup, we are ready to hear about your project.</p><div className="mt-9 space-y-5"><a href="tel:+918122277007" className="flex items-center gap-4"><span className="rounded-xl bg-white p-3 text-[#102b50] shadow-sm"><Phone/></span><span><span className="block text-xs text-slate-500">Call us</span><strong className="text-[#102b50]">+91 81222 77007</strong></span></a><a href="mailto:laksmiramtraders@gmail.com" className="flex items-center gap-4"><span className="rounded-xl bg-white p-3 text-[#102b50] shadow-sm"><Mail/></span><span><span className="block text-xs text-slate-500">Email</span><strong className="text-[#102b50]">laksmiramtraders@gmail.com</strong></span></a><div className="flex items-center gap-4"><span className="rounded-xl bg-white p-3 text-[#102b50] shadow-sm"><MapPin/></span><span><span className="block text-xs text-slate-500">Visit us</span><strong className="text-[#102b50]">21/1/6, 4th Street, Gandhi Nagar,<br/>Tiruvannamalai – 606601</strong></span></div></div></div><EnquiryForm/></div></section>

      <footer className="bg-[#091d36] py-12 text-white"><div className="container flex flex-col justify-between gap-8 md:flex-row"><div><Image src="/laksmiram-logo.webp" alt="Laksmiram Traders logo" width={190} height={150} className="h-[66px] w-auto rounded bg-white p-1 object-contain"/><p className="mt-3 text-sm text-blue-100/70">Leaders in solar power solutions</p><p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/60">Complete solar energy and power backup solutions. Based in Tiruvannamalai, serving Tamil Nadu.</p></div><div className="flex flex-col gap-3 text-sm text-blue-100/75"><a href="#about">About</a><a href="#solutions">Solutions</a><a href="#sectors">Applications</a><a href="#contact">Contact</a></div><div className="text-sm text-blue-100/70">© {new Date().getFullYear()} Laksmiram Traders.<br/>All rights reserved.</div></div></footer>
      <a href="https://wa.me/918122277007?text=Hello%20Laksmiram%20Traders%2C%20I%20would%20like%20to%20enquire%20about%20solar%20energy%20solutions." target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 rounded-full bg-[#20c66b] px-5 py-4 text-sm font-extrabold text-white shadow-xl transition hover:scale-105">WhatsApp us</a>
    </main>
  );
}