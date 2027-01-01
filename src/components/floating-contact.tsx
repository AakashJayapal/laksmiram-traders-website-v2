"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

export default function FloatingContact({ whatsapp, phone }: { whatsapp: string; phone: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("sectors");
    if (!target || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      threshold: 0.12,
      rootMargin: "-8% 0px -8% 0px",
    });
    observer.observe(target);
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
