import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { organizationSchema, graphSchema } from "@/lib/schema";
import { PortfolioBentoGrid } from "@/components/portfolio/PortfolioBentoGrid";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

const CaseStudies = () => {
  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="Case Studies & Selected Work | Techneyo Solutions"
        description="Explore verified web development, custom SaaS, mobile app, and API automation case studies built by Techneyo Solutions."
        canonical="/case-studies"
        schema={graphSchema(organizationSchema)}
      />

      {/* Page Header */}
      <section className="premium-hero relative pt-32 pb-8">
        <div className="premium-grid-bg" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
              <Layers size={13} className="text-[#00A0E0]" />
              <span>Verified Engineering & UI/UX</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#011B52] dark:text-white leading-tight">
              Case Studies &{" "}
              <span className="brand-gradient-text">Selected Work</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed">
              Filter by category and click any project card to inspect the challenge, architecture, stack, and measurable business outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full Filterable Bento Grid */}
      <PortfolioBentoGrid
        title="All Shipped Projects"
        subtitle="Managed live from our engineering catalog."
      />

      {/* Closing CTA */}
      <ClosingCtaSection />
    </div>
  );
};

export default CaseStudies;
