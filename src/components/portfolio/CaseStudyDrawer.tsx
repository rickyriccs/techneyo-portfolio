import React from "react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { CaseStudyItem } from "@/lib/portfolio-data";
import { businessInfo } from "@/lib/business-info";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface CaseStudyDrawerProps {
  project: CaseStudyItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBuildSimilar?: (tag: string) => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  project,
  open,
  onOpenChange,
  onBuildSimilar,
}) => {
  if (!project) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-xl overflow-y-auto border-l border-border bg-background p-0 dark:border-white/10 dark:bg-[#06122B]"
      >
        {/* Top Visual Preview Header */}
        <div className="relative border-b border-border bg-slate-50 px-6 py-6 dark:border-white/10 dark:bg-[#020817]/80">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3 py-0.5 text-xs font-bold text-[#0284C7] dark:text-cyan-300">
              {project.tag}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground dark:text-slate-400">
              <Clock size={12} className="text-[#FE6F17]" />
              Shipped in {project.timeline}
            </span>
          </div>

          <SheetHeader className="text-left space-y-1.5">
            <SheetTitle className="font-display text-2xl font-bold text-[#011B52] dark:text-white pr-6">
              {project.title}
            </SheetTitle>
            <SheetDescription className="text-xs font-medium uppercase tracking-wider text-muted-foreground dark:text-slate-400">
              Industry: {project.industry}
            </SheetDescription>
          </SheetHeader>

          {/* Mini Simulated Browser Bar */}
          <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-white px-3 py-2 text-xs font-mono text-muted-foreground shadow-sm dark:border-white/10 dark:bg-[#06122B] dark:text-slate-300">
            <span className="flex items-center gap-2 truncate">
              <Globe size={13} className="shrink-0 text-[#00A0E0]" />
              <span className="truncate">{project.previewUrl}</span>
            </span>
            <span className="shrink-0 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              Verified Case
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6">
          {/* Project Visual Preview */}
          {project.imageUrl && (
            <div className="overflow-hidden rounded-2xl border border-border bg-slate-50 shadow-sm dark:border-white/10 dark:bg-[#020817]">
              <img
                src={project.imageUrl}
                alt={`${project.title} Preview`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          {/* Key Impact Metrics Infographic Strip */}
          <div className="rounded-2xl border border-[#00A0E0]/25 bg-[#00A0E0]/5 p-4 dark:bg-cyan-950/20">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-cyan-300 mb-3">
              <TrendingUp size={14} />
              <span>Measured Business Outcomes</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {project.impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-white p-3 text-center shadow-sm dark:border-white/10 dark:bg-[#020817]/70"
                >
                  <p className="font-mono text-lg sm:text-xl font-bold text-[#011B52] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-muted-foreground dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 01. Challenge */}
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              <AlertCircle size={14} />
              <span>01. The Challenge (Before)</span>
            </div>
            <p className="text-sm text-foreground/90 dark:text-slate-200 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* 02. Visual & Engineering Solution */}
          <div className="rounded-2xl border border-border bg-card p-4 space-y-1.5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#011B52] dark:text-cyan-300">
              <Sparkles size={14} className="text-[#FE6F17]" />
              <span>02. Visual & Engineering Solution</span>
            </div>
            <p className="text-sm text-foreground/90 dark:text-slate-200 leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* 03. Outcome Summary */}
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 size={14} />
              <span>03. Verified Result</span>
            </div>
            <p className="text-sm font-medium text-foreground dark:text-white leading-relaxed">
              {project.result}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground dark:text-slate-400 mb-2.5">
              Architecture & Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-border bg-secondary/70 px-2.5 py-1 text-xs font-mono font-medium text-foreground dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Dual Conversion CTAs */}
          <div className="border-t border-border pt-5 dark:border-white/10 flex flex-col sm:flex-row gap-3">
            {onBuildSimilar ? (
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onBuildSimilar(project.tag);
                }}
                className="btn-brand-primary flex-1 rounded-xl px-5 py-3 text-xs font-bold flex items-center justify-center gap-2"
              >
                <span>Build Something Similar</span>
                <ArrowRight size={14} />
              </button>
            ) : (
              <Link
                to={`/contact?project=${encodeURIComponent(project.title)}`}
                onClick={() => onOpenChange(false)}
                className="btn-brand-primary flex-1 rounded-xl px-5 py-3 text-xs font-bold flex items-center justify-center gap-2"
              >
                <span>Build Something Similar</span>
                <ArrowRight size={14} />
              </Link>
            )}

            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 transition-colors dark:text-emerald-300"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
