import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  RefreshCw,
  Briefcase,
  ArrowRight,
  Lock,
  TrendingUp,
} from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import NominalHeader from "@/components/landing/NominalHeader";
import NominalFooter from "@/components/landing/NominalFooter";
import WebsiteStoryboard from "@/components/landing/WebsiteStoryboard";
import { businessInfo } from "@/lib/business-info";
import { createContactEnquiry } from "@/lib/contact-enquiries";
import { trackEvent } from "@/lib/analytics";
import { captureUtmData, setLeadContext, getSourceData } from "@/lib/utm";
import { organizationSchema } from "@/lib/schema";

const GET_WEBSITE_WHATSAPP_URL = `https://wa.me/919988773122?text=${encodeURIComponent(
  "Hi Techneyo Solutions, I saw your website offer and want to get my free website plan & today's affordable pricing.",
)}`;

const industriesServed = [
  "Shops & Retail",
  "Clinics & Doctors",
  "Real Estate",
  "Consultants & Coaches",
  "Manufacturers",
  "Restaurants & Cafes",
  "Service Businesses",
];

const websiteNeeds = [
  {
    id: "New Business Website",
    title: "Business Showcase Website",
    description:
      "Look professional and trustworthy when customers search your business name online.",
    icon: Briefcase,
    badge: "Most Popular",
  },
  {
    id: "Lead & Enquiry Website",
    title: "Lead & Enquiry Website",
    description:
      "Turn visitors into direct WhatsApp messages, phone calls, and quote requests.",
    icon: PhoneCall,
    badge: "Best for Services",
  },
  {
    id: "Online Store / E-Commerce",
    title: "Online Store / Catalog",
    description:
      "Display your products clearly and let customers order or enquire 24/7 from their phone.",
    icon: Store,
    badge: "Sell Online",
  },
  {
    id: "Redesign My Old Website",
    title: "Upgrade My Old Website",
    description:
      "Replace a slow, outdated website with a clean, fast design that actually brings customers.",
    icon: RefreshCw,
    badge: "Fast Refresh",
  },
];

const formNeedOptions = [
  "New Business Website",
  "Lead & Enquiry Website",
  "Online Store / E-Commerce",
  "Booking / Appointment Website",
  "Redesign My Old Website",
  "Not Sure — Help Me Choose",
];

