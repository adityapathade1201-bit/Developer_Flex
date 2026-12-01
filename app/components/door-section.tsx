"use client";

import { gsap } from "gsap";
import { ArrowUpRight, Check } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { doors } from "../data/portfolio";
import { DoorVisual } from "./door-visual";

export function DoorSection() {
  const [activeDoor, setActiveDoor] = useState(0);
  const [openingDoor, setOpeningDoor] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const doorNodes = useRef<(HTMLElement | null)[]>([]);
  const enterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const clearDoorStyles = useCallback(() => {
    enterTimelineRef.current?.kill();
    enterTimelineRef.current = null;

    doorNodes.current.forEach((experience) => {
      if (!experience) return;
      const visual = experience.querySelector(".door-visual");
      const leaf = experience.querySelector(".door-leaf");
      const handle = experience.querySelector(".door-handle");
      const reveal = experience.querySelector(".door-reveal");
      const targets = [experience, visual, leaf, handle, reveal].filter(Boolean);
      gsap.killTweensOf(targets);
      gsap.set(targets, { clearProps: "all" });
    });
  }, []);

  const resetDoors = useCallback(() => {
    clearDoorStyles();
    setOpeningDoor(null);
  }, [clearDoorStyles]);

  useEffect(() => {
    clearDoorStyles();
    const frameId = window.requestAnimationFrame(() => setOpeningDoor(null));

    function syncDoorFromHash() {
      const index = doors.findIndex((door) => `#${door.id}` === window.location.hash);
      if (index >= 0) window.requestAnimationFrame(() => setActiveDoor(index));
    }

    function handlePageRestore() {
      resetDoors();
      syncDoorFromHash();
    }

    syncDoorFromHash();
    window.addEventListener("hashchange", syncDoorFromHash);
    window.addEventListener("pageshow", handlePageRestore);
    window.addEventListener("popstate", handlePageRestore);

    return () => {
      window.cancelAnimationFrame(frameId);
      clearDoorStyles();
      window.removeEventListener("hashchange", syncDoorFromHash);
      window.removeEventListener("pageshow", handlePageRestore);
      window.removeEventListener("popstate", handlePageRestore);
    };
  }, [pathname, clearDoorStyles, resetDoors]);

  function selectDoor(index: number) {
    setActiveDoor(index);
  }

  function enterDoor(index: number) {
    if (openingDoor !== null) return;
    const door = doors[index];
    const experience = doorNodes.current[index];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setActiveDoor(index);
    if (reducedMotion || !experience) {
      router.push(door.href);
      return;
    }

    enterTimelineRef.current?.kill();
    setOpeningDoor(index);
    const visual = experience.querySelector(".door-visual");
    const leaf = experience.querySelector(".door-leaf");
    const handle = experience.querySelector(".door-handle");
    const reveal = experience.querySelector(".door-reveal");

    enterTimelineRef.current = gsap
      .timeline({
        onComplete: () => {
          router.push(door.href);
        },
      })
      .to(handle, { rotate: -14, y: 2, duration: 0.14, ease: "power2.out" })
      .to(visual, { scale: 1.16, y: -6, duration: 0.45, ease: "power3.inOut" }, 0)
      .to(reveal, { opacity: 1, duration: 0.24, ease: "power2.out" }, 0.16)
      .to(leaf, { rotateY: -76, transformOrigin: "0% 50%", duration: 0.45, ease: "power3.inOut" }, 0.18)
      .to(experience, { opacity: 0.12, duration: 0.18, ease: "power1.out" }, 0.48);
  }

  return (
    <section className="doors-section" id="work" ref={sectionRef} aria-labelledby="doors-title">
      <div className="doors-intro">
        <p className="eyebrow"><span /> Explore the portfolio</p>
        <h2 id="doors-title">Magic happens<br />behind <em>the doors.</em></h2>
        <p>Step into four distinct spaces for the work, learning, conversations, and stories behind the portfolio.</p>
      </div>

      <div className="door-tabs" aria-label="Select a discipline">
        {doors.map((door, index) => (
          <a
            key={door.id}
            className={activeDoor === index ? "is-active" : ""}
            href={`#${door.id}`}
            aria-current={activeDoor === index ? "true" : undefined}
            onClick={() => selectDoor(index)}
          >
            <span>{door.number}</span> {door.name}
          </a>
        ))}
      </div>

      <div className="door-sequence">
        {doors.map((door, index) => (
          <article
            className={`door-experience ${activeDoor === index ? "is-active" : ""}`}
            id={door.id}
            key={door.id}
            ref={(node) => { doorNodes.current[index] = node; }}
            aria-labelledby={`${door.id}-title`}
            onMouseEnter={() => selectDoor(index)}
            onFocus={() => selectDoor(index)}
          >
            <div className="door-details">
              <p className="door-count">{door.number} <span>/ 04</span></p>
              <h3 id={`${door.id}-title`}>{door.name}</h3>
              <p className="door-description">{door.description}</p>
              <ul className="service-list" aria-label={`${door.name} services`}>
                {door.services.map((service) => (
                  <li key={service}><Check size={14} aria-hidden="true" /> {service}</li>
                ))}
              </ul>
              <button className="enter-button" type="button" onClick={() => enterDoor(index)} disabled={openingDoor !== null}>
                Click to enter <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
            <DoorVisual color={door.color} name={door.name} number={door.number} onEnter={() => enterDoor(index)} isOpening={openingDoor === index} />
          </article>
        ))}
      </div>
    </section>
  );
}
