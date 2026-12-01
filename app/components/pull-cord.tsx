"use client";

import { gsap } from "gsap";
import { useCallback, useEffect, useRef } from "react";
import { useTheme } from "./theme-provider";

const ANCHOR_X = 90;
const REST_LENGTH = 176;
const MAX_X = 78;
const MAX_Y = 88;
const MAX_SCROLL_SHIFT = 24;
const DELIBERATE_PULL = 26;

export function PullCordSwitch() {
  const { theme, toggleTheme } = useTheme();
  const basePathRef = useRef<SVGPathElement>(null);
  const braidPathRef = useRef<SVGPathElement>(null);
  const knobRef = useRef<SVGGElement>(null);

  const physics = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    scrollTargetY: 0,
    lastScrollY: 0,
    time: 0,
  });
  const isDraggingRef = useRef(false);

  const dragMeta = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    lastClientX: number;
    lastClientY: number;
    lastTimestamp: number;
    moved: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastClientX: 0,
    lastClientY: 0,
    lastTimestamp: 0,
    moved: false,
  });

  const renderCord = useCallback(() => {
    const { x, y, vx } = physics.current;
    const endX = ANCHOR_X + x;
    const endY = REST_LENGTH + y;
    const ctrlX = ANCHOR_X + x * 0.34 - Math.max(-22, Math.min(22, vx * 0.025));
    const ctrlY = endY * 0.56;
    const pathData = `M ${ANCHOR_X} 0 Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`;

    basePathRef.current?.setAttribute("d", pathData);
    braidPathRef.current?.setAttribute("d", pathData);

    if (knobRef.current) {
      const baseTilt = Math.atan2(x, Math.max(40, endY)) * (180 / Math.PI) * -0.82;
      const swingLag = Math.max(-14, Math.min(14, -vx * 0.018));
      knobRef.current.setAttribute(
        "transform",
        `translate(${endX.toFixed(2)}, ${endY.toFixed(2)}) rotate(${(baseTilt + swingLag).toFixed(2)})`,
      );
    }
  }, []);

  useEffect(() => {
    renderCord();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    physics.current.lastScrollY = window.scrollY;

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.032, Math.max(0.004, deltaMs / 1000));
      const p = physics.current;
      p.time += dt;

      if (!isDraggingRef.current) {
        // Dual-frequency gentle ambient air-current sway (non-robotic)
        const ambientX = Math.sin(p.time * 0.85) * 2.6 + Math.sin(p.time * 1.43) * 1.2;
        const ambientY = Math.cos(p.time * 0.72) * 0.9;

        const stiffnessX = 52;
        const dampingX = 4.2;
        const stiffnessY = 95;
        const dampingY = 7.4;

        const ax = -stiffnessX * (p.x - ambientX) - dampingX * p.vx;
        const ay = -stiffnessY * (p.y - (p.scrollTargetY + ambientY)) - dampingY * p.vy;

        p.vx += ax * dt;
        p.vy += ay * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      renderCord();
    };

    gsap.ticker.add(tick);

    function handleScroll() {
      const p = physics.current;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const deltaScroll = window.scrollY - p.lastScrollY;
      p.lastScrollY = window.scrollY;

      p.scrollTargetY = progress * MAX_SCROLL_SHIFT;
      if (!isDraggingRef.current) {
        p.vy += Math.max(-140, Math.min(140, deltaScroll * 0.45));
        p.vx += Math.max(-70, Math.min(70, -deltaScroll * 0.14));
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [renderCord]);

  function triggerImpulse(shouldToggle: boolean) {
    if (shouldToggle) toggleTheme();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const p = physics.current;
    p.vy += 310;
    p.vx += p.x >= 0 ? -125 : 125;
  }

  function onPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    isDraggingRef.current = true;
    const now = performance.now();
    dragMeta.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastClientX: event.clientX,
      lastClientY: event.clientY,
      lastTimestamp: now,
      moved: false,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const meta = dragMeta.current;
    if (!isDraggingRef.current || meta.pointerId !== event.pointerId) return;

    const rawDx = event.clientX - meta.startX;
    const rawDy = event.clientY - meta.startY;
    if (Math.hypot(rawDx, rawDy) > 5) meta.moved = true;

    const now = performance.now();
    const dt = Math.max(8, now - meta.lastTimestamp) / 1000;
    const stepVx = ((event.clientX - meta.lastClientX) * 0.72) / dt;
    const stepVy = ((event.clientY - meta.lastClientY) * 0.75) / dt;
    meta.lastClientX = event.clientX;
    meta.lastClientY = event.clientY;
    meta.lastTimestamp = now;

    const p = physics.current;
    p.x = Math.max(-MAX_X, Math.min(MAX_X, rawDx * 0.72));
    p.y = Math.max(-14, Math.min(MAX_Y, p.scrollTargetY + rawDy * 0.75));
    p.vx = Math.max(-420, Math.min(420, stepVx * 0.45));
    p.vy = Math.max(-420, Math.min(420, stepVy * 0.45));
    renderCord();
  }

  function finishDrag(event: React.PointerEvent<HTMLButtonElement>) {
    const meta = dragMeta.current;
    if (!isDraggingRef.current || meta.pointerId !== event.pointerId) return;
    isDraggingRef.current = false;
    meta.pointerId = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const p = physics.current;
    const pullDistance = Math.hypot(p.x, Math.max(0, p.y - p.scrollTargetY));
    const shouldToggle = !meta.moved || pullDistance >= DELIBERATE_PULL;

    if (!meta.moved) {
      triggerImpulse(true);
    } else if (shouldToggle) {
      toggleTheme();
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerImpulse(true);
    }
  }

  return (
    <button
      className="pull-cord"
      type="button"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={onKeyDown}
      aria-pressed={theme === "forest"}
      aria-label={`Pull cord to switch to ${theme === "cream" ? "forest" : "cream"} theme`}
      title="Drag or click cord to switch theme"
    >
      <svg className="pull-cord-svg" viewBox="0 0 180 315" aria-hidden="true">
        <path ref={basePathRef} className="pull-cord-rope" d="M 90 0 Q 90 98 90 176" />
        <path ref={braidPathRef} className="pull-cord-braid" d="M 90 0 Q 90 98 90 176" />
        <g ref={knobRef} transform="translate(90, 176)">
          <circle className="pull-cord-collar" cx="0" cy="0" r="4.2" />
          <path
            className="pull-cord-knob"
            d="M -9 3.5 C -11.5 13, -12.5 26, -9 33 C -4.8 39, 4.8 39, 9 33 C 12.5 26, 11.5 13, 9 3.5 Z"
          />
          <line className="pull-cord-knob-ring" x1="-8.5" y1="13" x2="8.5" y2="13" />
          <line className="pull-cord-knob-ring" x1="-9.5" y1="21" x2="9.5" y2="21" />
        </g>
      </svg>
      <span className="sr-only">Switch color theme</span>
    </button>
  );
}
