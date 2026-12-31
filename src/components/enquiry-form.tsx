"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ArrowUpRight, Send } from "lucide-react";

export default function EnquiryForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      email: String(form.get("email") || "").trim() || null,
      requirement: String(form.get("requirement") || ""),
      message: String(form.get("message") || "").trim() || null,
    };
    if (!payload.name || !payload.phone || !payload.requirement) {
      setStatus("Please complete the required fields.");
      setBusy(false);
      return;
    }
    if (!supabase) {
      const msg = encodeURIComponent(`Hello Laksmiram Traders,\nName: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email || "Not provided"}\nRequirement: ${payload.requirement}\nMessage: ${payload.message || "None"}`);
      window.open(`https://wa.me/918122277007?text=${msg}`, "_blank", "noopener,noreferrer");
      setStatus("Your enquiry is ready to send on WhatsApp. Please complete the message there.");
      setBusy(false);
      return;
    }
    const { error } = await supabase.from("enquiries").insert(payload);
    setStatus(error ? "We couldn't submit your enquiry. Please contact us by phone or WhatsApp." : "Thank you. Your enquiry has been submitted.");
    if (!error) formElement.reset();
    setBusy(false);
  }

  return <form onSubmit={submit} className="card p-7 sm:p-9">
    <h3 className="text-2xl font-extrabold text-[#102b50]">Request a callback</h3>
    <p className="mt-2 text-sm text-slate-500">Fields marked * are required.</p>
    <div className="mt-7 grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-bold text-slate-700">Full name *<input name="name" required placeholder="Your name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#d3a900]"/></label>
      <label className="text-sm font-bold text-slate-700">Phone number *<input name="phone" required inputMode="tel" placeholder="+91" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#d3a900]"/></label>
      <label className="text-sm font-bold text-slate-700 sm:col-span-2">Email address<input name="email" type="email" placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#d3a900]"/></label>
      <label className="text-sm font-bold text-slate-700 sm:col-span-2">What do you need? *<select name="requirement" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#d3a900]"><option value="" disabled>Select a solution</option><option>Residential solar</option><option>Commercial solar</option><option>Industrial solar</option><option>Solar UPS / battery backup</option><option>Industrial UPS</option><option>Other / consultation</option></select></label>
      <label className="text-sm font-bold text-slate-700 sm:col-span-2">Project details<textarea name="message" rows={4} placeholder="Tell us about your location, power needs or project..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#d3a900]"/></label>
    </div>
    <button type="submit" disabled={busy} aria-busy={busy} className="submit-text mt-7" >{busy ? <><span className="submit-spinner" aria-hidden="true"/> Sending enquiry...</> : <> <Send size={16} strokeWidth={1.8} aria-hidden="true"/> <span>Submit enquiry</span> <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true"/></>}</button>
    {status && <p role="status" className="mt-4 text-sm font-semibold text-[#102b50]">{status}</p>}
    <p className="mt-4 text-xs leading-5 text-slate-400">Your details will be used only to respond to this enquiry.</p>
  </form>;
}