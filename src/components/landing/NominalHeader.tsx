import { useState, useEffect } from "react";
import { Phone, MessageCircle, ArrowDownRight } from "lucide-react";
import { businessInfo } from "@/lib/business-info";
import { ThemeToggle } from "@/components/ThemeToggle";
import { trackEvent } from "@/lib/analytics";

interface NominalHeaderProps {
  onCtaClick?: () => void;
  whatsappUrl?: string;
}

/**
 * Distraction-free nominal header for dedicated paid-ad landing pages.
 * Keeps visitors focused on the page offer with zero outbound navigation links.
 */
const NominalHeader = ({ onCtaClick, whatsappUrl }: NominalHeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGetPricing = () => {
    trackEvent("quote_request_click", {
      button_label: "Get Pricing Today",
      cta_location: "nominal_header",
    });
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    const el = document.getElementById("lead-form");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-2 sm:px-6 sm:pt-3">
      <div
        className={`mx-auto max-w-6xl rounded-2xl border transition-all duration-300 ${
          isScrolled
            ? "border-border/90 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/15 dark:bg-[#06122B]/95"
            : "border-border/70 bg-white/85 shadow-sm backdrop-blur-lg dark:border-white/10 dark:bg-[#06122B]/80"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 focus:outline-none"
            aria-label="Techneyo Solutions"
          >
            <div className="flex h-9 w-28 items-center justify-center rounded-lg bg-white px-2 py-1 shadow-sm ring-1 ring-slate-200/70 sm:h-10 sm:w-32">
              <img
                src="/logo.png"
                alt="Techneyo Solutions Logo"
                width={128}
                height={40}
                className="h-full w-full object-contain"
              />
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Limited-Time Website Offer
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={businessInfo.phoneHref}
              data-cta-location="nominal_header"
              className="hidden items-center gap-1.5 rounded-xl border border-border bg-background/70 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-[#00A0E0]/50 hover:text-[#011B52] dark:border-white/10 dark:bg-white/5 dark:hover:text-white sm:inline-flex"
            >
              <Phone size={14} className="text-[#00A0E0]" />
              <span>{businessInfo.phoneDisplay}</span>
            </a>

            <a
              href={whatsappUrl || businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="nominal_header"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300 sm:hidden"
            >
              <MessageCircle size={16} />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={handleGetPricing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FE6F17] px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-[#FE6F17]/25 transition-transform duration-150 hover:bg-[#e86210] active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <span>Get Pricing Today</span>
              <ArrowDownRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NominalHeader;
