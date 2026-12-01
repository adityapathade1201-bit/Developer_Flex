"use client";

import { gsap } from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

const SPIRAL_RINGS = Array.from({ length: 10 }, (_, index) => index);

export function SpiralRoleCard() {
  const roles = portfolio.roleCard.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const pageRef = useRef<HTMLSpanElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const isFlippingRef = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const timerRef = useRef<number | null>(null);

  const nextIndex = (roleIndex + 1) % roles.length;
  const currentRole = roles[roleIndex];
  const nextRole = roles[nextIndex];

  const triggerFlip = useCallback(() => {
    if (isFlippingRef.current) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pageEl = pageRef.current;

    if (reducedMotion || !pageEl) {
      setRoleIndex((current) => (current + 1) % roles.length);
      return;
    }

    isFlippingRef.current = true;
    timelineRef.current?.kill();

    const sheenEl = sheenRef.current;
    const shadowEl = shadowRef.current;

    gsap.set(pageEl, {
      transformOrigin: "50% 6px",
      rotateX: 0,
      rotateZ: 0,
      y: 0,
      z: 0,
      scaleX: 1,
      scaleY: 1,
    });
    if (sheenEl) gsap.set(sheenEl, { opacity: 0, yPercent: 30 });
    if (shadowEl) gsap.set(shadowEl, { opacity: 0 });

    timelineRef.current = gsap
      .timeline({
        onComplete: () => {
          setRoleIndex((current) => (current + 1) % roles.length);
          gsap.set(pageEl, {
            rotateX: 0,
            rotateZ: 0,
            y: 0,
            z: 0,
            scaleX: 1,
            scaleY: 1,
          });
          if (sheenEl) gsap.set(sheenEl, { opacity: 0, yPercent: 30 });
          if (shadowEl) gsap.set(shadowEl, { opacity: 0 });
          isFlippingRef.current = false;
        },
      })
      // 1. Lift slightly from the lower edge like fingers catching the page
      .to(pageEl, {
        rotateX: -16,
        rotateZ: -0.6,
        y: -4,
        z: 10,
        scaleX: 1.01,
        scaleY: 0.99,
        duration: 0.2,
        ease: "power2.out",
      })
      .to(shadowEl, { opacity: 0.22, duration: 0.2, ease: "power2.out" }, "<")
      // 2. Natural hand-turn around the top spiral binding, showing the reverse side
      .to(pageEl, {
        rotateX: -166,
        rotateZ: 0.35,
        y: 0,
        z: 4,
        scaleX: 1,
        scaleY: 0.96,
        duration: 0.62,
        ease: "power2.inOut",
      })
      .to(
        sheenEl,
        { opacity: 0.38, yPercent: -40, duration: 0.3, ease: "power1.inOut" },
        "<",
      )
      .to(sheenEl, { opacity: 0, duration: 0.26, ease: "power1.out" }, "-=0.28")
      .to(shadowEl, { opacity: 0.32, duration: 0.22, ease: "power1.in" }, "<0.04")
      .to(shadowEl, { opacity: 0, duration: 0.38, ease: "power2.out" })
      // 3. Soft settle at the top binding before revealing the next page cleanly
      .to(
        pageEl,
        {
          rotateX: -178,
          rotateZ: 0,
          z: 0,
          scaleY: 1,
          duration: 0.16,
          ease: "power2.out",
        },
        "-=0.14",
      );
  }, [roles.length]);

  const scheduleNextFlip = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      triggerFlip();
    }, 5200);
  }, [triggerFlip]);

  useEffect(() => {
    scheduleNextFlip();
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timelineRef.current?.kill();
      isFlippingRef.current = false;
    };
  }, [scheduleNextFlip]);

  function handleManualFlip() {
    triggerFlip();
    scheduleNextFlip();
  }

  return (
    <button
      className="spiral-card"
      type="button"
      onClick={handleManualFlip}
      aria-label={`Current role: ${currentRole.title}. Click or press Enter to turn page to next role.`}
    >
      <span className="spiral-rings" aria-hidden="true">
        {SPIRAL_RINGS.map((ring) => (
          <span className="spiral-ring" key={ring} />
        ))}
      </span>
      <span className="spiral-stack-back spiral-stack-two" aria-hidden="true" />
      <span className="spiral-stack-back spiral-stack-one" aria-hidden="true" />

      <span className="spiral-sheet spiral-sheet-base" aria-hidden="true">
        <span className="spiral-sheet-meta">
          <span className="spiral-label">{portfolio.roleCard.label}</span>
          <span className="spiral-count">0{nextIndex + 1} / 0{roles.length}</span>
        </span>
        <strong className="spiral-role-title">{nextRole.title}</strong>
        <span className="spiral-rule" />
        <small className="spiral-role-detail">{nextRole.detail}</small>
        <span className="spiral-prompt">Click or press Enter to flip</span>
        <span ref={shadowRef} className="spiral-cast-shadow" />
      </span>

      <span ref={pageRef} className="spiral-turning-page">
        <span className="spiral-sheet spiral-page-front">
          <span className="spiral-sheet-meta">
            <span className="spiral-label">{portfolio.roleCard.label}</span>
            <span className="spiral-count">0{roleIndex + 1} / 0{roles.length}</span>
          </span>
          <strong className="spiral-role-title">{currentRole.title}</strong>
          <span className="spiral-rule" aria-hidden="true" />
          <small className="spiral-role-detail">{currentRole.detail}</small>
          <span className="spiral-prompt">Click or press Enter to flip</span>
          <span ref={sheenRef} className="spiral-page-sheen" aria-hidden="true" />
        </span>
        <span className="spiral-sheet spiral-page-back" aria-hidden="true">
          <span className="spiral-back-lines" />
          <span className="spiral-back-shadow" />
        </span>
      </span>
    </button>
  );
}
