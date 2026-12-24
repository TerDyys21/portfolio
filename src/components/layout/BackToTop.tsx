"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const SHOW_AFTER_PX = 500;

/** Floating button that returns to the first screen. Appears once the visitor scrolls down. */
export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > SHOW_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      title="Back to top"
      className={`fixed right-5 bottom-5 z-30 grid size-12 place-items-center rounded-full bg-accent text-on-accent shadow-card transition-[opacity,visibility,background-color] hover:bg-accent-hover sm:right-8 sm:bottom-8 ${
        isVisible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <ArrowUp size={22} aria-hidden />
    </a>
  );
}
