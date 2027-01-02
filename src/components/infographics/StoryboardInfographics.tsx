import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Act 01 Infographic: Visitor searches for a business, sees a broken/missing page,
 * and drops off toward a competitor.
 */
export const ProblemSearchInfographic: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 200"
      className="h-auto w-full max-w-[280px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Background Card */}
      <rect
        x="10"
        y="12"
        width="260"
        height="176"
        rx="16"
        className="fill-slate-100/90 stroke-slate-200 dark:fill-white/[0.04] dark:stroke-white/10"
        strokeWidth="1.5"
      />

      {/* Search Bar */}
      <rect
        x="26"
        y="28"
        width="228"
        height="30"
        rx="15"
        className="fill-white stroke-slate-200 dark:fill-[#06122B] dark:stroke-white/15"
        strokeWidth="1.2"
      />
      <circle cx="44" cy="43" r="5.5" stroke="#00A0E0" strokeWidth="1.8" />
      <line x1="48" y1="47" x2="52" y2="51" stroke="#00A0E0" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="60" y="39" width="94" height="8" rx="4" className="fill-slate-300 dark:fill-white/25" />

      {/* Broken / Missing Site Box */}
      <rect
        x="26"
        y="72"
        width="138"
        height="98"
        rx="12"
        className="fill-white stroke-rose-300/80 dark:fill-[#06122B] dark:stroke-rose-500/40"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <motion.g
        animate={reduced ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "95px 104px" }}
      >
        <circle cx="95" cy="104" r="15" fill="#FE6F17" fillOpacity="0.14" />
        <path
          d="M95 97V106M95 111H95.01"
          stroke="#FE6F17"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </motion.g>
      <rect x="52" y="128" width="86" height="7" rx="3.5" className="fill-rose-200 dark:fill-rose-500/30" />
      <rect x="66" y="142" width="58" height="6" rx="3" className="fill-slate-200 dark:fill-white/15" />

      {/* Competitor Card & Animated Drop-off Arrow */}
      <motion.path
        d="M150 96 C 175 74, 195 74, 214 90"
        stroke="#FE6F17"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 4"
        initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.2 }}
      />
      <motion.g
        animate={reduced ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="180"
          y="96"
          width="74"
          height="64"
          rx="12"
          className="fill-white stroke-emerald-400/70 dark:fill-[#06122B] dark:stroke-emerald-500/40"
          strokeWidth="1.4"
        />
        <circle cx="217" cy="116" r="10" fill="#10B981" fillOpacity="0.15" />
        <path
          d="M213 116L216 119L222 113"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="194" y="133" width="46" height="6" rx="3" className="fill-slate-300 dark:fill-white/25" />
        <rect x="200" y="144" width="34" height="6" rx="3" fill="#10B981" fillOpacity="0.5" />
      </motion.g>
    </svg>
  );
};

/**
 * Act 02 Infographic: Clean mobile + desktop website layout assembling with
 * WhatsApp & Call action buttons.
 */
