"use client";

import { m } from "framer-motion";

/** The 21 joints commonly used to describe a hand in computer vision, wrist first. */
const joints = [
  [200, 385],
  [148, 350], [108, 300], [78, 255], [50, 215],
  [150, 225], [136, 160], [129, 115], [123, 72],
  [195, 212], [194, 140], [193, 90], [192, 42],
  [238, 222], [248, 155], [254, 108], [259, 66],
  [276, 245], [298, 195], [312, 160], [325, 124],
];

const bones = [
  [0, 1, 2, 3, 4],
  [0, 5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
  [0, 17, 18, 19, 20],
  [5, 9, 13, 17],
];

const fingertips = new Set([4, 8, 12, 16, 20]);

const toPath = (chain: number[]) => `M${chain.map((joint) => joints[joint].join(" ")).join("L")}`;

type HandLandmarksProps = {
  className?: string;
  /** Bolder and already drawn, so it stays readable as a thumbnail. */
  compact?: boolean;
};

/** The site's one showpiece animation: a hand drawn joint by joint when it comes into view. */
export function HandLandmarks({ className, compact = false }: HandLandmarksProps) {
  return (
    <m.svg
      viewBox="0 0 375 420"
      className={className}
      aria-hidden="true"
      initial={compact ? false : "hidden"}
      whileInView="drawn"
      viewport={{ once: true, amount: 0.4 }}
    >
      <g fill="none" stroke="#5b97f5" strokeWidth={compact ? 11 : 4} strokeLinecap="round" strokeLinejoin="round">
        {bones.map((chain, index) => (
          <m.path
            key={index}
            d={toPath(chain)}
            variants={{
              hidden: { pathLength: 0 },
              drawn: { pathLength: 1, transition: { duration: 0.9, delay: index * 0.12 } },
            }}
          />
        ))}
      </g>
      {joints.map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={(fingertips.has(index) ? 10 : 7) * (compact ? 1.5 : 1)}
          fill={fingertips.has(index) ? "#ffffff" : "var(--hand-panel)"}
          stroke={fingertips.has(index) ? "#5b97f5" : "#bcd5ff"}
          strokeWidth="3.5"
        />
      ))}
    </m.svg>
  );
}
