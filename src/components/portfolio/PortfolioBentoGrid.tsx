import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, TrendingUp, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  portfolioCaseStudies,
  fetchCaseStudies,
  projectCategories,
  ProjectCategory,
  CaseStudyItem,
} from "@/lib/portfolio-data";
import { CaseStudyDrawer } from "./CaseStudyDrawer";

interface PortfolioBentoGridProps {
  featuredOnly?: boolean;
  maxItems?: number;
  title?: string;
  subtitle?: string;
  onBuildSimilar?: (tag: string) => void;
}

export const PortfolioBentoGrid: React.FC<PortfolioBentoGridProps> = ({
  featuredOnly = false,
  maxItems = 4,
  title = "Selected Work That Wins Client Trust",
  subtitle = "Click any project to inspect the challenge, visual architecture, and verified business results.",
  onBuildSimilar,
}) => {
  const navigate = useNavigate();
  const [items, setItems] = useState<CaseStudyItem[]>(() =>
    featuredOnly ? portfolioCaseStudies.filter((p) => p.featured).slice(0, maxItems) : portfolioCaseStudies
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All Solutions");
  const [selectedProject, setSelectedProject] = useState<CaseStudyItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchCaseStudies({ featuredOnly }).then((data) => {
      if (!mounted) return;
      setItems(featuredOnly ? data.slice(0, maxItems) : data);
    });
    return () => {
      mounted = false;
    };
  }, [featuredOnly, maxItems]);

  const filteredProjects =
    featuredOnly || activeCategory === "All Solutions"
      ? items
      : items.filter((p) => p.category === activeCategory);

  const handleOpenProject = (project: CaseStudyItem) => {
    if (onBuildSimilar) {
      setSelectedProject(project);
      setDrawerOpen(true);
      return;
    }
    navigate(`/case-studies/${project.id}`);
  };

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300">
              <Layers size={13} className="text-[#00A0E0]" />
              <span>Portfolio & Case Studies</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#011B52] dark:text-white">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300">
              {subtitle}
            </p>
          </div>

          {/* Animated Category Filter Pills (shown on dedicated Case Studies / Portfolio pages) */}
          {!featuredOnly && (
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-secondary/50 p-1.5 dark:border-white/10 dark:bg-[#06122B]/80">
              {projectCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "text-[#011B52] dark:text-white"
                        : "text-muted-foreground hover:text-foreground dark:text-slate-400 dark:hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="fullPortfolioFilter"
                        className="absolute inset-0 rounded-xl bg-white border border-[#00A0E0]/35 shadow-sm dark:bg-[#00A0E0]/20 dark:border-cyan-400/40"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          )}

          {featuredOnly && (
            <Link
              to="/case-studies"
              className="btn-brand-secondary inline-flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
            >
              <span>View All Case Studies</span>
              <ArrowUpRight size={14} className="text-[#FE6F17]" />
            </Link>
          )}
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          className={`grid grid-cols-1 gap-5 ${
            featuredOnly ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filteredProjects.map((project, idx) => {
            const accentBadge =
              project.accent === "orange"
                ? "border-[#FE6F17]/30 bg-[#FE6F17]/10 text-[#EA580C] dark:text-orange-300"
                : project.accent === "navy"
                ? "border-[#011B52]/20 bg-[#011B52]/5 text-[#011B52] dark:border-white/20 dark:bg-white/10 dark:text-white"
                : "border-[#00A0E0]/30 bg-[#00A0E0]/10 text-[#0284C7] dark:text-cyan-300";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                onClick={() => handleOpenProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenProject(project);
                  }
                }}
                className="group relative flex flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#00A0E0]/50 hover:shadow-xl hover:shadow-slate-900/5 cursor-pointer dark:border-white/10 dark:bg-[#06122B]/80 dark:hover:border-cyan-400/40"
              >
                {/* Top Row: Tag + Hero Metric */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className={`rounded-full border px-3 py-1 text-[11px] font-bold ${accentBadge}`}>
                      {project.tag}
                    </span>

                    <div className="text-right">
                      <p className="font-mono text-xl sm:text-2xl font-bold text-[#011B52] dark:text-white">
                        {project.heroMetric}
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground dark:text-slate-400">
                        {project.heroMetricLabel}
                      </p>
                    </div>
                  </div>

                  {/* Visual UI Mockup Preview */}
                  {project.imageUrl ? (
                    <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-slate-50 dark:border-white/10 dark:bg-[#020817]/60">
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} UI Preview`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-t border-border bg-white/90 p-2.5 dark:border-white/10 dark:bg-[#020817]/80">
                        {project.impactStats.map((stat) => (
                          <div key={stat.label} className="text-center">
                            <p className="font-mono text-xs font-bold text-[#011B52] dark:text-white">
                              {stat.value}
                            </p>
                            <p className="text-[9px] text-muted-foreground dark:text-slate-400 truncate">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 rounded-2xl border border-border bg-slate-50/90 p-3.5 transition-colors group-hover:bg-slate-100/70 dark:border-white/10 dark:bg-[#020817]/60 dark:group-hover:bg-[#020817]/90">
                      <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground dark:text-slate-400 mb-2">
                        <span className="truncate">{project.industry}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          {project.timeline}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {project.impactStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-lg border border-border/80 bg-white px-2 py-1.5 text-center dark:border-white/[0.06] dark:bg-white/[0.04]"
                          >
                            <p className="font-mono text-xs font-bold text-[#011B52] dark:text-white">
                              {stat.value}
                            </p>
                            <p className="text-[9px] text-muted-foreground dark:text-slate-400 truncate">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Title & Concise Outcome */}
                  <h3 className="mt-5 font-display text-xl font-bold text-[#011B52] group-hover:text-[#00A0E0] transition-colors dark:text-white dark:group-hover:text-cyan-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {project.result}
                  </p>
                </div>

                {/* Bottom Row: Stack & Drawer Cue */}
                <div className="mt-5 pt-4 border-t border-border dark:border-white/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-mono text-foreground/80 dark:bg-white/[0.06] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FE6F17] group-hover:translate-x-0.5 transition-transform">
                    <span>Case Study</span>
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer CTA when showing featured subset on Homepage */}
        {featuredOnly && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/case-studies"
              className="btn-brand-primary rounded-xl px-6 py-3 text-sm font-bold inline-flex items-center gap-2 shadow-brand-orange"
            >
              <Sparkles size={15} />
              <span>View All Case Studies</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#011B52] hover:text-[#00A0E0] dark:text-white dark:hover:text-cyan-300 transition-colors"
            >
              <TrendingUp size={15} className="text-[#00A0E0]" />
              <span>Request Custom Walkthrough</span>
            </Link>
          </div>
        )}
      </div>

      {/* Interactive Case Study Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onBuildSimilar={onBuildSimilar}
      />
    </section>
  );
};
