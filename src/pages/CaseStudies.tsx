import { motion } from "framer-motion";
import PageMeta from "@/components/PageMeta";
import { organizationSchema, graphSchema } from "@/lib/schema";
import { PortfolioBentoGrid } from "@/components/portfolio/PortfolioBentoGrid";
import { ImpactComparisonInfographic } from "@/components/infographics/ImpactComparisonInfographic";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

const CaseStudies = () => {
  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="Portfolio & Case Studies | Techneyo Solutions"
        description="Explore verified web development, custom SaaS, mobile app, and API automation case studies built by Techneyo Solutions."
        canonical="/portfolio"
        schema={graphSchema(organizationSchema)}
      />

      {/* Page Header */}
      <section className="premium-hero relative pt-32 pb-8">
        <HeroBackgroundMotion />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-4"
          >
            <span className="editorial-kicker">01 / Portfolio &amp; Case Studies</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#011B52] dark:text-white leading-tight">
              Case Studies &amp;{" "}
              <span className="italic font-normal text-[#FE6F17]">Selected Work.</span>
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

      {/* Before / After Impact Infographic */}
      <ImpactComparisonInfographic />

      {/* Closing CTA */}
      <ClosingCtaSection />
    </div>
  );
};

export default CaseStudies;
