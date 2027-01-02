import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Home,
  MessageCircle,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import PageMeta from "@/components/PageMeta";
import { businessInfo } from "@/lib/business-info";
import { organizationSchema } from "@/lib/schema";
import { getLeadContext, getSourceData } from "@/lib/utm";
import { trackEvent } from "@/lib/analytics";

const nextSteps = [
  {
    step: "1",
    title: "We Review Your Need",
    description: "Our team checks your request right away so we come prepared.",
  },
  {
    step: "2",
    title: "Quick Call or WhatsApp",
    description:
      "We reach out in plain English with clear, affordable pricing options.",
  },
  {
    step: "3",
    title: "We Build & Launch",
    description:
      "Approve the plan and we handle design, setup, and launch for you.",
  },
];

const ThankYou = () => {
  const [searchParams] = useSearchParams();
  const leadContext = getLeadContext();
  const selectedService =
    searchParams.get("service") || leadContext.service_name || "";

  const whatsappDirectUrl = selectedService
    ? `https://wa.me/919988773122?text=${encodeURIComponent(
        `Hi Techneyo Solutions, I just submitted an enquiry for: ${selectedService}. Please share today's affordable pricing.`,
      )}`
    : businessInfo.whatsappUrl;

  useEffect(() => {
    const ctx = getLeadContext();
    const source = getSourceData();

    trackEvent("lead_thank_you_view", {
      source_page_url: ctx.source_page_url || source.current_page_url,
      service_name: selectedService || ctx.service_name,
      utm_source: source.utm_source,
      utm_medium: source.utm_medium,
      utm_campaign: source.utm_campaign,
      referrer: source.referrer || source.initial_referrer,
    });
  }, [selectedService]);

  return (
    <div className="public-premium min-h-screen overflow-hidden bg-background text-foreground">
      <PageMeta
        title="Thank You | Techneyo Solutions"
        description="Thank you for contacting Techneyo Solutions. Your enquiry has been received and our team will contact you soon."
        canonicalPath="/thank-you"
        robots="noindex, follow"
        schema={organizationSchema}
      />

      <section className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32">
        <HeroBackgroundMotion />

        <div className="section-container relative z-10 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-3xl rounded-3xl border border-border bg-card/95 p-6 text-center shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-white/15 dark:bg-[#06122B]/90 sm:p-10"
          >
            {/* Success Icon */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={34} />
            </div>

            {/* Status Pill */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#00A0E0]/30 bg-[#00A0E0]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#011B52] dark:text-cyan-300">
              <Sparkles size={13} className="text-[#00A0E0]" />
              <span>Enquiry Received Successfully</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#011B52] dark:text-white sm:text-5xl">
              Thank You! We&apos;ve Got Your Request
            </h1>

            {selectedService && selectedService !== "general" && (
              <p className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#FE6F17]/10 px-3 py-1.5 text-xs font-semibold text-[#d95609] dark:text-[#FE6F17]">
                Selected Interest: {selectedService}
              </p>
            )}

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Our team is reviewing your details and will contact you shortly via phone or WhatsApp with your custom quote.
            </p>

            {/* What Happens Next */}
            <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
              {nextSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-background/80 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#011B52] text-xs font-bold text-white dark:bg-[#00A0E0] dark:text-[#011B52]">
                    {item.step}
                  </span>
                  <h2 className="mt-3 font-display text-sm font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Fast-Track Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="thank-you"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FE6F17] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#FE6F17]/25 transition-all hover:bg-[#e86210] active:scale-[0.99]"
              >
                <MessageCircle size={18} />
                <span>Fast-Track on WhatsApp</span>
              </a>

              <a
                href={businessInfo.phoneHref}
                data-cta-location="thank-you"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-[#00A0E0]/50 hover:bg-muted/50"
              >
                <PhoneCall size={16} className="text-[#00A0E0]" />
                <span>Call {businessInfo.phoneDisplay}</span>
              </a>
            </div>

            {/* Secondary Links */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-emerald-600 dark:text-emerald-400" />
                Support Hours: {businessInfo.hoursDisplay}
              </span>
              <Link
                to="/services"
                data-cta-location="thank-you"
                className="inline-flex items-center gap-1 font-semibold text-[#011B52] hover:underline dark:text-cyan-300"
              >
                Explore Services <ArrowRight size={13} />
              </Link>
              <Link
                to="/"
                data-cta-location="thank-you"
                className="inline-flex items-center gap-1 font-semibold text-muted-foreground hover:text-foreground hover:underline"
              >
                <Home size={13} /> Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ThankYou;
