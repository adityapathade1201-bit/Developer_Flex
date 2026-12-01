"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DoorSection } from "./components/door-section";
import { PortraitPlaceholder } from "./components/portrait-placeholder";
import { PullCordSwitch } from "./components/pull-cord";
import { SpiralRoleCard } from "./components/spiral-role-card";
import { ThemeToggle } from "./components/theme-provider";
import { TimelineSection } from "./components/timeline-section";
import { portfolio } from "./data/portfolio";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [localClock, setLocalClock] = useState("");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(now);
      setLocalClock(formatted);
    }

    updateClock();
    const clockTimer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(clockTimer);
  }, []);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      ".hero-entrance",
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      },
    );
  }, { scope: heroRef });

  return (
    <main className="site-shell">
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Aditya Pathade — Return to the top of the page">
          <span className="brand-mark">{portfolio.monogram}</span>
          <span>{portfolio.name}</span>
        </a>

        <div className="nav-actions">
          <div className="nav-links">
            {portfolio.navigation.map((item) =>
              item.href.startsWith("#") ? (
                <a key={item.label} href={item.href}>{item.label}</a>
              ) : (
                <Link key={item.label} href={item.href}>{item.label}</Link>
              ),
            )}
          </div>
          {localClock && (
            <span className="nav-clock" aria-label="Local date and time">
              {localClock}
            </span>
          )}
          <ThemeToggle />
        </div>
      </nav>

      <PullCordSwitch />

      <section className="hero" id="top" ref={heroRef} aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow hero-entrance"><span /> {portfolio.availability}</p>
          <h1 id="hero-heading" className="hero-entrance">
            Hi, I&apos;m <em>Aditya.</em>
            <span className="hero-lead-in">I am a</span>
          </h1>

          <div className="spiral-card-wrap hero-entrance">
            <SpiralRoleCard />
          </div>

          <p className="intro hero-entrance">{portfolio.introduction}</p>

          <div className="hero-actions hero-entrance">
            <a className="button button-primary" href="#work">
              Explore My Work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link className="button button-quiet" href="/contact">Let&apos;s Talk</Link>
          </div>
        </div>

        <div className="hero-visual hero-entrance">
          <PortraitPlaceholder />
        </div>

        <a className="scroll-cue" href="#work">
          <span>Scroll to explore</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </section>

      <DoorSection />
      <TimelineSection />
    </main>
  );
}
