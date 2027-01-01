"use client";

import { useEffect, useRef } from "react";

const AREA_PER_JOINT = 26000;
const MAX_JOINTS = 60;
const LINK_DISTANCE = 170;
const SPEED_PX_PER_SECOND = 9;
const FRAME_MS = 1000 / 30;

type Joint = { x: number; y: number; vx: number; vy: number };

function createJoints(width: number, height: number): Joint[] {
  const count = Math.min(MAX_JOINTS, Math.round((width * height) / AREA_PER_JOINT));
  return Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * SPEED_PX_PER_SECOND,
      vy: Math.sin(angle) * SPEED_PX_PER_SECOND,
    };
  });
}

/** Slow, faint joints and links behind the page, echoing the hand landmarks SEÑAS tracks. */
export function MovingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let joints: Joint[] = [];
    let frame = 0;
    let lastTime = 0;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      joints.forEach((a, index) => {
        for (const b of joints.slice(index + 1)) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK_DISTANCE) continue;
          context.globalAlpha = 0.2 * (1 - distance / LINK_DISTANCE);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
        context.globalAlpha = 0.32;
        context.beginPath();
        context.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
        context.fill();
      });
    };

    const move = (seconds: number) => {
      for (const joint of joints) {
        joint.x += joint.vx * seconds;
        joint.y += joint.vy * seconds;
        if (joint.x < 0 || joint.x > width) joint.vx = Math.abs(joint.vx) * (joint.x < 0 ? 1 : -1);
        if (joint.y < 0 || joint.y > height) joint.vy = Math.abs(joint.vy) * (joint.y < 0 ? 1 : -1);
      }
    };

    // Browsers pause this by themselves while the tab is in the background.
    const animate = (time: number) => {
      frame = requestAnimationFrame(animate);
      const elapsed = time - lastTime;
      if (elapsed < FRAME_MS) return;
      lastTime = time;
      move(Math.min(elapsed, 100) / 1000);
      draw();
    };

    const applyColor = () => {
      const { color } = getComputedStyle(canvas);
      context.strokeStyle = color;
      context.fillStyle = color;
      draw();
    };

    const resize = () => {
      const previousWidth = width;
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Phones change height whenever the address bar hides, so only a new width starts over.
      if (width !== previousWidth) joints = createJoints(width, height);
      applyColor();
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (!reducedMotion.matches) frame = requestAnimationFrame(animate);
    };

    const themeObserver = new MutationObserver(applyColor);
    themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", start);
    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full text-accent"
    />
  );
}
