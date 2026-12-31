import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Lock,
} from "lucide-react";
import { createContactEnquiry } from "@/lib/contact-enquiries";
import PageMeta from "@/components/PageMeta";
import { businessInfo, pageDescriptions } from "@/lib/business-info";
import { organizationSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";
import { setLeadContext } from "@/lib/utm";
import { useCurrency } from "@/context/CurrencyContext";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import { OnboardingRoadmapInfographic } from "@/components/infographics/OnboardingRoadmapInfographic";

const contactInfo = [
  { icon: Phone, title: "Call / WhatsApp Direct", detail: businessInfo.phoneDisplay, href: businessInfo.phoneHref },
  { icon: Mail, title: "Official Email", detail: businessInfo.email, href: `mailto:${businessInfo.email}` },
  {
    icon: MapPin,
    title: "Office Address (Ludhiana)",
    detail: businessInfo.address,
    href: businessInfo.googleMapsUrl,
    external: true,
  },
  { icon: Clock, title: "Support Hours (IST)", detail: "Mon - Sat: 11:00 AM - 7:00 PM" },
];

const needOptions = [
  "Custom Website & UI/UX Design",
  "Custom Web App / SaaS / CRM Dashboard",
  "Mobile App Development (iOS & Android)",
  "API Integration & AI Workflow Software",
  "Existing Website Redesign & Speed Optimization",
  "Full Digital Product Suite",
  "Not Sure - Need Architecture Guidance",
];

const Contact = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { currency } = useCurrency();

  const fieldClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/60 focus:border-[#00A0E0] focus:ring-2 focus:ring-[#00A0E0]/20 dark:border-white/10 dark:bg-[#020817]/70 dark:text-white dark:placeholder:text-white/30";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#011B52] dark:text-cyan-300";

  const [formMountTime] = useState<number>(Date.now());
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    businessType: "",
    hasWebsite: "",
    need: "",
    budgetRange: "",
    message: "",
    honeypot: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const prefillService = searchParams.get("service");
    const prefillProject = searchParams.get("project");
    if (prefillService || prefillProject) {
      setForm((prev) => ({
        ...prev,
        need: prev.need || prefillService || "Custom Website & UI/UX Design",
        message:
          prev.message ||
          (prefillProject ? `Interested in building a project similar to: ${prefillProject}` : ""),
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      await createContactEnquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        businessName: form.businessName,
        city: form.city,
        state: form.state,
        serviceRequired: form.need,
        budgetRange: form.budgetRange,
        message: [
          form.message,
          form.businessType ? `Business Category: ${form.businessType}` : "",
          form.hasWebsite ? `Has Existing Website: ${form.hasWebsite}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
        sourcePage: "/contact",
        serviceInterested: form.need,
        website_url: form.honeypot,
        fill_time_ms: Date.now() - formMountTime,
      });

      trackEvent("contact_form_submit", {
        service_name: form.need,
        cta_location: "contact_form",
      });
      trackEvent("service_enquiry_submit", {
        service_name: form.need,
        cta_location: "contact_form",
      });
      setLeadContext({
        service_name: form.need,
        source_page_url: window.location.href,
      });
      setSubmitted(true);
      const selectedNeed = form.need || "general";
      setForm({
        name: "",
        businessName: "",
        phone: "",
        email: "",
        city: "",
        state: "",
        businessType: "",
        hasWebsite: "",
        need: "",
        budgetRange: "",
        message: "",
        honeypot: "",
      });
      navigate(`/thank-you?service=${encodeURIComponent(selectedNeed)}`, { replace: false });
    } catch (error) {
      console.error("Contact enquiry submission failed", error);
      setSubmitError("We could not save your request right now. Please try again or message us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title="Start a Project | Book Discovery Call | Techneyo Solutions"
        description={pageDescriptions.contact}
        canonicalPath="/contact"
        schema={organizationSchema}
      />

      {/* Clean Hero */}
      <section className="premium-hero relative pt-32 pb-10 sm:pt-36 sm:pb-12">
        <HeroBackgroundMotion />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl space-y-4"
          >
            <span className="editorial-kicker">01 / Project Discovery &amp; Scope</span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#011B52] dark:text-white leading-[1.06]">
              Start Your Web or{" "}
              <span className="italic font-normal text-[#FE6F17]">Software Project.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed max-w-2xl">
              Share your project scope below. We will review your goals and return a clear milestone roadmap and fixed timeline within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Direct Channels */}
      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Project Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#06122B]/85"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border dark:border-white/10">
                <div>
                  <span className="text-xs font-mono font-bold text-[#0284C7] dark:text-cyan-300 uppercase tracking-wider block">
                    Project Scope Brief
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#011B52] dark:text-white mt-0.5">
                    Tell Us What You Want to Build
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-xl border border-[#00A0E0]/25 bg-[#00A0E0]/10 text-[#0284C7] dark:text-cyan-300 flex items-center justify-center">
                  <Send size={18} />
                </div>
              </div>

              {submitted && (
                <div className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  Thank you! Our team will review your project brief and respond via WhatsApp and email.
                </div>
              )}
              {submitError && (
                <div className="mb-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm font-medium text-rose-700 dark:text-rose-300">
                  {submitError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Anti-spam honeypot */}
                <div
                  className="absolute opacity-0 -z-50 pointer-events-none select-none h-0 w-0 overflow-hidden"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <label htmlFor="website_url">Leave this field blank</label>
                  <input
                    type="text"
                    id="website_url"
                    name="website_url"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    autoComplete="off"
                    tabIndex={-1}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={fieldClass}
                      placeholder="e.g. Amit Sharma"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company / Brand Name</label>
                    <input
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className={fieldClass}
                      placeholder="e.g. Apex Software / Studio"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={fieldClass}
                      placeholder="+91 99887 73122"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Work Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={fieldClass}
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Primary Requirement</label>
                    <select
                      value={form.need}
                      onChange={(e) => setForm({ ...form, need: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="">Select requirement</option>
                      {needOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Estimated Budget</label>
                    <select
                      value={form.budgetRange}
                      onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="">Select budget range</option>
                      {currency === "USD" ? (
                        <>
                          <option value="Starter ($250 - $500)">Starter ($250 - $500 USD)</option>
                          <option value="Growth ($500 - $1,500)">Growth ($500 - $1,500 USD)</option>
                          <option value="Scale-Up ($1,500 - $3,500)">Scale-Up ($1,500 - $3,500 USD)</option>
                          <option value="Enterprise ($3,500+)">Enterprise ($3,500+ USD)</option>
                        </>
                      ) : (
                        <>
                          <option value="Starter (Rs. 10,000 - Rs. 25,000)">Starter (Rs. 10,000 - Rs. 25,000)</option>
                          <option value="Growth (Rs. 25,000 - Rs. 50,000)">Growth (Rs. 25,000 - Rs. 50,000)</option>
                          <option value="Scale-Up (Rs. 50,000 - Rs. 1,50,000)">Scale-Up (Rs. 50,000 - Rs. 1,50,000)</option>
                          <option value="Enterprise (Rs. 1,50,000+)">Enterprise (Rs. 1,50,000+)</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Do You Have an Existing Website?</label>
                    <select
                      value={form.hasWebsite}
                      onChange={(e) => setForm({ ...form, hasWebsite: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="">Select option</option>
                      <option value="Yes">Yes (Need Redesign / Revamp)</option>
                      <option value="No">No (Starting Fresh)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>City / Country</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={fieldClass}
                      placeholder="e.g. Mumbai, India / Toronto"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Project Details & Goals</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${fieldClass} resize-none`}
                    placeholder="Briefly describe the website, software dashboard, or mobile app you want to build..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-brand-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm shadow-brand-orange"
                >
                  <Sparkles size={16} />
                  <span>{isSubmitting ? "Submitting..." : "Send Project Brief"}</span>
                  <ArrowRight size={16} />
                </button>

                <p className="flex items-center gap-1.5 text-xs text-muted-foreground pt-1">
                  <Lock size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Your project details stay strictly confidential under NDA.</span>
                </p>
              </form>
            </motion.div>

            {/* Right: Direct Channels */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="lg:col-span-5 space-y-4"
            >
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm dark:border-white/10 dark:bg-[#06122B]/85 space-y-2">
                <span className="text-xs font-mono font-bold text-[#0284C7] dark:text-cyan-300 uppercase tracking-wider">
                  Direct Channels
                </span>
                <h2 className="font-display text-2xl font-bold text-[#011B52] dark:text-white">
                  {businessInfo.name}
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground dark:text-slate-300">
                  Websites, custom SaaS dashboards, mobile apps, and API engineering—with clear milestone sign-offs.
                </p>
              </div>

              {contactInfo.map((c) => {
                const CardTag = c.href ? "a" : "div";
                return (
                  <CardTag
                    key={c.title}
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    data-cta-location="contact_info"
                    className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:border-[#00A0E0]/45 hover:shadow-md dark:border-white/10 dark:bg-[#06122B]/80"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00A0E0]/25 bg-[#00A0E0]/10 text-[#0284C7] group-hover:bg-[#00A0E0] group-hover:text-white transition-colors dark:text-cyan-300">
                      <c.icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#011B52] dark:text-white">
                        {c.title}
                      </h3>
                      <p className="text-xs text-muted-foreground dark:text-slate-300 mt-0.5">
                        {c.detail}
                      </p>
                    </div>
                  </CardTag>
                );
              })}

              {/* WhatsApp Callout */}
              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="contact_info"
                className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 transition-all hover:bg-emerald-500/15"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-md shadow-emerald-500/20">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#011B52] dark:text-white">
                    Instant WhatsApp Chat
                  </h3>
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 mt-0.5">
                    Message our engineering team directly for quick scoping
                  </p>
                </div>
              </a>

              {/* Milestone Guarantee */}
              <div className="rounded-2xl border border-border bg-slate-50 p-5 dark:border-white/10 dark:bg-[#020817]/60 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Milestone-Based Approval</span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground dark:text-slate-300">
                  Review interactive wireframes and UI prototypes before full engineering begins—100% IP ownership from day one.
                </p>
              </div>

              {/* 24-Hour Onboarding Motion Infographic */}
              <OnboardingRoadmapInfographic />

              {/* Office Location Map */}
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm dark:border-white/10">
                <div className="flex items-center justify-between border-b border-border px-4 py-3 dark:border-white/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#011B52] dark:text-white">
                    Visit Our Office
                  </span>
                  <a
                    href={businessInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#FE6F17] hover:underline"
                  >
                    Open in Maps →
                  </a>
                </div>
                <iframe
                  src="https://www.google.com/maps?q=Baba+Deep+Singh+Nagar,+Sua+Road,+Ludhiana&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Techneyo Solutions Office Location - Ludhiana"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