export const DoneForYouInfographic: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 200"
      className="h-auto w-full max-w-[280px]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="12"
        width="260"
        height="176"
        rx="16"
        className="fill-slate-100/90 stroke-slate-200 dark:fill-white/[0.04] dark:stroke-white/10"
        strokeWidth="1.5"
      />

      {/* Desktop Browser Frame */}
      <rect
        x="24"
        y="28"
        width="182"
        height="136"
        rx="12"
        className="fill-white stroke-slate-200 dark:fill-[#06122B] dark:stroke-white/15"
        strokeWidth="1.4"
      />
      <circle cx="38" cy="40" r="3" fill="#FE6F17" />
      <circle cx="48" cy="40" r="3" fill="#FBBF24" />
      <circle cx="58" cy="40" r="3" fill="#10B981" />
      <line x1="24" y1="50" x2="206" y2="50" className="stroke-slate-200 dark:stroke-white/10" />

      {/* Hero Block inside Browser */}
      <motion.rect
        x="36"
        y="60"
        width="158"
        height="38"
        rx="8"
        fill="#00A0E0"
        fillOpacity="0.12"
        animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <rect x="46" y="70" width="84" height="7" rx="3.5" fill="#011B52" className="dark:fill-white" fillOpacity="0.85" />
      <rect x="46" y="82" width="110" height="5" rx="2.5" fill="#00A0E0" fillOpacity="0.7" />

      {/* Feature Cards */}
      <rect x="36" y="108" width="74" height="42" rx="8" className="fill-slate-100 dark:fill-white/[0.06]" />
      <rect x="44" y="117" width="40" height="5" rx="2.5" fill="#FE6F17" fillOpacity="0.8" />
      <rect x="44" y="128" width="56" height="4" rx="2" className="fill-slate-300 dark:fill-white/20" />
      <rect x="44" y="136" width="44" height="4" rx="2" className="fill-slate-300 dark:fill-white/20" />

      <rect x="120" y="108" width="74" height="42" rx="8" className="fill-slate-100 dark:fill-white/[0.06]" />
      <rect x="128" y="117" width="40" height="5" rx="2.5" fill="#00A0E0" fillOpacity="0.8" />
      <rect x="128" y="128" width="56" height="4" rx="2" className="fill-slate-300 dark:fill-white/20" />
      <rect x="128" y="136" width="44" height="4" rx="2" className="fill-slate-300 dark:fill-white/20" />

      {/* Overlapping Mobile Phone Frame */}
      <motion.g
        animate={reduced ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="184"
          y="58"
          width="72"
          height="118"
          rx="12"
          className="fill-white stroke-[#00A0E0] dark:fill-[#0B1D3F]"
          strokeWidth="1.8"
        />
        <rect x="208" y="65" width="24" height="3" rx="1.5" className="fill-slate-300 dark:fill-white/30" />
        <rect x="194" y="76" width="52" height="26" rx="6" fill="#00A0E0" fillOpacity="0.14" />
        <rect x="200" y="83" width="36" height="5" rx="2.5" fill="#011B52" className="dark:fill-white" />
        <rect x="200" y="92" width="26" height="4" rx="2" fill="#00A0E0" />

        {/* WhatsApp CTA Pill */}
        <rect x="194" y="112" width="52" height="18" rx="9" fill="#10B981" />
        <rect x="206" y="119" width="28" height="4" rx="2" fill="#FFFFFF" />

        {/* Call CTA Pill */}
        <rect x="194" y="136" width="52" height="18" rx="9" fill="#FE6F17" />
        <rect x="208" y="143" width="24" height="4" rx="2" fill="#FFFFFF" />
      </motion.g>
    </svg>
  );
};

/**
 * Act 03 Infographic: Visitors flow through the website into WhatsApp, Call,
 * and Quote Form leads with a rising growth curve.
 */
export const LeadFlowInfographic: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 200"
      className="h-auto w-full max-w-[280px]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="12"
        width="260"
        height="176"
        rx="16"
        className="fill-slate-100/90 stroke-slate-200 dark:fill-white/[0.04] dark:stroke-white/10"
        strokeWidth="1.5"
      />

      {/* Left Source Hub: Website */}
      <rect
        x="24"
        y="74"
        width="68"
        height="52"
        rx="12"
        className="fill-white stroke-[#00A0E0] dark:fill-[#06122B]"
        strokeWidth="1.6"
      />
      <circle cx="58" cy="94" r="9" fill="#00A0E0" fillOpacity="0.16" />
      <circle cx="58" cy="94" r="4" fill="#00A0E0" />
      <rect x="38" y="110" width="40" height="5" rx="2.5" className="fill-slate-400 dark:fill-white/40" />

      {/* Connecting Paths */}
      <path d="M92 92 C 122 92, 128 48, 160 48" stroke="#10B981" strokeWidth="1.8" strokeOpacity="0.5" />
      <path d="M92 100 L 160 100" stroke="#FE6F17" strokeWidth="1.8" strokeOpacity="0.5" />
      <path d="M92 108 C 122 108, 128 152, 160 152" stroke="#00A0E0" strokeWidth="1.8" strokeOpacity="0.5" />

      {/* Animated Traveling Lead Pulses */}
      {!reduced && (
        <>
          <circle r="3.5" fill="#10B981">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M92 92 C 122 92, 128 48, 160 48" />
          </circle>
          <circle r="3.5" fill="#FE6F17">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M92 100 L 160 100" />
          </circle>
          <circle r="3.5" fill="#00A0E0">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M92 108 C 122 108, 128 152, 160 152" />
          </circle>
        </>
      )}

      {/* Right Destination Lead Badges */}
      <g>
        <rect x="160" y="32" width="96" height="32" rx="10" className="fill-white stroke-emerald-400/70 dark:fill-[#06122B]" strokeWidth="1.4" />
        <circle cx="176" cy="48" r="6" fill="#10B981" fillOpacity="0.2" />
        <circle cx="176" cy="48" r="2.8" fill="#10B981" />
        <rect x="188" y="45" width="54" height="6" rx="3" className="fill-slate-400 dark:fill-white/40" />
      </g>

      <g>
        <rect x="160" y="84" width="96" height="32" rx="10" className="fill-white stroke-[#FE6F17]/70 dark:fill-[#06122B]" strokeWidth="1.4" />
        <circle cx="176" cy="100" r="6" fill="#FE6F17" fillOpacity="0.2" />
        <circle cx="176" cy="100" r="2.8" fill="#FE6F17" />
        <rect x="188" y="97" width="48" height="6" rx="3" className="fill-slate-400 dark:fill-white/40" />
      </g>

      <g>
        <rect x="160" y="136" width="96" height="32" rx="10" className="fill-white stroke-[#00A0E0]/70 dark:fill-[#06122B]" strokeWidth="1.4" />
        <circle cx="176" cy="152" r="6" fill="#00A0E0" fillOpacity="0.2" />
        <circle cx="176" cy="152" r="2.8" fill="#00A0E0" />
        <rect x="188" y="149" width="52" height="6" rx="3" className="fill-slate-400 dark:fill-white/40" />
      </g>
    </svg>
  );
};

