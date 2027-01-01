"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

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
    <div className={`floating-contact floating-contact-icons${hidden ? " floating-contact-hidden" : ""}`} aria-label="Quick contact" aria-hidden={hidden}>
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Laksmiram Traders on WhatsApp" title="WhatsApp" tabIndex={hidden ? -1 : 0}>
        <svg viewBox="0 0 32 32" role="img" aria-hidden="true"><path fill="currentColor" d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.38L3.3 28.8l6.58-1.73A12.7 12.7 0 1 0 16.02 3.2Zm0 23.1c-2 0-3.95-.54-5.65-1.57l-.4-.24-3.9 1.02 1.04-3.8-.26-.4a10.56 10.56 0 1 1 9.17 4.99Zm5.8-7.92c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.22.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.63-1.63-.97-.86-1.63-1.92-1.82-2.25-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.22.06-.4-.02-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.72s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.87.69.79.25 1.5.21 2.06.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.63-.38Z"/></svg>
      </a>
      <a className="floating-call" href={phone} aria-label="Call Laksmiram Traders" title="Call" tabIndex={hidden ? -1 : 0}>
        <Phone size={23} strokeWidth={2.2}/>
      </a>
    </div>
  );
}
