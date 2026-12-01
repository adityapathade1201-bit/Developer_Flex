"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const workLinks = [
  { label: "Selected Work", href: "/work" },
  { label: "AI & Machine Learning", href: "/work/ai-machine-learning" },
  { label: "Data Analytics", href: "/work/data-analytics" },
  { label: "Web Development", href: "/work/web-development" },
  { label: "Research & Innovation", href: "/work/research-innovation" },
  { label: "Certificates & Learning", href: "/certificates" },
] as const;

const navigateLinks = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/beyond-code" },
  { label: "Beyond the Code", href: "/beyond-code" },
  { label: "Contact", href: "/contact" },
] as const;

const connectLinks = [
  { label: "GitHub", detail: "@adityapathade1201-bit", href: "https://github.com/adityapathade1201-bit", external: true },
  { label: "LinkedIn", detail: "in/aditya-pathade", href: "https://www.linkedin.com/in/aditya-pathade/", external: true },
  { label: "Instagram", detail: "@aditya_1201_p", href: "https://www.instagram.com/aditya_1201_p/", external: true },
  { label: "Email", detail: "adityapathade1201@gmail.com", href: "mailto:adityapathade1201@gmail.com", external: false },
  { label: "Phone", detail: "+91 80805 95880", href: "tel:+918080595880", external: false },
] as const;

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [kolkataTime, setKolkataTime] = useState("");
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    function syncClock() {
      const now = new Date();
      setCurrentYear(now.getFullYear());
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setKolkataTime(`${formatted} IST`);
    }

    syncClock();
    const interval = window.setInterval(syncClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      ".footer-cta-reveal",
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".footer-cta", start: "top 86%", once: true },
      },
    );

    gsap.fromTo(
      ".footer-col",
      { autoAlpha: 0, y: 26 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".footer-columns", start: "top 86%", once: true },
      },
    );

    gsap.fromTo(
      ".footer-nav-link",
      { autoAlpha: 0, y: 12 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.03,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".footer-columns", start: "top 84%", once: true },
      },
    );
  }, { scope: footerRef });

  function scrollToTop() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="footer-inner">
        <div className="footer-cta">
          <p className="footer-availability footer-cta-reveal">
            <span className="footer-dot" aria-hidden="true" /> Open to meaningful collaborations
          </p>
          <h2 className="footer-heading footer-cta-reveal">
            Have something in mind?
            <br />
            <em>Let&apos;s build something meaningful.</em>
          </h2>
          <p className="footer-subcopy footer-cta-reveal">
            I&apos;m an Information Technology engineering student exploring Data Science, AI/ML and software
            development. Have an interesting idea or want to collaborate? Let&apos;s connect.
          </p>
          <div className="footer-actions footer-cta-reveal">
            <Link className="footer-btn footer-btn-primary" href="/work">
              Explore My Work <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="footer-btn footer-btn-outline" href="/contact">
              Let&apos;s Connect <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <h3>WORK</h3>
            <ul className="footer-link-list">
              {workLinks.map((item) => (
                <li key={item.href}>
                  <Link className="footer-nav-link" href={item.href}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>NAVIGATE</h3>
            <ul className="footer-link-list">
              {navigateLinks.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <Link className="footer-nav-link" href={item.href}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>CONNECT</h3>
            <ul className="footer-connect-list">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  <a
                    className="footer-nav-link footer-connect-link"
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                  >
                    <span>{item.label}</span>
                    <small>{item.detail}</small>
                  </a>
                </li>
              ))}
            </ul>

            <div className="footer-status">
              <p>Second-Year Information Technology Student</p>
              <p>Exploring Data Science &amp; AI/ML</p>
              <p>Based in Pune, Maharashtra, India</p>
              {kolkataTime && (
                <p className="footer-clock" aria-label="Local time in Pune, India (Asia/Kolkata)">
                  <Clock size={13} aria-hidden="true" /> <span>{kolkataTime}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Aditya Pathade. Designed and built by Aditya.
          </p>
          <span className="footer-credits">Privacy &amp; Credits</span>
          <button className="footer-back-top" type="button" onClick={scrollToTop}>
            Back to Top <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
