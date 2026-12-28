import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Gauge, ArrowUpRight, AlertCircle, CheckCircle2 } from "lucide-react";

type MetricView = "retention" | "speed";

const retentionData = [
  { month: "Month 1", legacy: 28, techneyo: 52 },
  { month: "Month 2", legacy: 30, techneyo: 61 },
  { month: "Month 3", legacy: 29, techneyo: 68 },
  { month: "Month 4", legacy: 31, techneyo: 74 },
  { month: "Month 5", legacy: 30, techneyo: 79 },
  { month: "Month 6", legacy: 31, techneyo: 84 },
];

const speedData = [
  { month: "Month 1", legacy: 32, techneyo: 88 },
  { month: "Month 2", legacy: 34, techneyo: 94 },
  { month: "Month 3", legacy: 31, techneyo: 97 },
  { month: "Month 4", legacy: 35, techneyo: 98 },
  { month: "Month 5", legacy: 33, techneyo: 99 },
  { month: "Month 6", legacy: 34, techneyo: 99 },
];

const comparisonRows = [
  {
    metric: "First-Impression Load Time",
    before: "4.8s sluggish",
    after: "0.7s instant",
    delta: "6.8x faster",
  },
  {
    metric: "Visitor Bounce Rate",
    before: "68% drop-off",
    after: "24% bounce",
    delta: "-44% bounce",
  },
  {
    metric: "Design & Trust Perception",
    before: "Cluttered / generic",
    after: "Swiss-Tech Interactive",
    delta: "Higher retention",
  },
  {
    metric: "Codebase & Design System",
    before: "Fragile / unorganized",
    after: "Modular Swiss-Tech",
    delta: "100% Milestone Sign-off",
  },
];

export const ImpactComparisonInfographic: React.FC = () => {
  const [view, setView] = useState<MetricView>("retention");
  const chartData = view === "retention" ? retentionData : speedData;

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Before / After Comparison Table */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FE6F17]/30 bg-[#FE6F17]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-orange-300">
              <TrendingUp size={13} className="text-[#FE6F17]" />
              <span>Measurable Business Impact</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#011B52] dark:text-white leading-tight">
              Why Redesigning With Techneyo{" "}
              <span className="brand-gradient-cyan">Pays for Itself</span>
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed">
              Messy layouts and slow pages silently cost you design and engineering contracts. Here is what changes when we rebuild your digital presence.
            </p>

            <div className="space-y-3">
              {comparisonRows.map((row, index) => (
                <motion.div
                  key={row.metric}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.06, duration: 0.35 }}
                  className="rounded-2xl border border-border bg-white p-4 shadow-sm transition-all hover:border-[#00A0E0]/40 hover:shadow-md dark:border-white/10 dark:bg-[#06122B]/80"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#011B52] dark:text-white">
                      {row.metric}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <ArrowUpRight size={12} />
                      {row.delta}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 rounded-lg bg-rose-500/5 px-2.5 py-1.5 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                      <AlertCircle size={13} className="shrink-0" />
                      <span className="truncate">{row.before}</span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 size={13} className="shrink-0" />
                      <span className="truncate">{row.after}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Recharts Comparison Graph */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-white p-5 sm:p-7 shadow-xl shadow-slate-900/5 dark:border-white/12 dark:bg-[#06122B]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4 mb-6 dark:border-white/10">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground dark:text-slate-400">
                    6-Month Benchmark Comparison
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#011B52] dark:text-white mt-0.5">
                    {view === "retention"
                      ? "User Retention & Session Engagement (%)"
                      : "Lighthouse Performance & Speed Score"}
                  </h3>
                </div>

                {/* Chart View Switcher */}
                <div className="inline-flex rounded-xl border border-border bg-secondary/60 p-1 dark:border-white/10 dark:bg-[#020817]/70">
                  <button
                    type="button"
                    onClick={() => setView("retention")}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      view === "retention"
                        ? "bg-white text-[#011B52] shadow-sm dark:bg-[#00A0E0]/20 dark:text-cyan-200"
                        : "text-muted-foreground hover:text-foreground dark:text-slate-400"
                    }`}
                  >
                    <TrendingUp size={13} />
                    <span>Retention</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("speed")}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      view === "speed"
                        ? "bg-white text-[#011B52] shadow-sm dark:bg-[#00A0E0]/20 dark:text-cyan-200"
                        : "text-muted-foreground hover:text-foreground dark:text-slate-400"
                    }`}
                  >
                    <Gauge size={13} />
                    <span>Speed Score</span>
                  </button>
                </div>
              </div>

              <div className="h-[280px] sm:h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <defs>
                      <linearGradient id="techneyoFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00A0E0" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="#00A0E0" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="legacyFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#94A3B8" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12, fill: "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "#64748B" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid rgba(0, 160, 224, 0.3)",
                        backgroundColor: "rgba(255, 255, 255, 0.96)",
                        color: "#011B52",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="legacy"
                      name="Legacy / Cluttered Site"
                      stroke="#94A3B8"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      fillOpacity={1}
                      fill="url(#legacyFill)"
                    />
                    <Area
                      type="monotone"
                      dataKey="techneyo"
                      name="Techneyo Revamp"
                      stroke="#00A0E0"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#techneyoFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs dark:border-white/10">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#011B52] dark:text-cyan-300">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00A0E0]" />
                    Techneyo Revamp
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground dark:text-slate-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                    Legacy / Unorganized Site
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground dark:text-slate-400">
                  Average client benchmark
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
