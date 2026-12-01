"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const REVEAL_RADIUS = 155;

export function PortraitPlaceholder() {
  const containerRef = useRef<HTMLDivElement>(null);
  const colorLayerRef = useRef<HTMLDivElement>(null);
  const [touchColor, setTouchColor] = useState(false);

  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const radiusTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const colorLayer = colorLayerRef.current;
    if (!colorLayer) return;

    quickXRef.current = gsap.quickTo(colorLayer, "--reveal-x", {
      duration: 0.22,
      ease: "power3.out",
      unit: "px",
    });
    quickYRef.current = gsap.quickTo(colorLayer, "--reveal-y", {
      duration: 0.22,
      ease: "power3.out",
      unit: "px",
    });

    return () => {
      radiusTweenRef.current?.kill();
      gsap.killTweensOf(colorLayer);
    };
  }, []);

  function setRadius(targetRadius: number, duration = 0.36) {
    const colorLayer = colorLayerRef.current;
    if (!colorLayer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    radiusTweenRef.current?.kill();

    if (reducedMotion) {
      gsap.set(colorLayer, { "--reveal-r": `${targetRadius}px` });
      return;
    }

    radiusTweenRef.current = gsap.to(colorLayer, {
      "--reveal-r": `${targetRadius}px`,
      duration,
      ease: targetRadius > 0 ? "power2.out" : "power2.inOut",
    });
  }

  function updateCursor(clientX: number, clientY: number, immediate = false) {
    const container = containerRef.current;
    const colorLayer = colorLayerRef.current;
    if (!container || !colorLayer) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(colorLayer, { "--reveal-x": `${x}px`, "--reveal-y": `${y}px` });
      return;
    }

    quickXRef.current?.(x);
    quickYRef.current?.(y);
  }

  function handlePointerEnter(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    updateCursor(event.clientX, event.clientY, true);
    setRadius(REVEAL_RADIUS, 0.36);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    updateCursor(event.clientX, event.clientY);
  }

  function handlePointerLeave(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    setRadius(0, 0.42);
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarsePointer && event.detail !== 0) return;

    const next = !touchColor;
    setTouchColor(next);
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect && colorLayerRef.current) {
      gsap.set(colorLayerRef.current, {
        "--reveal-x": `${rect.width * 0.5}px`,
        "--reveal-y": `${rect.height * 0.42}px`,
      });
    }
    setRadius(next ? 900 : 0, 0.45);
  }

  return (
    <div
      ref={containerRef}
      className="portrait-clean"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      <Image
        src="/assets/profile-final.png"
        alt="Aditya Pathade - Second-Year Information Technology Engineering Student"
        width={1086}
        height={1448}
        priority
        sizes="(max-width: 760px) 96vw, 595px"
        className="portrait-clean-image portrait-bw-layer"
      />
      <div ref={colorLayerRef} className="portrait-color-layer" aria-hidden="true">
        <Image
          src="/assets/profile-final.png"
          alt=""
          width={1086}
          height={1448}
          priority
          sizes="(max-width: 760px) 96vw, 595px"
          className="portrait-clean-image portrait-color-image"
        />
      </div>
    </div>
  );
}
