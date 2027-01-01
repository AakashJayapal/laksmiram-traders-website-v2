"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BatteryCharging, Settings2, Sun, Zap } from "lucide-react";

type Solution = {
  no: string;
  image: string;
  title: string;
  desc: string;
  tags: string[];
};

export default function SolutionCard({ solution, iconKey }: { solution: Solution; iconKey: string }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = iconKey === "01" ? Sun : iconKey === "02" ? BatteryCharging : iconKey === "03" ? Zap : Settings2;

  return (
    <article className={`service-card${flipped ? " is-flipped" : ""}`} onMouseEnter={() => setFlipped(true)} onMouseLeave={() => setFlipped(false)}>
      <div className="service-card-inner">
        <button
          type="button"
          className="service-card-face service-card-front"
          aria-pressed={flipped}
          aria-hidden={flipped}
          tabIndex={flipped ? -1 : 0}
          aria-label={`${flipped ? "Show front of" : "Explore"} ${solution.title} card`}
          onClick={() => setFlipped(value => !value)}
        >
          <span className="service-image">
            <Image src={solution.image} alt="" fill sizes="(max-width: 760px) 90vw, 25vw" />
          </span>
          <span className="service-meta"><span>{solution.no}</span><Icon size={26} strokeWidth={1.55}/></span>
          <span className="service-card-title">{solution.title}</span>
          <span className="service-card-description">{solution.desc}</span>
          <span className="service-tags">{solution.tags.map(tag => <span key={tag}>{tag}</span>)}</span>
          <span className="service-flip-hint">Tap or hover to explore <ArrowUpRight size={13}/></span>
        </button>
        <div className="service-card-face service-card-back" aria-hidden={!flipped} inert={!flipped}>
          <span className="service-back-no">{solution.no} / SOLUTION</span>
          <Icon size={34} strokeWidth={1.4}/>
          <h3>{solution.title}</h3>
          <p>{solution.desc}</p>
          <div className="service-back-tags">{solution.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a href="#contact" aria-label={`Enquire about ${solution.title}`} className="service-link" tabIndex={flipped ? 0 : -1}>Discuss your requirement <ArrowUpRight size={17}/></a>
          <button type="button" className="service-back-return" onClick={() => setFlipped(false)}>Back to overview</button>
        </div>
      </div>
    </article>
  );
}
