import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  PenTool,
  Code2,
  Rocket,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

interface PipelineStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  duration: string;
  icon: React.ElementType;
  accent: "cyan" | "orange" | "navy";
  summary: string;
  deliverables: string[];
  guarantee: string;
  stack: string[];
}

const stages: PipelineStage[] = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery & Architecture Audit",
    shortTitle: "Discovery",
    duration: "Days 1–3",
    icon: Compass,
    accent: "cyan",
    summary:
      "We map your product goals, audit UX friction, and lock a clear technical scope with zero hidden surprises.",
    deliverables: [
      "Competitor & UX friction audit",
      "Information architecture & sitemap",
      "Fixed milestone roadmap & timeline",
    ],
    guarantee: "100% clarity before a single pixel is designed",
    stack: ["User Flows", "UX Audit", "Core Web Vitals"],
  },
  {
    id: "design",
    step: "02",
    title: "UI/UX & Milestone Approval",
    shortTitle: "Design Sign-Off",
    duration: "Days 4–10",
    icon: PenTool,
    accent: "orange",
    summary:
      "You review interactive prototypes, typography, and motion concepts—and approve every screen before engineering begins.",
    deliverables: [
      "Interactive Figma wireframes & UI kit",
      "Custom infographics & micro-interaction specs",
      "Light & Dark theme contrast validation",
    ],
    guarantee: "Milestone-based design approval — zero guesswork",
    stack: ["Figma", "Design Tokens", "Motion Specs"],
  },
  {
    id: "engineering",
    step: "03",
    title: "Full-Stack Engineering & APIs",
    shortTitle: "Engineering",
    duration: "Days 11–24",
    icon: Code2,
    accent: "cyan",
    summary:
      "Clean, modular React/TypeScript, mobile apps, and scalable backend APIs engineered for sub-second speed.",
    deliverables: [
      "Responsive web or iOS/Android build",
      "Custom databases, auth & API integrations",
      "95+ Lighthouse performance optimization",
    ],
    guarantee: "Day-one IP ownership & clean repository handoff",
    stack: ["React 18", "TypeScript", "PostgreSQL", "REST / Webhooks"],
  },
  {
    id: "scale",
    step: "04",
    title: "Launch, QA & Reliability",
    shortTitle: "Launch & Scale",
    duration: "Day 25+",
    icon: Rocket,
    accent: "navy",
    summary:
      "Zero-downtime deployment with automated monitoring, security hardening, and ongoing engineering support.",
    deliverables: [
      "Edge CDN deployment & SSL security",
      "Real-time telemetry & error monitoring",
      "Clean documentation & team handoff",
    ],
    guarantee: "30-day post-launch priority support included",
    stack: ["Edge CDN", "CI/CD", "99.99% Uptime"],
  },
];

export const DeliveryPipelineInfographic: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Highlight Milestone Approval by default
  const activeStage = stages[activeIndex];

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300 mb-4">
            <ShieldCheck size={14} className="text-[#00A0E0]" />
            <span>Transparent Execution</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#011B52] dark:text-white">
            How We Ship Award-Grade Products{" "}
            <span className="brand-gradient-text">Without Surprises</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground dark:text-slate-300">
            Every project follows a milestone-verified pipeline. Click any stage below to inspect deliverables and client guarantees.
          </p>
        </div>

        {/* Interactive Pipeline Nodes + Animated SVG Connector */}
        <div className="relative mb-10">
          {/* Desktop Animated SVG Connector Line */}
          <div
            className="hidden md:block absolute top-10 left-[12%] right-[12%] h-8 pointer-events-none"
            aria-hidden="true"
          >
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 800 32"
              preserveAspectRatio="none"
            >
              {/* Base Track */}
              <path
                d="M 0 16 L 800 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="text-border dark:text-white/15"
                fill="none"
              />
              {/* Animated Progress Path */}
              <motion.path
                d="M 0 16 L 800 16"
                stroke="url(#pipelineGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: (activeIndex + 0.05) / (stages.length - 1 + 0.05) }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="pipelineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00A0E0" />
                  <stop offset="50%" stopColor="#FE6F17" />
                  <stop offset="100%" stopColor="#011B52" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* 4 Stage Selector Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 relative z-10">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-center text-center rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-[#FE6F17]/50 bg-white shadow-lg shadow-orange-500/10 dark:border-[#FE6F17]/60 dark:bg-[#0B1E45]/90"
                      : "border-border bg-card/80 hover:border-[#00A0E0]/40 hover:bg-card dark:border-white/10 dark:bg-[#06122B]/70 dark:hover:border-cyan-400/30"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="pipelineActiveGlow"
                      className="absolute inset-0 rounded-2xl ring-2 ring-[#FE6F17]/25 pointer-events-none"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}

                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
                      isActive
                        ? "border-[#FE6F17]/40 bg-[#FE6F17] text-white shadow-md shadow-orange-500/25"
                        : isCompleted
                        ? "border-[#00A0E0]/40 bg-[#00A0E0]/15 text-[#0284C7] dark:text-cyan-300"
                        : "border-border bg-secondary text-muted-foreground dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-background text-[10px] font-mono font-bold text-foreground dark:border-white/20 dark:bg-[#020817] dark:text-white">
                      {stage.step}
                    </span>
                  </div>

                  <span className="mt-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground dark:text-slate-400">
                    {stage.duration}
                  </span>
                  <h3 className="mt-1 font-display text-sm sm:text-base font-bold text-[#011B52] dark:text-white">
                    {stage.shortTitle}
                  </h3>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/5 dark:border-white/12 dark:bg-[#06122B]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#011B52] px-3 py-1 text-xs font-mono font-bold text-white dark:bg-[#00A0E0]/20 dark:text-cyan-300">
                    STAGE {activeStage.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground dark:text-slate-400">
                    <Clock size={13} className="text-[#FE6F17]" />
                    {activeStage.duration}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#011B52] dark:text-white">
                  {activeStage.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed">
                  {activeStage.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeStage.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-secondary/70 px-2.5 py-1 text-xs font-mono font-medium text-foreground/85 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-border bg-slate-50/90 p-5 dark:border-white/10 dark:bg-[#020817]/60 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
                  Key Deliverables
                </p>
                <ul className="space-y-2.5">
                  {activeStage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground dark:text-slate-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border pt-3 dark:border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck size={15} className="shrink-0" />
                    <span>{activeStage.guarantee}</span>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#FE6F17] hover:underline"
                  >
                    <span>Start</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