const GetWebsite = () => {
  const navigate = useNavigate();
  const formRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [formMountTime] = useState<number>(Date.now());
  const [form, setForm] = useState({
    name: "",
    phone: "",
    websiteType: "New Business Website",
    businessGoal: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    captureUtmData();
    const source = getSourceData();
    trackEvent("offer_view", {
      offer_slug: "get-website",
      offer_title: "Affordable Business Website Offer",
      utm_source: source.utm_source,
      utm_medium: source.utm_medium,
      utm_campaign: source.utm_campaign,
    });
  }, []);

  const scrollToForm = (preselectNeed?: string) => {
    if (preselectNeed) {
      setForm((prev) => ({ ...prev, websiteType: preselectNeed }));
      trackEvent("offer_click", {
        offer_name: preselectNeed,
        cta_location: "need_card",
      });
    }
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => nameInputRef.current?.focus(), 350);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      await createContactEnquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        businessName: form.businessGoal.trim() || undefined,
        serviceRequired: form.websiteType,
        serviceInterested: form.websiteType,
        message: [
          `Website Need: ${form.websiteType}`,
          form.businessGoal.trim()
            ? `Business / Goal: ${form.businessGoal.trim()}`
            : "",
          "Source: Meta Ads Dedicated Website Landing Page (/get-website)",
        ]
          .filter(Boolean)
          .join("\n"),
        sourcePage: "/get-website",
        website_url: form.honeypot,
        fill_time_ms: Date.now() - formMountTime,
      });

      trackEvent("contact_form_submit", {
        service_name: form.websiteType,
        offer_title: "Get Affordable Website Pricing Today",
        cta_location: "get_website_lp_form",
      });
      trackEvent("lead_submitted", {
        item_name: form.websiteType,
        cta_location: "get_website_lp_form",
      });

      setLeadContext({
        service_name: form.websiteType,
        source_page_url: window.location.href,
      });

      navigate(
        `/thank-you?service=${encodeURIComponent(form.websiteType)}`,
        { replace: false },
      );
    } catch (error) {
      console.error("Landing page enquiry failed:", error);
      setSubmitError(
        "Could not send your request right now. Please try again or message us directly on WhatsApp.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-[#00A0E0] focus:ring-2 focus:ring-[#00A0E0]/20 dark:border-white/15 dark:bg-[#020817]/70 dark:text-white";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#011B52] dark:text-cyan-300";

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-background pb-20 text-foreground md:pb-0">
      <PageMeta
        title="Get an Affordable Business Website Today | Techneyo Solutions"
        description="Need a professional website that brings you calls and WhatsApp leads? Tell us what your business needs in 30 seconds and get affordable pricing today."
        canonicalPath="/get-website"
        schema={organizationSchema}
      />

      <NominalHeader
        onCtaClick={() => scrollToForm()}
        whatsappUrl={GET_WEBSITE_WHATSAPP_URL}
      />

      {/* HERO + ABOVE-THE-FOLD LEAD FORM */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-slate-50 via-background to-background pb-16 pt-28 dark:from-[#040D21] dark:via-background dark:to-background sm:pb-20 sm:pt-32">
        <HeroBackgroundMotion />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Clear Value Prop for Non-Tech Business Owners */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FE6F17]/30 bg-[#FE6F17]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#d95609] dark:text-[#FE6F17]">
                <Clock size={14} className="shrink-0" />
                <span>Hurry — Get Affordable Pricing Today</span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#011B52] dark:text-white sm:text-5xl sm:leading-[1.12]">
                A Professional Website That Brings You{" "}
                <span className="text-[#FE6F17]">Real Customers</span>, Not Tech Headaches
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Whether you run a local shop, clinic, service business, or growing brand — we build clean, mobile-ready websites that make customers trust you and contact you on WhatsApp or call.
              </p>

              <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2 sm:gap-3">
                {[
                  {
                    icon: Smartphone,
                    text: "Looks great on every phone",
                  },
                  {
                    icon: MessageCircle,
                    text: "Direct WhatsApp & Call buttons",
                  },
                  {
                    icon: Sparkles,
                    text: "We write & design it all for you",
                  },
                  {
                    icon: ShieldCheck,
                    text: "Affordable pricing, zero hidden fees",
                  },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-card/90 px-3 py-2.5 shadow-sm"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00A0E0]/10 text-[#00A0E0]">
                      <item.icon size={16} />
                    </div>
                    <span className="text-xs font-semibold text-card-foreground sm:text-sm">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={GET_WEBSITE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="get_website_hero"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300 sm:text-sm"
                >
                  <MessageCircle size={16} />
                  Prefer WhatsApp? Chat Now
                </a>
                <span className="text-xs text-muted-foreground">
                  Fast reply ({businessInfo.hoursDisplay})
                </span>
              </div>
            </motion.div>

            {/* Right: 4-Field Lead Capture Form */}
            <motion.div
              ref={formRef}
              id="lead-form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border-2 border-[#FE6F17]/35 bg-card p-6 shadow-xl shadow-slate-900/5 dark:border-[#FE6F17]/40 sm:p-7">
                <div className="mb-5 space-y-2">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <TrendingUp size={13} />
                    Free Website Plan + Today&apos;s Offer
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#011B52] dark:text-white">
                    Get Your Free Website Plan &amp; Affordable Pricing
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Takes 30 seconds. Get a free 1-page website idea and your custom quote tailored for small &amp; growing budgets.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot field for bot protection */}
                  <input
                    type="text"
                    name="website_url"
                    value={form.honeypot}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, honeypot: e.target.value }))
                    }
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <label htmlFor="lp-name" className={labelClass}>
                      Your Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lp-name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="lp-phone" className={labelClass}>
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="lp-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="lp-need" className={labelClass}>
                      What kind of website do you need? *
                    </label>
                    <select
                      id="lp-need"
                      required
                      value={form.websiteType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          websiteType: e.target.value,
                        }))
                      }
                      className={inputClass}
                    >
                      {formNeedOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lp-business" className={labelClass}>
                      Business Name or Goal{" "}
                      <span className="font-normal lowercase text-muted-foreground">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="lp-business"
                      type="text"
                      placeholder="e.g. Dental clinic, clothing store, coaching..."
                      value={form.businessGoal}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          businessGoal: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  {submitError && (
                    <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FE6F17] px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-[#FE6F17]/25 transition-all hover:bg-[#e86210] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {isSubmitting
                        ? "Sending Your Request..."
                        : "Get Free Plan & Pricing Today"}
                    </span>
                    <ArrowRight size={18} />
                  </button>

                  <p className="flex items-start justify-center gap-1.5 text-center text-xs leading-relaxed text-muted-foreground">
                    <Lock size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span>
                      Hurry — limited weekly slots. Just share your business details on WhatsApp &amp; we handle design, wording &amp; setup.
                    </span>
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPACT TRUST STRIP + INDUSTRIES WE BUILD FOR */}
      <section className="border-b border-border bg-card/70 py-5">
        <div className="mx-auto max-w-6xl space-y-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-xs font-semibold text-foreground sm:text-sm">
            {[
              "50+ Business Websites Delivered",
              "Ready in 5–7 Days",
              "Serving India & Global Clients",
              "100% Mobile-First & WhatsApp Ready",
            ].map((trust) => (
              <div key={trust} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                <span>{trust}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-border/70 pt-3.5 text-xs">
            <span className="font-semibold text-muted-foreground">
              Built for:
            </span>
            {industriesServed.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-border bg-background px-2.5 py-1 font-medium text-foreground/85"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: 4-ACT VISUAL BUSINESS STORYBOARD (PROBLEM -> VALUE -> PROOF) */}
      <WebsiteStoryboard onCtaClick={() => scrollToForm()} />

      {/* SECTION 3: WHAT DO YOU NEED? (PICK YOUR GOAL TO PRE-FILL FORM) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#00A0E0]">
              Choose What Fits Your Business
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#011B52] dark:text-white sm:text-4xl">
              Pick Your Website Goal &amp; Get Today&apos;s Pricing
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Tap any option below to lock it into the form and get your free website plan + today&apos;s affordable pricing.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {websiteNeeds.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => scrollToForm(card.id)}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#FE6F17]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#011B52]/5 text-[#011B52] transition-colors group-hover:bg-[#FE6F17]/10 group-hover:text-[#FE6F17] dark:bg-white/10 dark:text-cyan-300">
                      <card.icon size={22} />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-card-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#FE6F17]">
                  Select &amp; Get Pricing <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: STREAMLINED FINAL HURRY CTA BANNER */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl bg-[#011B52] p-7 text-center text-white shadow-xl sm:p-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FE6F17]">
              Hurry — Limited Weekly Design Slots
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl font-bold sm:text-4xl">
              Claim Your Free Website Plan &amp; Affordable Pricing Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Tell us what your business needs in 30 seconds. No tech jargon, no pushy sales — just a clear plan and today&apos;s best pricing.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FE6F17] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#e86210] sm:text-base"
              >
                <span>Get Free Plan &amp; Pricing Today</span>
                <ArrowRight size={17} />
              </button>
              <a
                href={GET_WEBSITE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="get_website_bottom_cta"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:text-base"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <NominalFooter />

      {/* STICKY MOBILE CTA BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-3 py-2.5 shadow-lg backdrop-blur-lg md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToForm()}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FE6F17] px-4 py-3 text-xs font-bold text-white shadow-md"
          >
            <span>Get Free Plan &amp; Pricing</span>
            <ArrowRight size={15} />
          </button>
          <a
            href={GET_WEBSITE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="get_website_sticky_mobile"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-xs font-bold text-emerald-700 dark:text-emerald-300"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default GetWebsite;
