"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { timeline } from "../data/timeline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function TimelineSection() {
  const section = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = gsap.utils.toArray<HTMLElement>(".timeline-card", section.current);
    const progress = section.current?.querySelector<HTMLElement>(".timeline-progress");
    const travelDot = section.current?.querySelector<HTMLElement>(".timeline-travel-dot");

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        },
      );

      ScrollTrigger.create({
        trigger: card,
        start: "top 56%",
        end: "bottom 44%",
        onEnter: () => setActiveIndex(index),
        onEnterBack: () => setActiveIndex(index),
        onToggle: (self) => {
          if (self.isActive) setActiveIndex(index);
        },
      });
    });

    if (progress) {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-entries",
            start: "top 58%",
            end: "bottom 58%",
            scrub: 0.35,
          },
        },
      );
    }

    if (travelDot) {
      gsap.fromTo(
        travelDot,
        { top: "0%" },
        {
          top: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-entries",
            start: "top 58%",
            end: "bottom 58%",
            scrub: 0.35,
          },
        },
      );
    }

    ScrollTrigger.refresh();
  }, { scope: section });

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      ".timeline-year-value",
      { autoAlpha: 0, y: 16 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.38,
        ease: "power3.out",
      },
    );
  }, { scope: section, dependencies: [activeIndex], revertOnUpdate: true });

  const currentItem = timeline[activeIndex] ?? timeline[0];

  return (
    <section className="timeline-section" id="journey" ref={section} aria-labelledby="timeline-title">
      <div className="timeline-intro">
        <p className="eyebrow"><span /> The journey so far</p>
        <h2 id="timeline-title">Let&apos;s go back<br />in <em>time.</em></h2>
      </div>

      <div className="timeline-layout">
        <aside className="timeline-year" aria-live="polite">
          <span className="timeline-year-label">Selected moment</span>
          <strong className="timeline-year-value" key={activeIndex}>{currentItem.year}</strong>
          <span className="timeline-year-caption">{currentItem.title}</span>
        </aside>

        <div className="timeline-entries">
          <span className="timeline-track" aria-hidden="true">
            <span className="timeline-progress" />
            <span className="timeline-travel-dot" />
          </span>
          {timeline.map((item, index) => (
            <article className={`timeline-card ${activeIndex === index ? "is-active" : ""}`} key={`${item.year}-${item.title}`}>
              <span className="timeline-dot" aria-hidden="true" />
              <p className="timeline-card-year">{item.year}</p>
              <p className="timeline-card-type">{item.type}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="timeline-card-detail">{item.detail}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
