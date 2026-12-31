import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MessageCircle, Sparkles } from "lucide-react";
import { businessInfo } from "@/lib/business-info";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const ClosingCtaSection: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="premium-final-cta">
          <div className="space-y-4 max-w-2xl">
            <span className="editorial-kicker">05 / Start a Project</span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#011B52] dark:text-white leading-tight">
              Ready for a Website &amp; Product Clients{" "}
              <span className="italic font-normal text-[#FE6F17]">Immediately Trust?</span>
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed">
              Book a 15-minute discovery call to review your current site, see live interactive concepts, and get a clear fixed-milestone roadmap.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link to="/contact" className="w-full sm:w-auto">
              <MagneticButton
                variant="primary"
                className="w-full px-7 py-3.5 text-sm font-bold shadow-brand-orange"
              >
                <Calendar size={16} />
                <span>Book 15-Min Discovery Call</span>
              </MagneticButton>
            </Link>

            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-6 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-500/20 transition-colors dark:text-emerald-300"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Instant Chat</span>
            </a>

            <Link
              to="/solution-finder"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-[#00A0E0] dark:text-slate-400 dark:hover:text-cyan-300 transition-colors pt-1"
            >
              <Sparkles size={13} />
              <span>Or take the 60s Solution Finder Quiz →</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
