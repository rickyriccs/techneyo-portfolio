import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const HeroBackgroundMotion: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Crisp Architectural Grid */}
      <div className="premium-grid-bg" />

      {/* Soft Drifting Ambient Gradient Orbs (GPU transform only) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 32, 0], y: [0, -22, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 h-[440px] w-[440px] rounded-full bg-[#00A0E0]/12 blur-[90px] dark:bg-[#00A0E0]/20"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -28, 0], y: [0, 26, 0], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-1/4 -right-24 h-[400px] w-[400px] rounded-full bg-[#FE6F17]/12 blur-[95px] dark:bg-[#FE6F17]/16"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 20, 0], y: [0, 18, 0], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-[#011B52]/8 blur-[100px] dark:bg-[#00A0E0]/12"
      />

      {/* Animated Vector Waves, Orbit Rings, Code Glyphs & Floating Nodes */}
      <svg
        className="absolute inset-0 h-full w-full opacity-85 dark:opacity-65"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="heroWaveCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00A0E0" stopOpacity="0" />
            <stop offset="50%" stopColor="#00A0E0" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#00A0E0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroWaveOrange" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FE6F17" stopOpacity="0" />
            <stop offset="50%" stopColor="#FE6F17" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FE6F17" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroWaveNavy" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#011B52" stopOpacity="0" />
            <stop offset="50%" stopColor="#011B52" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#011B52" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Flowing Vector Curve 1 (Cyan) */}
        <motion.path
          id="heroCyanPath"
          d="M -80 540 C 260 410, 520 620, 860 430 C 1120 285, 1300 390, 1520 260"
          stroke="url(#heroWaveCyan)"
          strokeWidth="2.2"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />

        {/* Flowing Vector Curve 2 (Orange Dashed) */}
        <motion.path
          id="heroOrangePath"
          d="M -60 610 C 310 490, 620 670, 960 490 C 1190 365, 1340 460, 1520 340"
          stroke="url(#heroWaveOrange)"
          strokeWidth="1.75"
          strokeDasharray="6 8"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
        />

        {/* Traveling Data-Packet Pulses along Curves */}
        {!prefersReducedMotion && (
          <>
            <circle r="4" fill="#00A0E0" fillOpacity="0.85">
              <animateMotion
                dur="7s"
                repeatCount="indefinite"
                path="M -80 540 C 260 410, 520 620, 860 430 C 1120 285, 1300 390, 1520 260"
              />
            </circle>
            <circle r="3.5" fill="#FE6F17" fillOpacity="0.85">
              <animateMotion
                dur="9s"
                begin="1.5s"
                repeatCount="indefinite"
                path="M -60 610 C 310 490, 620 670, 960 490 C 1190 365, 1340 460, 1520 340"
              />
            </circle>
          </>
        )}

        {/* Upper Sweeping Accent Wave */}
        <motion.path
          d="M -100 180 C 240 90, 540 240, 900 120 C 1180 28, 1340 130, 1540 70"
          stroke="url(#heroWaveNavy)"
          strokeWidth="1.5"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeOut", delay: 0.35 }}
        />

        {/* Top-Right Rotating Orbit Rings */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "1240px 160px" }}
        >
          <circle
            cx="1240"
            cy="160"
            r="220"
            stroke="#00A0E0"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeDasharray="10 12"
          />
          <circle cx="1460" cy="160" r="4.5" fill="#00A0E0" fillOpacity="0.55" />
        </motion.g>

        <motion.g
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "1240px 160px" }}
        >
          <circle
            cx="1240"
            cy="160"
            r="150"
            stroke="#FE6F17"
            strokeOpacity="0.16"
            strokeWidth="1.4"
            strokeDasharray="4 10"
          />
          <circle cx="1090" cy="160" r="4" fill="#FE6F17" fillOpacity="0.55" />
        </motion.g>

        {/* Bottom-Left Subtle Rotating Geometric Ring */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "120px 600px" }}
        >
          <circle
            cx="120"
            cy="600"
            r="165"
            stroke="#00A0E0"
            strokeOpacity="0.15"
            strokeWidth="1.25"
            strokeDasharray="8 14"
          />
          <circle cx="285" cy="600" r="3.5" fill="#00A0E0" fillOpacity="0.5" />
        </motion.g>

        {/* Floating Vector Code & UI Symbols */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -12, 0], opacity: [0.45, 0.85, 0.45] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="140" cy="150" r="5" fill="#00A0E0" fillOpacity="0.35" />
          <circle cx="140" cy="150" r="14" stroke="#00A0E0" strokeOpacity="0.22" strokeWidth="1.2" />
        </motion.g>

        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 12, 0], opacity: [0.4, 0.8, 0.4] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
        >
          <rect
            x="640"
            y="96"
            width="14"
            height="14"
            rx="3.5"
            transform="rotate(45 647 103)"
            stroke="#FE6F17"
            strokeOpacity="0.4"
            strokeWidth="1.6"
          />
        </motion.g>

        {/* Floating Vector Code Brackets "</>" */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -10, 0], x: [0, 6, 0], opacity: [0.35, 0.7, 0.35] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <rect
            x="540"
            y="535"
            width="52"
            height="32"
            rx="10"
            className="fill-white/70 stroke-[#00A0E0]/30 dark:fill-[#06122B]/70"
            strokeWidth="1.5"
          />
          <text
            x="566"
            y="556"
            textAnchor="middle"
            className="fill-[#0284C7] dark:fill-cyan-300 font-mono text-[13px] font-bold"
          >
            {"</>"}
          </text>
        </motion.g>

        {/* Floating Vector Triangle & Pulse Node */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 10, 0], rotate: [0, 12, 0], opacity: [0.35, 0.75, 0.35] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          style={{ transformOrigin: "810px 610px" }}
        >
          <polygon
            points="810,598 822,620 798,620"
            stroke="#00A0E0"
            strokeOpacity="0.35"
            strokeWidth="1.6"
            fill="#00A0E0"
            fillOpacity="0.08"
          />
        </motion.g>

        {/* Floating Vector "{ }" JSON/API Pill */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -8, 0], opacity: [0.35, 0.7, 0.35] }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
        >
          <rect
            x="1310"
            y="495"
            width="44"
            height="30"
            rx="9"
            className="fill-white/70 stroke-[#FE6F17]/30 dark:fill-[#06122B]/70"
            strokeWidth="1.5"
          />
          <text
            x="1332"
            y="515"
            textAnchor="middle"
            className="fill-[#FE6F17] font-mono text-[13px] font-bold"
          >
            {"{ }"}
          </text>
        </motion.g>

        {/* SPEED Vector Icon (Lightning + Speed Ring) */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -10, 0], scale: [1, 1.05, 1], opacity: [0.45, 0.85, 0.45] }
          }
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          style={{ transformOrigin: "515px 115px" }}
        >
          <circle
            cx="515"
            cy="115"
            r="22"
            className="fill-white/75 stroke-[#FE6F17]/35 dark:fill-[#06122B]/75"
            strokeWidth="1.5"
          />
          <path
            d="M 517 102 L 506 117 L 514 117 L 512 128 L 524 113 L 516 113 Z"
            fill="#FE6F17"
            fillOpacity="0.85"
          />
        </motion.g>

        {/* TRUST Vector Icon (Shield + Checkmark) */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 9, 0], opacity: [0.45, 0.85, 0.45] }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        >
          <rect
            x="45"
            y="435"
            width="44"
            height="44"
            rx="12"
            className="fill-white/75 stroke-emerald-500/35 dark:fill-[#06122B]/75"
            strokeWidth="1.5"
          />
          <path
            d="M 67 446 L 76 450 V 457 C 76 462.5 72.1 467.2 67 469 C 61.9 467.2 58 462.5 58 457 V 450 L 67 446 Z"
            stroke="#10B981"
            strokeWidth="1.8"
            fill="#10B981"
            fillOpacity="0.12"
          />
          <path
            d="M 63.5 457.5 L 66 460 L 71 454.5"
            stroke="#10B981"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* SCALE Vector Icon (Ascending Growth Bars & Arrow) */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -11, 0], opacity: [0.45, 0.85, 0.45] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        >
          <rect
            x="715"
            y="455"
            width="46"
            height="46"
            rx="13"
            className="fill-white/75 stroke-[#00A0E0]/35 dark:fill-[#06122B]/75"
            strokeWidth="1.5"
          />
          <rect x="726" y="481" width="5" height="9" rx="1.5" fill="#00A0E0" fillOpacity="0.55" />
          <rect x="735" y="475" width="5" height="15" rx="1.5" fill="#00A0E0" fillOpacity="0.75" />
          <rect x="744" y="467" width="5" height="23" rx="1.5" fill="#00A0E0" />
          <path
            d="M 725 473 L 736 466 L 748 461"
            stroke="#FE6F17"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </div>
  );
};
