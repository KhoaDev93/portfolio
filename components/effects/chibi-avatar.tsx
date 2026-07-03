"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SiReact, SiTypescript } from "react-icons/si";

interface ChibiAvatarProps {
  /** Accessible description of the illustration. */
  alt: string;
}

/**
 * Hand-drawn SVG chibi developer (hoodie, neon headphones, laptop) with a
 * floating idle animation and orbiting tech chips. To use a real image
 * instead, swap the `<ChibiCharacter />` below for a `next/image`.
 */
export function ChibiAvatar({ alt }: ChibiAvatarProps) {
  const prefersReducedMotion = useReducedMotion();

  const float = (delay: number, distance: number) =>
    prefersReducedMotion
      ? undefined
      : {
          y: [0, -distance, 0],
          transition: {
            duration: 4.5,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <div className="relative mx-auto w-64 sm:w-80" role="img" aria-label={alt}>
      {/* Glow halo */}
      <div
        aria-hidden
        className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),rgba(167,139,250,0.1)_55%,transparent_75%)] blur-xl"
      />

      {/* Character */}
      <motion.div animate={float(0, 12)} className="relative">
        <ChibiCharacter />
      </motion.div>

      {/* Ground shadow */}
      <motion.div
        aria-hidden
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scaleX: [1, 0.85, 1],
                opacity: [0.5, 0.35, 0.5],
                transition: {
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut" as const,
                },
              }
        }
        className="mx-auto mt-2 h-4 w-40 rounded-full bg-black/50 blur-md"
      />

      {/* Floating tech chips */}
      <motion.div
        aria-hidden
        animate={float(0.6, 10)}
        className="absolute -top-2 -right-2 flex items-center gap-1.5 rounded-full border border-edge bg-surface/90 px-3 py-1.5 shadow-[0_0_18px_-6px_#61dafb] backdrop-blur sm:right-0"
      >
        <SiReact className="size-4 text-[#61dafb]" />
        <span className="text-xs font-semibold text-foreground">React</span>
      </motion.div>

      <motion.div
        aria-hidden
        animate={float(1.4, 10)}
        className="absolute -bottom-1 -left-3 flex items-center gap-1.5 rounded-full border border-edge bg-surface/90 px-3 py-1.5 shadow-[0_0_18px_-6px_#3178c6] backdrop-blur sm:left-0"
      >
        <SiTypescript className="size-4 text-[#3178c6]" />
        <span className="text-xs font-semibold text-foreground">
          TypeScript
        </span>
      </motion.div>

      <motion.div
        aria-hidden
        animate={float(2.2, 8)}
        className="absolute top-1/3 -left-6 rounded-full border border-accent/30 bg-surface/90 px-2.5 py-1 font-mono text-xs text-accent shadow-[0_0_18px_-6px_var(--accent)] backdrop-blur sm:-left-4"
      >
        {"</>"}
      </motion.div>
    </div>
  );
}

