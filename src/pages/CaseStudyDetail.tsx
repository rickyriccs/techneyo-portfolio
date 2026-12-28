import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { businessInfo } from "@/lib/business-info";
import {
  CaseStudyItem,
  fetchCaseStudies,
  fetchCaseStudyById,
  portfolioCaseStudies,
} from "@/lib/portfolio-data";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

const CaseStudyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<CaseStudyItem | null>(() =>
    portfolioCaseStudies.find((p) => p.id === id) || null
  );
  const [related, setRelated] = useState<CaseStudyItem[]>([]);
  const [isLoading, setIsLoading] = useState(!project);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    setIsLoading(true);

    Promise.all([fetchCaseStudyById(id), fetchCaseStudies()]).then(([found, all]) => {
      if (!mounted) return;
      setProject(found);
      setRelated(all.filter((item) => item.id !== id).slice(0, 2));
      setIsLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="public-premium min-h-screen bg-background pt-36 pb-20 text-foreground">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center text-sm text-muted-foreground">
          Loading case study...
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="public-premium min-h-screen bg-background pt-36 pb-20 text-foreground">
        <div className="mx-auto max-w-xl px-4 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-[#011B52] dark:text-white">
            Case Study Not Found
          </h1>
          <p className="text-sm text-muted-foreground">
            The requested case study could not be found or has been unpublished.
          </p>
          <Link
            to="/case-studies"
            className="btn-brand-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <ArrowLeft size={15} />
            <span>Back to All Case Studies</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title={`${project.title} | Case Study | Techneyo Solutions`}
        description={project.result}
        canonical={`/case-studies/${project.id}`}
      />

      {/* Hero Header */}
      <section className="premium-hero relative pt-32 pb-12">
        <div className="premium-grid-bg" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-[#00A0E0] transition-colors mb-6"
          >
            <ArrowLeft size={14} />
            <span>All Case Studies</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-bold text-[#0284C7] dark:text-cyan-300">
                {project.tag}
              </span>
              <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
                {project.industry}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <Clock size={13} className="text-[#FE6F17]" />
                Shipped in {project.timeline}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#011B52] dark:text-white leading-tight max-w-3xl">
                {project.title}
              </h1>

              <div className="rounded-2xl border border-[#00A0E0]/30 bg-white px-5 py-3.5 shadow-sm dark:bg-[#06122B] shrink-0">
                <p className="font-mono text-3xl font-bold text-[#011B52] dark:text-white">
                  {project.heroMetric}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {project.heroMetricLabel}
                </p>
              </div>
            </div>

            {/* Simulated Preview URL Bar */}
            {project.previewUrl && (
              <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-mono text-muted-foreground shadow-sm dark:border-white/10 dark:bg-[#06122B]">
                <span className="flex items-center gap-2 truncate">
                  <Globe size={14} className="shrink-0 text-[#00A0E0]" />
                  <span className="truncate">{project.previewUrl}</span>
                </span>
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  Production Verified
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Case Study Content */}
      <section className="pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
          {/* Visual Preview Image */}
          {project.imageUrl && (
            <div className="overflow-hidden rounded-3xl border border-border bg-slate-50 shadow-xl dark:border-white/10 dark:bg-[#020817]">
              <img
                src={project.imageUrl}
                alt={`${project.title} UI Preview`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          {/* Measured Business Outcomes Strip */}
          <div className="rounded-3xl border border-[#00A0E0]/25 bg-[#00A0E0]/5 p-6 sm:p-8 dark:bg-cyan-950/20">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300 mb-4">
              <TrendingUp size={15} />
              <span>Measured Outcomes</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-white p-5 text-center shadow-sm dark:border-white/10 dark:bg-[#020817]/75"
                >
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-[#011B52] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Challenge -> Solution -> Result Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                <AlertCircle size={15} />
                <span>01. The Challenge</span>
              </div>
              <p className="text-sm text-foreground/90 dark:text-slate-200 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 space-y-2.5 shadow-sm dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#011B52] dark:text-cyan-300">
                <Sparkles size={15} className="text-[#FE6F17]" />
                <span>02. Engineering Solution</span>
              </div>
              <p className="text-sm text-foreground/90 dark:text-slate-200 leading-relaxed">
                {project.solution}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 size={15} />
                <span>03. Verified Result</span>
              </div>
              <p className="text-sm font-medium text-foreground dark:text-white leading-relaxed">
                {project.result}
              </p>
            </div>
          </div>

          {/* Stack & Direct Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm dark:border-white/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Architecture & Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border bg-secondary/70 px-3 py-1 text-xs font-mono font-medium text-foreground dark:border-white/10 dark:bg-white/[0.06]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to={`/contact?project=${encodeURIComponent(project.title)}`}
                className="btn-brand-primary rounded-xl px-5 py-3 text-xs font-bold inline-flex items-center gap-2 shadow-brand-orange"
              >
                <span>Build Something Similar</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 transition-colors dark:text-emerald-300"
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Related Case Studies */}
          {related.length > 0 && (
            <div className="pt-8 border-t border-border dark:border-white/10 space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#011B52] dark:text-white">
                More Case Studies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/case-studies/${item.id}`}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all hover:border-[#00A0E0]/50 hover:shadow-md dark:border-white/10"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-[#0284C7] dark:text-cyan-300">
                          {item.tag}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#011B52] dark:text-white">
                          {item.heroMetric}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#011B52] group-hover:text-[#00A0E0] dark:text-white transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                        {item.result}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FE6F17]">
                      Read Case Study <ArrowUpRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ClosingCtaSection />
    </div>
  );
};

export default CaseStudyDetail;
