"use client";

import { useEffect } from "react";

const SCROLL_SETTLED_MS = 120;
const EFFECT_MS = 2200;
const CARD_STAGGER_MS = 80;

/**
 * After a menu link scrolls to a section, marks that section with `data-arrived`.
 * The effect itself, a drawn title line and a brief card glow, is in globals.css.
 */
export function SectionArrival() {
  useEffect(() => {
    let settleTimer = 0;
    let clearTimer = 0;
    let stopWaiting = () => {};

    const play = (target: HTMLElement) => {
      document.querySelector("[data-arrived]")?.removeAttribute("data-arrived");
      window.clearTimeout(clearTimer);
      target.querySelectorAll<HTMLElement>(".shadow-card").forEach((card, index) => {
        card.style.setProperty("--arrival-delay", `${index * CARD_STAGGER_MS}ms`);
      });
      void target.offsetWidth; // Restarts the animation when the same link is clicked again.
      target.setAttribute("data-arrived", "");
      clearTimer = window.setTimeout(() => target.removeAttribute("data-arrived"), EFFECT_MS);
    };

    const handleClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target || target.id === "main") return;

      stopWaiting();
      const waitForScrollEnd = () => {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          stopWaiting();
          play(target);
        }, SCROLL_SETTLED_MS);
      };
      stopWaiting = () => {
        window.clearTimeout(settleTimer);
        window.removeEventListener("scroll", waitForScrollEnd);
      };
      window.addEventListener("scroll", waitForScrollEnd, { passive: true });
      waitForScrollEnd();
    };

    document.addEventListener("click", handleClick);
    return () => {
      stopWaiting();
      window.clearTimeout(clearTimer);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
