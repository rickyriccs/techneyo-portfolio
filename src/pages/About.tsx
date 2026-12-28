import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { pageDescriptions } from "@/lib/business-info";
import { organizationSchema } from "@/lib/schema";
import { DeliveryPipelineInfographic } from "@/components/infographics/DeliveryPipelineInfographic";
import { TechStackMarquee } from "@/components/hero/TechStackMarquee";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { MagneticButton } from "@/components/ui/MagneticButton";

const studioMetrics = [
  { value: "50+", label: "Products Shipped" },
  { value: "99/100", label: "Avg. Speed Score" },
  { value: "96%", label: "Client Retention" },
  { value: "100%", label: "IP Ownership" },
];

const principles = [
  {
    step: "01",
    icon: Compass,
    title: "Milestone Design Sign-Off",
    desc: "We never ask you to trust a black box. You review interactive wireframes, typography, and motion specs before full-stack engineering begins.",
    highlights: ["Interactive Figma prototypes", "Light & Dark contrast checks"],
  },
  {
    step: "02",
    icon: Zap,
    title: "Sub-Second Engineering",
    desc: "Every website, SaaS dashboard, and mobile app is engineered for 95+ Core Web Vitals, clean modular architecture, and zero layout clutter.",
    highlights: ["GPU-composited animations", "Mobile-first responsive parity"],
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Transparent Code & Support",
    desc: "You get clean Git repositories, plain-English communication, and day-one intellectual property ownership with ongoing post-launch care.",
    highlights: ["100% Day-One IP transfer", "Dedicated post-launch support"],
  },
];

const About = () => {
  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="About Techneyo Solutions | Web Development & Software Studio"
        description={pageDescriptions.about}
        canonicalPath="/about"
        schema={organizationSchema}
      />

      {/* 1. CLEAN SWISS-TECH HERO */}
      <section className="premium-hero relative pt-32 pb-12 sm:pt-36 sm:pb-16">
        <div className="premium-grid-bg" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
              <Sparkles size={13} className="text-[#FE6F17]" />
              <span>About Techneyo Solutions</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#011B52] dark:text-white leading-[1.08]">
              An Engineering & Design Studio Built on{" "}
              <span className="brand-gradient-text">Clarity and Craft</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed max-w-2xl">
              We founded Techneyo to replace cluttered, slow websites and opaque agency timelines with crisp interactive interfaces, custom web software, and milestone-verified delivery.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/portfolio">
                <MagneticButton variant="primary" className="px-6 py-3.5 text-sm font-bold shadow-brand-orange">
                  <span>Explore Case Studies</span>
                  <ArrowRight size={15} />
                </MagneticButton>
              </Link>
              <Link
                to="/contact"
                className="btn-brand-secondary rounded-xl px-5 py-3.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <Calendar size={15} className="text-[#00A0E0]" />
                <span>Book Discovery Call</span>
              </Link>
            </div>
          </motion.div>

          {/* Verified Metrics Bar */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-border bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#06122B]/75">
            {studioMetrics.map((m) => (
              <div key={m.label} className="text-center px-2 py-1">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#011B52] dark:text-white">
                  {m.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <TechStackMarquee />
        </div>
      </section>

      {/* 2. STUDIO PRINCIPLES */}
      <section className="py-16 sm:py-24 border-y border-border bg-slate-50/60 dark:border-white/10 dark:bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
              <Code2 size={13} />
              <span>How We Operate</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#011B52] dark:text-white">
              Three Standards We Never Compromise
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300">
              Clients stay with us because every design decision and line of code is visible, testable, and built for long-term scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-sm transition-all hover:border-[#00A0E0]/45 hover:shadow-lg dark:border-white/10 dark:bg-[#06122B]/80"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00A0E0]/25 bg-[#00A0E0]/10 text-[#0284C7] dark:text-cyan-300">
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-xs font-bold text-muted-foreground">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#011B52] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border dark:border-white/10 space-y-2">
                    {item.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-center gap-2 text-xs font-medium text-foreground/85 dark:text-slate-200"
                      >
                        <CheckCircle2 size={14} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE DELIVERY PIPELINE */}
      <DeliveryPipelineInfographic />

      {/* 4. CLOSING CTA */}
      <ClosingCtaSection />
    </div>
  );
};

export default About;