function ChibiCharacter() {
  return (
    <svg viewBox="0 0 360 370" className="w-full drop-shadow-2xl" aria-hidden>
      <defs>
        <linearGradient id="chibi-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="chibi-hoodie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2233" />
          <stop offset="100%" stopColor="#12141f" />
        </linearGradient>
      </defs>

      {/* ---- Body / hoodie ---- */}
      <path
        d="M110 320 q0 -95 70 -95 q70 0 70 95 z"
        fill="url(#chibi-hoodie)"
        stroke="#2b3350"
        strokeWidth="3"
      />
      {/* Hood rim behind head */}
      <path
        d="M118 250 q62 -34 124 0 l-8 22 q-54 -26 -108 0 z"
        fill="#232a40"
      />
      {/* Hoodie strings */}
      <path
        d="M164 262 q-3 18 2 30 M196 262 q3 18 -2 30"
        stroke="#22d3ee"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />

      {/* ---- Head ---- */}
      {/* Hair base (big circle behind face) */}
      <circle cx="180" cy="132" r="82" fill="#241f33" />
      {/* Face */}
      <circle cx="180" cy="148" r="70" fill="#ffd9b8" />
      {/* Fringe: overlapping hair curves over the forehead */}
      <path
        d="M112 140
           q4 -58 68 -62 q64 4 68 62
           q-14 -26 -28 -12
           q-6 -20 -20 -10
           q-8 -18 -20 -6
           q-12 -14 -22 0
           q-14 -10 -22 8
           q-16 -6 -24 20 z"
        fill="#241f33"
      />
      {/* Hair shine streak */}
      <path
        d="M140 92 q18 -12 40 -8"
        stroke="#a78bfa"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />

      {/* ---- Headphones ---- */}
      <path
        d="M100 122 a 86 86 0 0 1 160 0"
        stroke="#11141f"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="84" y="126" width="24" height="48" rx="12" fill="#11141f" />
      <rect x="252" y="126" width="24" height="48" rx="12" fill="#11141f" />
      <circle cx="96" cy="150" r="5" fill="#22d3ee">
        <animate
          attributeName="opacity"
          values="1;0.4;1"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="264" cy="150" r="5" fill="#22d3ee">
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      {/* ---- Face details ---- */}
      {/* Eyes */}
      <ellipse cx="152" cy="160" rx="10" ry="13" fill="#1c1626" />
      <ellipse cx="208" cy="160" rx="10" ry="13" fill="#1c1626" />
      <circle cx="149" cy="155" r="3.5" fill="#ffffff" />
      <circle cx="205" cy="155" r="3.5" fill="#ffffff" />
      <circle cx="155" cy="164" r="1.8" fill="#ffffff" opacity="0.7" />
      <circle cx="211" cy="164" r="1.8" fill="#ffffff" opacity="0.7" />
      {/* Brows */}
      <path
        d="M142 140 q10 -6 20 -2 M198 138 q10 -4 20 2"
        stroke="#241f33"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Blush */}
      <ellipse cx="134" cy="182" rx="10" ry="5.5" fill="#ff9db0" opacity="0.55" />
      <ellipse cx="226" cy="182" rx="10" ry="5.5" fill="#ff9db0" opacity="0.55" />
      {/* Smile */}
      <path
        d="M170 188 q10 10 20 0"
        stroke="#1c1626"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* ---- Laptop (back facing viewer) ---- */}
      <rect
        x="124"
        y="272"
        width="112"
        height="70"
        rx="10"
        fill="#1e2435"
        stroke="#2b3350"
        strokeWidth="3"
      />
      {/* Screen glow bleeding around the lid */}
      <rect
        x="124"
        y="272"
        width="112"
        height="70"
        rx="10"
        fill="none"
        stroke="url(#chibi-screen)"
        strokeWidth="2"
        opacity="0.7"
      />
      <text
        x="180"
        y="316"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="26"
        fontWeight="bold"
        fill="url(#chibi-screen)"
      >
        {"</>"}
      </text>
      {/* Laptop base edge */}
      <rect x="116" y="340" width="128" height="10" rx="5" fill="#141927" />

      {/* ---- Arms: sleeves first, hands on top of the laptop lid ---- */}
      <path
        d="M126 250 q8 12 14 20 M234 250 q-8 12 -14 20"
        stroke="#232a40"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="144" cy="276" r="12" fill="#ffd9b8" />
      <circle cx="216" cy="276" r="12" fill="#ffd9b8" />

      {/* ---- Sparkles ---- */}
      <g fill="#22d3ee">
        <path d="M70 80 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" opacity="0.8">
          <animate
            attributeName="opacity"
            values="0.8;0.2;0.8"
            dur="2.6s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M296 210 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5 z"
          fill="#a78bfa"
          opacity="0.7"
        >
          <animate
            attributeName="opacity"
            values="0.2;0.8;0.2"
            dur="3.2s"
            repeatCount="indefinite"
          />
        </path>
        <circle cx="304" cy="96" r="3" opacity="0.6">
          <animate
            attributeName="opacity"
            values="0.6;0.15;0.6"
            dur="2.2s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="56" cy="220" r="2.5" fill="#a78bfa" opacity="0.6">
          <animate
            attributeName="opacity"
            values="0.15;0.6;0.15"
            dur="2.8s"
            repeatCount="indefinite"
          />
        </circle>
      </g>
    </svg>
  );
}
