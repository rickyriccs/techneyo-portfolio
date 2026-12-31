import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useReducedMotion } from "framer-motion";
import PageMeta from "@/components/PageMeta";
import { organizationSchema, graphSchema } from "@/lib/schema";
import ClientsSection from "@/components/ClientsSection";
import { HeroShowcase } from "@/components/hero/HeroShowcase";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import { TechStackMarquee } from "@/components/hero/TechStackMarquee";
import { PortfolioBentoGrid } from "@/components/portfolio/PortfolioBentoGrid";
import { CoreServicesBento } from "@/components/sections/CoreServicesBento";
import { DeliveryPipelineInfographic } from "@/components/infographics/DeliveryPipelineInfographic";
import { ImpactComparisonInfographic } from "@/components/infographics/ImpactComparisonInfographic";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  ArrowRight,
  Calendar,
} from "lucide-react";

const proofMetrics = [
  { target: 50, suffix: "+", label: "Products Shipped" },
  { target: 99, suffix: "/100", label: "Avg. Speed Score" },
  { target: 96, suffix: "%", label: "Client Retention" },
  { target: 100, suffix: "%", label: "Milestone Sign-Off" },
];

const CountUpNumber = ({ target, suffix }: { target: number; suffix: string }) => {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [target, prefersReducedMotion]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

const Index = () => {
  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="Web Development & Custom Software Studio | Techneyo Solutions"
        description="Techneyo Solutions designs and engineers high-speed websites, custom web applications, SaaS dashboards, mobile apps, and API workflow software."
        canonical="/"
        schema={graphSchema(organizationSchema)}
      />

      {/* 1. HERO + LIVE PROOF BAR */}
      <section className="premium-hero relative pt-28 pb-16 sm:pt-36 sm:pb-24">
        <HeroBackgroundMotion />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Outcome Hook */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="editorial-kicker">
                00 / Design &amp; Engineering Practice
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-[-0.03em] text-[#011B52] dark:text-white leading-[1.04]">
                Websites &amp; Custom Software Built for{" "}
                <span className="italic font-normal text-[#FE6F17]">Speed, Trust &amp; Scale.</span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed max-w-lg">
                We design and engineer interactive web platforms, bespoke SaaS dashboards, and mobile apps—with milestone sign-offs at every stage.
              </p>

              {/* Clean 2-Action CTA Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/portfolio">
                  <MagneticButton
                    variant="primary"
                    className="px-6 py-3.5 text-sm font-bold shadow-brand-orange"
                  >
                    <span>View Our Work</span>
                    <ArrowRight size={16} />
                  </MagneticButton>
                </Link>

                <Link
                  to="/contact"
                  className="btn-brand-secondary rounded-xl px-5 py-3.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <Calendar size={16} className="text-[#00A0E0]" />
                  <span>Book a Call</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Interactive Live Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <HeroShowcase />
            </motion.div>
          </div>

          {/* Live Proof Bar */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-border py-7 dark:border-white/10">
            {proofMetrics.map((metric) => (
              <div
                key={metric.label}
                className="group flex flex-col justify-center px-2"
              >
                <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#011B52] group-hover:text-[#FE6F17] transition-colors dark:text-white dark:group-hover:text-[#FE6F17]">
                  <CountUpNumber target={metric.target} suffix={metric.suffix} />
                </span>
                <span className="mt-1 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-muted-foreground dark:text-slate-400">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Tech Stack Logo Marquee (Right to Left) */}
          <TechStackMarquee />
        </div>
      </section>

      {/* 2. FEATURED PORTFOLIO SHOWCASE (BENTO + CASE-STUDY DRAWER) */}
      <PortfolioBentoGrid featuredOnly />

      {/* 3. CORE SERVICES INTERACTIVE BENTO (4 PILLARS + GROWTH ADD-ON) */}
      <CoreServicesBento />

      {/* 4. INTERACTIVE DELIVERY PIPELINE INFOGRAPHIC */}
      <DeliveryPipelineInfographic />

      {/* 5. WHY CLIENTS STAY (BEFORE/AFTER ROI) & VERIFIED CLIENTS */}
      <ImpactComparisonInfographic />
      <ClientsSection />

      {/* 6. SINGLE HIGH-IMPACT CONVERSION CTA */}
      <ClosingCtaSection />
    </div>
  );
};

export default Index;
