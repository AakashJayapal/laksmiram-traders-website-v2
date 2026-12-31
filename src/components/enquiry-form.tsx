"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";
import { ArrowUpRight, AtSign, CheckCircle2, MapPin, MessageSquareText, Phone, Send, UserRound } from "lucide-react";

export default function EnquiryForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("");
    setSuccess(false);
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      email: String(form.get("email") || "").trim() || null,
      requirement: String(form.get("requirement") || ""),
      message: String(form.get("message") || "").trim() || null,
    };
    const phoneDigits = payload.phone.replace(/\D/g, "");
    if (!payload.name || phoneDigits.length < 10 || !payload.requirement) {
      setStatus("Please enter your name, a valid phone number and select a requirement.");
      setBusy(false);
      return;
    }
    try {
      if (!supabase) {
        const msg = encodeURIComponent(`Hello Laksmiram Traders,\nName: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email || "Not provided"}\nRequirement: ${payload.requirement}\nMessage: ${payload.message || "None"}`);
        window.open(`https://wa.me/918122277007?text=${msg}`, "_blank", "noopener,noreferrer");
        setStatus("Your enquiry is ready in WhatsApp. Please send the message to complete your enquiry.");
        setSuccess(true);
        setBusy(false);
        return;
      }
      const { error } = await supabase.from("enquiries").insert(payload);
      if (error) throw error;
      setStatus("Thank you. Your enquiry has been received. Our team will contact you.");
      setSuccess(true);
      formElement.reset();
    } catch {
      setStatus("We couldn't submit your enquiry. Please call or WhatsApp us directly.");
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={submit} className="enquiry-card" aria-label="Request a callback">
    <div className="enquiry-heading">
      <span className="enquiry-kicker">GET STARTED</span>
      <h3>Request a callback</h3>
      <p>Tell us a little about your requirement. Our team will get in touch.</p>
    </div>
    <div className="enquiry-fields">
      <label className="field"><span>Full name <b>*</b></span><span className="field-control"><UserRound size={16}/><input name="name" autoComplete="name" required maxLength={100} placeholder="Enter your name"/></span></label>
      <label className="field"><span>Mobile number <b>*</b></span><span className="field-control"><Phone size={16}/><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required minLength={10} maxLength={18} placeholder="+91 98765 43210"/></span></label>
      <label className="field field-wide"><span>Email address <small>Optional</small></span><span className="field-control"><AtSign size={16}/><input name="email" type="email" autoComplete="email" maxLength={150} placeholder="you@example.com"/></span></label>
      <label className="field field-wide"><span>What do you need? <b>*</b></span><select name="requirement" required defaultValue=""><option value="" disabled>Select your requirement</option><option>Residential solar power</option><option>Commercial solar power</option><option>Industrial solar power</option><option>Solar UPS / battery backup</option><option>Industrial UPS</option><option>System integration</option><option>Not sure — need guidance</option></select></label>
      <label className="field field-wide"><span>Project location and details <small>Optional</small></span><span className="field-control field-textarea"><MapPin size={16}/><textarea name="message" rows={4} maxLength={1500} placeholder="Your city, property type and a short note about your power requirement..."/></span></label>
    </div>
    <button type="submit" disabled={busy} aria-busy={busy} className="submit-text">{busy ? <><span className="submit-spinner" aria-hidden="true"/> Sending enquiry...</> : <><Send size={16} aria-hidden="true"/><span>Submit enquiry</span><ArrowUpRight size={17} aria-hidden="true"/></>}</button>
    {status && <p role="status" aria-live="polite" className={success ? "form-status form-success" : "form-status"}>{success && <CheckCircle2 size={16}/>} {status}</p>}
    <p className="privacy-note"><MessageSquareText size={13}/> Your details will only be used to respond to this enquiry.</p>
  </form>;
}