import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Code2,
  Cpu,
  Globe2,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { pageDescriptions } from "@/lib/business-info";
import { organizationSchema } from "@/lib/schema";
import { servicePages, servicePath } from "@/lib/seo-content";
import { CoreServicesBento } from "@/components/sections/CoreServicesBento";
import { DeliveryPipelineInfographic } from "@/components/infographics/DeliveryPipelineInfographic";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { MagneticButton } from "@/components/ui/MagneticButton";

type ServiceFilter = "All" | "Web & UI/UX" | "Software & CRM" | "AI & Automation" | "Growth Add-Ons";

const filterTabs: ServiceFilter[] = [
  "All",
  "Web & UI/UX",
  "Software & CRM",
  "AI & Automation",
  "Growth Add-Ons",
];

const categorizeService = (slug: string): Exclude<ServiceFilter, "All"> => {
  if (slug.includes("website")) return "Web & UI/UX";
  if (slug.includes("crm") || slug.includes("dashboard") || slug.includes("software")) {
    return "Software & CRM";
  }
  if (slug.includes("automation") || slug.includes("chatgpt")) return "AI & Automation";
  return "Growth Add-Ons";
};

const iconForCategory = (cat: Exclude<ServiceFilter, "All">) => {
  switch (cat) {
    case "Web & UI/UX":
      return Globe2;
    case "Software & CRM":
      return Cpu;
    case "AI & Automation":
      return Code2;
    default:
      return TrendingUp;
  }
};

const faqs = [
  {
    q: "How do you prevent design surprises or rework?",
    a: "Every project includes a dedicated Milestone Design Sign-Off stage. You review interactive wireframes, visual prototypes, and motion specs before full-stack engineering begins.",
  },
  {
    q: "Do I own 100% of the source code and design assets?",
    a: "Yes. You receive full day-one intellectual property ownership, clean Git repository access, and complete Figma/design token handoff.",
  },
  {
    q: "What tech stack do you build with?",
    a: "We specialize in React, Next.js, TypeScript, Tailwind CSS, Flutter for iOS & Android, and Node.js, Laravel, Yii, PostgreSQL, and MySQL backends.",
  },
  {
    q: "How fast can we launch a website or MVP?",
    a: "Focused marketing websites ship in 10–18 days. Custom SaaS dashboards, CRMs, and mobile apps typically launch in 3–5 weeks with weekly milestone demos.",
  },
];

const Services = () => {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredServices =
    activeFilter === "All"
      ? servicePages
      : servicePages.filter((s) => categorizeService(s.slug) === activeFilter);

  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="Services | Web Development, Custom Software & Mobile Apps | Techneyo"
        description={pageDescriptions.services}
        keywords="web development, custom software development, UI/UX design, SaaS dashboards, mobile apps, API integrations"
        canonicalPath="/services"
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
              <span>Design & Engineering Capabilities</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#011B52] dark:text-white leading-[1.08]">
              Websites, Custom Software &{" "}
              <span className="brand-gradient-text">Scalable Systems</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed max-w-2xl">
              From sub-second web platforms and bespoke SaaS dashboards to mobile apps and API integrations—engineered with milestone design approvals.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/contact">
                <MagneticButton variant="primary" className="px-6 py-3.5 text-sm font-bold shadow-brand-orange">
                  <Calendar size={15} />
                  <span>Book Discovery Call</span>
                </MagneticButton>
              </Link>
              <Link
                to="/portfolio"
                className="btn-brand-secondary rounded-xl px-5 py-3.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>View Case Studies</span>
                <ArrowRight size={15} className="text-[#00A0E0]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE 4 ENGINEERING & DESIGN PILLARS */}
      <CoreServicesBento />

      {/* 3. FILTERABLE FULL SERVICE CATALOG */}
      <section className="relative py-16 sm:py-24 border-y border-border bg-slate-50/60 dark:border-white/10 dark:bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
                <Layers size={13} />
                <span>Specialized Solutions</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#011B52] dark:text-white">
                Explore Every Service Track
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300">
                Select a discipline to inspect dedicated deliverables, architecture, and timelines.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-white p-1.5 shadow-sm dark:border-white/10 dark:bg-[#06122B]">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "text-[#011B52] dark:text-white"
                        : "text-muted-foreground hover:text-foreground dark:text-slate-400"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="servicesFilterPill"
                        className="absolute inset-0 rounded-xl bg-[#00A0E0]/10 border border-[#00A0E0]/30 dark:bg-cyan-500/20 dark:border-cyan-400/40"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((service, idx) => {
              const cat = categorizeService(service.slug);
              const Icon = iconForCategory(cat);
              return (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-[#00A0E0]/45 hover:shadow-lg dark:border-white/10 dark:bg-[#06122B]/80"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00A0E0]/25 bg-[#00A0E0]/10 text-[#0284C7] dark:text-cyan-300">
                        <Icon size={18} />
                      </div>
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground dark:bg-white/[0.06]">
                        {cat}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#011B52] group-hover:text-[#00A0E0] transition-colors dark:text-white dark:group-hover:text-cyan-300">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {service.summary || service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between text-xs font-bold">
                    <Link
                      to={servicePath(service.slug)}
                      className="inline-flex items-center gap-1 text-[#0284C7] hover:underline dark:text-cyan-300"
                    >
                      <span>View Details</span>
                      <ArrowUpRight size={13} />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="text-[#FE6F17] hover:underline"
                    >
                      Get Quote →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE DELIVERY PIPELINE */}
      <DeliveryPipelineInfographic />

      {/* 5. INTERACTIVE ACCORDION FAQS */}
      <section className="py-16 sm:py-20 border-t border-border dark:border-white/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
              Clear Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#011B52] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm dark:border-white/10 dark:bg-[#06122B]/80"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#011B52] dark:text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FE6F17]" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <ClosingCtaSection />
    </div>
  );
};

export default Services;
