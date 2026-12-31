import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, FileText, PenTool, Rocket, Video } from "lucide-react";

const steps = [
  {
    time: "Instant",
    title: "Brief Received",
    desc: "Automated confirmation & NDA protection.",
    icon: FileText,
    color: "#00A0E0",
  },
  {
    time: "Within 24h",
    title: "Scope & Architecture Call",
    desc: "15-min technical review with fixed milestones.",
    icon: Video,
    color: "#FE6F17",
  },
  {
    time: "Days 4–7",
    title: "Interactive UI Prototype",
    desc: "Approve design & motion before full build.",
    icon: PenTool,
    color: "#00A0E0",
  },
  {
    time: "Launch",
    title: "Production Delivery",
    desc: "99+ speed, clean Git repo & IP transfer.",
    icon: Rocket,
    color: "#10B981",
  },
];

export const OnboardingRoadmapInfographic: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm dark:border-white/10 dark:bg-[#06122B]/80 space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-3 dark:border-white/10">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
            What Happens Next
          </span>
          <h3 className="font-display text-base font-bold text-[#011B52] dark:text-white">
            24-Hour Onboarding Roadmap
          </h3>
        </div>
        <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400" />
      </div>

      <div className="relative space-y-3 pl-2">
        {/* Vertical Animated Line */}
        <div
          className="absolute left-[19px] top-3 bottom-3 w-[2px] bg-border dark:bg-white/10 overflow-hidden"
          aria-hidden="true"
        >
          {!prefersReducedMotion && (
            <motion.div
              className="w-full h-1/2 bg-gradient-to-b from-transparent via-[#00A0E0] to-transparent"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>

        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="relative flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-secondary/50 dark:hover:bg-white/[0.04]"
            >
              <div
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white shadow-sm dark:border-white/15 dark:bg-[#020817]"
                style={{ color: step.color }}
              >
                <Icon size={15} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-xs font-bold text-[#011B52] dark:text-white">
                    {step.title}
                  </p>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-mono font-semibold text-muted-foreground">
                    {step.time}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground dark:text-slate-400 mt-0.5">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
