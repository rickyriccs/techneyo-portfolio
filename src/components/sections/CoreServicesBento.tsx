import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Globe2,
  LayoutDashboard,
  Smartphone,
  Workflow,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Zap,
} from "lucide-react";

export const CoreServicesBento: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
            <Sparkles size={13} className="text-[#00A0E0]" />
            <span>Core Design & Engineering</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#011B52] dark:text-white">
            4 Pillars Built to{" "}
            <span className="brand-gradient-text">Win & Retain Customers</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300">
            Every engagement starts with clean UI/UX architecture and milestone sign-offs—no generic templates, no hidden bloat.
          </p>
        </div>

        {/* 4 Core Services Interactive Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {/* 1. High-Converting Websites & UI/UX */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="group flex flex-col justify-between rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-sm transition-all hover:border-[#00A0E0]/50 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-[#06122B]/80"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3 py-1 text-xs font-bold text-[#0284C7] dark:text-cyan-300">
                  <Globe2 size={14} />
                  01 • Websites & UI/UX
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  <Zap size={12} /> 99+ Speed
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#011B52] dark:text-white">
                Custom Websites & Interactive UI/UX
              </h3>
              <p className="mt-2 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                Award-grade Swiss-Tech interfaces engineered for sub-second speed, crisp visual hierarchy, and seamless desktop-to-mobile UX.
              </p>

              {/* Mini Visual UI Preview */}
              <div className="mt-5 rounded-2xl border border-border bg-slate-50 p-4 dark:border-white/10 dark:bg-[#020817]/70">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="ml-2 h-2 w-24 rounded-full bg-slate-200 dark:bg-white/10" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 rounded-xl border border-border bg-white p-3 dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="h-2 w-16 rounded bg-[#00A0E0]/40 mb-2" />
                    <div className="h-2.5 w-3/4 rounded bg-[#011B52]/80 dark:bg-white/80 mb-1.5" />
                    <div className="h-2 w-1/2 rounded bg-slate-200 dark:bg-white/15" />
                  </div>
                  <div className="rounded-xl border border-[#FE6F17]/30 bg-[#FE6F17]/10 p-3 flex flex-col justify-center items-center text-center">
                    <span className="font-mono text-sm font-bold text-[#EA580C] dark:text-orange-300">
                      0.7s
                    </span>
                    <span className="text-[10px] text-muted-foreground dark:text-slate-300">LCP Load</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-bold">
              <Link
                to="/portfolio"
                className="text-[#0284C7] hover:underline dark:text-cyan-300 inline-flex items-center gap-1"
              >
                See Case Study <ArrowUpRight size={13} />
              </Link>
              <Link
                to="/contact?service=Website+UI+UX"
                className="text-[#FE6F17] hover:underline inline-flex items-center gap-1"
              >
                Get Quote <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* 2. Custom Web Apps, Dashboards & CRM */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="group flex flex-col justify-between rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-sm transition-all hover:border-[#00A0E0]/50 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-[#06122B]/80"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FE6F17]/30 bg-[#FE6F17]/10 px-3 py-1 text-xs font-bold text-[#EA580C] dark:text-orange-300">
                  <LayoutDashboard size={14} />
                  02 • Web Apps & CRM
                </span>
                <span className="text-xs font-mono font-semibold text-muted-foreground dark:text-slate-400">
                  Role-Based Auth
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#011B52] dark:text-white">
                Custom Web Apps, SaaS & Internal Tools
              </h3>
              <p className="mt-2 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                Replace messy spreadsheets with tailored SaaS portals, client dashboards, and operations software built around your exact workflow.
              </p>

              {/* Mini Dashboard Bar Visual */}
              <div className="mt-5 rounded-2xl border border-border bg-slate-50 p-4 dark:border-white/10 dark:bg-[#020817]/70">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground dark:text-slate-400 mb-3">
                  <span>System Throughput</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">99.99% Uptime</span>
                </div>
                <div className="flex items-end gap-2 h-14">
                  {[42, 58, 50, 74, 68, 92, 100].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-md transition-all duration-300 ${
                        i >= 5
                          ? "bg-[#00A0E0] group-hover:bg-[#FE6F17]"
                          : "bg-[#011B52]/20 dark:bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-bold">
              <Link
                to="/portfolio"
                className="text-[#0284C7] hover:underline dark:text-cyan-300 inline-flex items-center gap-1"
              >
                See Case Study <ArrowUpRight size={13} />
              </Link>
              <Link
                to="/contact?service=Custom+Web+App+CRM"
                className="text-[#FE6F17] hover:underline inline-flex items-center gap-1"
              >
                Get Quote <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* 3. Mobile App Development */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="group flex flex-col justify-between rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-sm transition-all hover:border-[#00A0E0]/50 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-[#06122B]/80"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#011B52]/20 bg-[#011B52]/5 px-3 py-1 text-xs font-bold text-[#011B52] dark:border-white/20 dark:bg-white/10 dark:text-white">
                  <Smartphone size={14} />
                  03 • Mobile Apps
                </span>
                <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  iOS & Android
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#011B52] dark:text-white">
                Mobile App Development (iOS & Android)
              </h3>
              <p className="mt-2 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                Smooth 60 FPS mobile apps with push notifications, live booking, and UPI/Stripe checkout designed for daily customer retention.
              </p>

              {/* Mini Mobile Frame Preview */}
              <div className="mt-5 rounded-2xl border border-border bg-slate-50 p-4 dark:border-white/10 dark:bg-[#020817]/70 flex items-center gap-4">
                <div className="w-16 shrink-0 rounded-xl border-2 border-[#011B52]/25 bg-white p-2 text-center shadow-sm dark:border-white/20 dark:bg-[#06122B]">
                  <div className="mx-auto mb-1.5 h-1 w-5 rounded-full bg-slate-300 dark:bg-white/20" />
                  <div className="h-6 rounded bg-[#00A0E0]/15 flex items-center justify-center font-mono text-[10px] font-bold text-[#0284C7] dark:text-cyan-300">
                    4.8★
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded bg-slate-200 dark:bg-white/15" />
                </div>
                <div className="space-y-1.5 text-xs">
                  <p className="font-semibold text-[#011B52] dark:text-white">
                    Native-Feel Cross-Platform UX
                  </p>
                  <p className="text-muted-foreground dark:text-slate-400">
                    Offline-ready, Razorpay/Stripe payments, and live GPS tracking.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-bold">
              <Link
                to="/portfolio"
                className="text-[#0284C7] hover:underline dark:text-cyan-300 inline-flex items-center gap-1"
              >
                See Case Study <ArrowUpRight size={13} />
              </Link>
              <Link
                to="/contact?service=Mobile+App"
                className="text-[#FE6F17] hover:underline inline-flex items-center gap-1"
              >
                Get Quote <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>

          {/* 4. API Integrations & AI Workflow Software */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="group flex flex-col justify-between rounded-3xl border border-border bg-white p-6 sm:p-7 shadow-sm transition-all hover:border-[#00A0E0]/50 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-[#06122B]/80"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <Workflow size={14} />
                  04 • APIs & AI Software
                </span>
                <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  Real-Time Sync
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#011B52] dark:text-white">
                API Integrations & AI Workflow Software
              </h3>
              <p className="mt-2 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                Connect payment gateways, ERPs, databases, and intelligent AI document/support assistants into one reliable software backbone.
              </p>

              {/* Mini Animated Flow Strip */}
              <div className="mt-5 rounded-2xl border border-border bg-slate-50 p-4 dark:border-white/10 dark:bg-[#020817]/70">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="rounded-lg border border-border bg-white px-2.5 py-1.5 font-semibold text-[#011B52] dark:border-white/10 dark:bg-white/[0.06] dark:text-white">
                    App Event
                  </span>
                  <span className="h-0.5 flex-1 bg-gradient-to-r from-[#00A0E0] to-emerald-500" />
                  <span className="rounded-lg border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-2.5 py-1.5 font-semibold text-[#0284C7] dark:text-cyan-300">
                    AI / API Layer
                  </span>
                  <span className="h-0.5 flex-1 bg-gradient-to-r from-emerald-500 to-[#FE6F17]" />
                  <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 size={12} /> Synced
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-bold">
              <Link
                to="/portfolio"
                className="text-[#0284C7] hover:underline dark:text-cyan-300 inline-flex items-center gap-1"
              >
                See Case Study <ArrowUpRight size={13} />
              </Link>
              <Link
                to="/contact?service=API+Workflow+Software"
                className="text-[#FE6F17] hover:underline inline-flex items-center gap-1"
              >
                Get Quote <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
