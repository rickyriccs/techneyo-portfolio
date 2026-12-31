import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";

interface CaseStudyFlowInfographicProps {
  problem: string;
  solution: string;
  result: string;
}

export const CaseStudyFlowInfographic: React.FC<CaseStudyFlowInfographicProps> = ({
  problem,
  solution,
  result,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const nodes = [
    {
      step: "01",
      label: "The Challenge",
      text: problem,
      icon: AlertCircle,
      border: "border-rose-500/25",
      bg: "bg-rose-500/5",
      accent: "text-rose-700 dark:text-rose-300",
    },
    {
      step: "02",
      label: "Engineering Solution",
      text: solution,
      icon: Sparkles,
      border: "border-[#00A0E0]/30",
      bg: "bg-[#00A0E0]/5",
      accent: "text-[#0284C7] dark:text-cyan-300",
    },
    {
      step: "03",
      label: "Verified Result",
      text: result,
      icon: CheckCircle2,
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/5",
      accent: "text-emerald-700 dark:text-emerald-300",
    },
  ];

  return (
    <div className="relative">
      {/* Desktop Animated SVG Flow Connector */}
      <div
        className="hidden md:block absolute top-10 left-[16%] right-[16%] h-6 pointer-events-none z-0"
        aria-hidden="true"
      >
        <svg className="w-full h-full overflow-visible" viewBox="0 0 600 24" preserveAspectRatio="none">
          <path
            d="M 0 12 L 600 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-border dark:text-white/15"
            fill="none"
          />
          <motion.path
            d="M 0 12 L 600 12"
            stroke="url(#caseStudyFlowGrad)"
            strokeWidth="2.5"
            fill="none"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
          {!prefersReducedMotion && (
            <circle r="4" fill="#00A0E0">
              <animateMotion dur="3.6s" repeatCount="indefinite" path="M 0 12 L 600 12" />
            </circle>
          )}
          <defs>
            <linearGradient id="caseStudyFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="50%" stopColor="#00A0E0" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3 Animated Flow Cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl border ${node.border} ${node.bg} p-6 space-y-3 bg-card/80 backdrop-blur-sm shadow-sm`}
            >
              <div className="flex items-center justify-between">
                <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${node.accent}`}>
                  <Icon size={15} />
                  <span>{node.step}. {node.label}</span>
                </div>
              </div>
              <p className="text-sm text-foreground/90 dark:text-slate-200 leading-relaxed">
                {node.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
