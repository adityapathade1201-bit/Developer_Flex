"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useStackedCards(
  scopeRef: RefObject<HTMLElement | null>,
  dependencies: readonly unknown[] = [],
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".cert-stack-card", scopeRef.current);

        cards.forEach((card, index) => {
          const nextCard = cards[index + 1];
          const shade = card.querySelector<HTMLElement>(".cert-stack-shade");

          if (nextCard) {
            gsap.to(card, {
              scale: 0.945,
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 88%",
                end: "top 18%",
                scrub: true,
              },
            });

            if (shade) {
              gsap.to(shade, {
                opacity: 0.16,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 88%",
                  end: "top 18%",
                  scrub: true,
                },
              });
            }
          }
        });

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: scopeRef, dependencies: [...dependencies], revertOnUpdate: true },
  );
}
