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
  CalendarCheck,
  Briefcase,
  ArrowRight,
  Lock,
  TrendingUp,
} from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import NominalHeader from "@/components/landing/NominalHeader";
import NominalFooter from "@/components/landing/NominalFooter";
import { businessInfo } from "@/lib/business-info";
import { createContactEnquiry } from "@/lib/contact-enquiries";
import { trackEvent } from "@/lib/analytics";
import { captureUtmData, setLeadContext, getSourceData } from "@/lib/utm";
import { organizationSchema } from "@/lib/schema";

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

const steps = [
  {
    number: "01",
    title: "Tell Us Your Goal",
    description:
      "Fill out the 30-second form above. No technical knowledge needed — just your name, number, and what you want your website to do.",
  },
  {
    number: "02",
    title: "Get Affordable Pricing Today",
    description:
      "We call or WhatsApp you with a simple, clear plan and today's special affordable pricing — with zero hidden fees.",
  },
  {
    number: "03",
    title: "We Build & Launch Everything",
    description:
      "From design and wording to mobile setup and WhatsApp buttons, our team handles everything so you can focus on your customers.",
  },
];

const benefits = [
  "Plain, simple language — zero confusing tech jargon",
  "Looks sharp and loads fast on every mobile phone",
  "Direct WhatsApp & Click-to-Call buttons built in",
  "Google-friendly setup so local & global customers find you",
  "Friendly support team available before and after launch",
  "Transparent, affordable pricing tailored to your budget",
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
    <div id="top" className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="Get an Affordable Business Website Today | Techneyo Solutions"
        description="Need a professional website that brings you calls and WhatsApp leads? Tell us what your business needs in 30 seconds and get affordable pricing today."
        canonicalPath="/get-website"
        schema={organizationSchema}
      />

      <NominalHeader onCtaClick={() => scrollToForm()} />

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

              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                {[
                  {
                    icon: Smartphone,
                    text: "Looks great on every mobile phone",
                  },
                  {
                    icon: MessageCircle,
                    text: "Direct WhatsApp & Call buttons",
                  },
                  {
                    icon: Sparkles,
                    text: "We write & design everything for you",
                  },
                  {
                    icon: ShieldCheck,
                    text: "Affordable pricing, zero hidden costs",
                  },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-sm"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#00A0E0]/10 text-[#00A0E0]">
                      <item.icon size={18} />
                    </div>
                    <span className="text-sm font-medium text-card-foreground">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="get_website_hero"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <MessageCircle size={17} />
                  Prefer WhatsApp? Chat With Us Now
                </a>
                <span className="text-xs text-muted-foreground">
                  Fast reply during business hours ({businessInfo.hoursDisplay})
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
              <div className="rounded-2xl border-2 border-[#FE6F17]/30 bg-card p-6 shadow-xl shadow-slate-900/5 dark:border-[#FE6F17]/40 sm:p-7">
                <div className="mb-5 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <TrendingUp size={13} />
                    Limited-Time Quote Offer
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#011B52] dark:text-white">
                    Get Your Affordable Pricing Today
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Takes 30 seconds. Tell us what you need and our team will share your custom quote today.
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
                        : "Get Affordable Pricing Today"}
                    </span>
                    <ArrowRight size={18} />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                    <Lock size={12} className="shrink-0 text-emerald-600" />
                    Hurry — limited weekly slots. Free quote, zero spam.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT DO YOU NEED? (NON-TECH FRIENDLY CARDS) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#00A0E0]">
              Choose What Fits Your Business
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#011B52] dark:text-white sm:text-4xl">
              Not Sure Where to Start? Pick Your Goal
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Tap any option below to lock it into the form and get today&apos;s affordable pricing for your exact need.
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

      {/* SECTION 3: HOW IT WORKS (3 SIMPLE STEPS) */}
      <section className="border-y border-border bg-slate-50/70 py-16 dark:bg-white/[0.02] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FE6F17]">
              Simple Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#011B52] dark:text-white sm:text-4xl">
              From Idea to Live Website in 3 Easy Steps
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-3xl font-bold text-[#00A0E0]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-card-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY NON-TECH OWNERS TRUST US + FINAL HURRY CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00A0E0]/10 px-3 py-1 text-xs font-bold text-[#00A0E0]">
                <CalendarCheck size={14} />
                Built for Business Owners
              </div>
              <h2 className="font-display text-2xl font-bold text-[#011B52] dark:text-white sm:text-3xl">
                Everything You Need to Look Professional Online
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                You don&apos;t need to know coding, hosting, or design. We explain everything in plain English and build a website you&apos;ll be proud to share with every customer.
              </p>

              <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />
                    <span className="text-card-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#011B52] p-6 text-white sm:p-8 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FE6F17]">
                Hurry — Offer Ending Soon
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Ready to Get Affordable Website Pricing Today?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Lock in your free consultation and custom quote before this week&apos;s design slots fill up.
              </p>
              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FE6F17] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#e86210]"
                >
                  <span>Claim Today&apos;s Pricing</span>
                  <ArrowRight size={16} />
                </button>
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="get_website_bottom_cta"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <MessageCircle size={16} />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NominalFooter />
    </div>
  );
};

export default GetWebsite;