/**
 * Act 04 Infographic: Central trust shield surrounded by orbiting quality pillars.
 */
export const WhyTechneyoInfographic: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 200"
      className="h-auto w-full max-w-[280px]"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="12"
        width="260"
        height="176"
        rx="16"
        className="fill-slate-100/90 stroke-slate-200 dark:fill-white/[0.04] dark:stroke-white/10"
        strokeWidth="1.5"
      />

      {/* Subtle Orbit Ring */}
      <motion.circle
        cx="140"
        cy="100"
        r="58"
        stroke="#00A0E0"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "140px 100px" }}
      />

      {/* Central Trust Shield */}
      <motion.g
        animate={reduced ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "140px 100px" }}
      >
        <path
          d="M140 62 L170 74 V100 C170 119 157 134 140 140 C123 134 110 119 110 100 V74 L140 62 Z"
          className="fill-white stroke-[#011B52] dark:fill-[#06122B] dark:stroke-[#00A0E0]"
          strokeWidth="2"
        />
        <path
          d="M128 100 L136 108 L153 91"
          stroke="#10B981"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Corner Pillar Pills */}
      <motion.g
        animate={reduced ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="24" y="30" width="76" height="24" rx="12" className="fill-white stroke-emerald-400/60 dark:fill-[#06122B]" strokeWidth="1.2" />
        <circle cx="37" cy="42" r="4" fill="#10B981" />
        <rect x="46" y="39" width="44" height="5" rx="2.5" className="fill-slate-400 dark:fill-white/45" />
      </motion.g>

      <motion.g
        animate={reduced ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <rect x="180" y="30" width="76" height="24" rx="12" className="fill-white stroke-[#FE6F17]/60 dark:fill-[#06122B]" strokeWidth="1.2" />
        <circle cx="193" cy="42" r="4" fill="#FE6F17" />
        <rect x="202" y="39" width="44" height="5" rx="2.5" className="fill-slate-400 dark:fill-white/45" />
      </motion.g>

      <motion.g
        animate={reduced ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <rect x="24" y="146" width="76" height="24" rx="12" className="fill-white stroke-[#00A0E0]/60 dark:fill-[#06122B]" strokeWidth="1.2" />
        <circle cx="37" cy="158" r="4" fill="#00A0E0" />
        <rect x="46" y="155" width="44" height="5" rx="2.5" className="fill-slate-400 dark:fill-white/45" />
      </motion.g>

      <motion.g
        animate={reduced ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
      >
        <rect x="180" y="146" width="76" height="24" rx="12" className="fill-white stroke-emerald-400/60 dark:fill-[#06122B]" strokeWidth="1.2" />
        <circle cx="193" cy="158" r="4" fill="#10B981" />
        <rect x="202" y="155" width="44" height="5" rx="2.5" className="fill-slate-400 dark:fill-white/45" />
      </motion.g>
    </svg>
  );
};
