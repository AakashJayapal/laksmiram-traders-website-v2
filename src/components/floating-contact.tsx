"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

export default function FloatingContact({ whatsapp, phone }: { whatsapp: string; phone: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = ["sectors", "footer"].map(id => document.getElementById(id)).filter(Boolean) as Element[];
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setHidden(visible.size > 0);
    }, { threshold: 0.08, rootMargin: "-6% 0px -6% 0px" });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`floating-contact${hidden ? " floating-contact-hidden" : ""}`} aria-label="Quick contact" aria-hidden={hidden}>
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Laksmiram Traders on WhatsApp" title="WhatsApp us" tabIndex={hidden ? -1 : 0}>
        <MessageCircle size={22}/><span>WhatsApp</span>
      </a>
      <a className="floating-call" href={phone} aria-label="Call Laksmiram Traders" title="Call Laksmiram Traders" tabIndex={hidden ? -1 : 0}>
        <Phone size={21}/><span>Call us</span>
      </a>
    </div>
  );
}
