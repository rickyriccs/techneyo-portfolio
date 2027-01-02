import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck, ArrowRight } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { businessInfo } from "@/lib/business-info";
import { organizationSchema } from "@/lib/schema";

type PolicyPageProps = {
  type: "privacy" | "terms" | "refund";
};

const pageContent = {
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy | Techneyo Solutions",
    description:
      "Read the Techneyo Solutions privacy policy to understand how we collect, use, and protect enquiry and contact information.",
    kicker: "01 / Legal & Privacy",
    heading: "Privacy Policy.",
    intro:
      "This Privacy Policy explains how Techneyo Solutions collects, uses, and protects information shared through our website, contact forms, WhatsApp, phone, email, and service discussions.",
    sections: [
      {
        title: "Information we collect",
        body: "We may collect your name, business name, phone number, email address, city, state, service interest, budget range, message details, source page, user agent, and campaign source details when you submit a form or contact us.",
      },
      {
        title: "How we use your information",
        body: "We use contact details to respond to enquiries, discuss website, software, CRM, automation, SEO, and digital presence requirements, provide quotes, deliver services, offer support, and improve our enquiry process.",
      },
      {
        title: "Cookies, analytics, and third-party tools",
        body: "Our website may use basic cookies, analytics, hosting, database, email, WhatsApp, or other third-party tools required to operate the website, understand enquiries, and communicate with clients.",
      },
      {
        title: "Data security",
        body: "We use reasonable technical and organizational measures to protect enquiry and service data. No internet-based system is completely risk-free, but we work to keep access limited and business data handled responsibly.",
      },
      {
        title: "User rights and contact",
        body: `You may request correction, update, or deletion of your contact details by emailing ${businessInfo.email} or calling ${businessInfo.phoneDisplay}.`,
      },
    ],
  },
  terms: {
    path: "/terms-and-conditions",
    title: "Terms & Conditions | Techneyo Solutions",
    description:
      "Read the terms and conditions for using the Techneyo Solutions website and services.",
    kicker: "01 / Legal & Terms",
    heading: "Terms & Conditions.",
    intro:
      "These Terms & Conditions apply when you use the Techneyo Solutions website or contact us for website development, CRM, admin dashboard, automation, SEO, digital presence, or custom software services.",
    sections: [
      {
        title: "Website use",
        body: "The website is provided for business information, service enquiries, and consultation requests. Users should not misuse the website, submit false information, or attempt unauthorized access.",
      },
      {
        title: "Service consultation and delivery",
        body: "Project scope, timeline, deliverables, pricing, payment schedule, revisions, and support terms are discussed before or during project confirmation. Custom work may depend on client inputs, approvals, content, and timely communication.",
      },
      {
        title: "Client responsibilities",
        body: "Clients are responsible for providing accurate business information, content, media, login access when needed, legal permissions for assets, and timely feedback required for delivery.",
      },
      {
        title: "Payments and project terms",
        body: "Payments, milestones, and project start dates may vary by service type. Work may begin after agreed advance payment, written confirmation, or mutual approval through official communication channels.",
      },
      {
        title: "Limitation of liability",
        body: "Techneyo Solutions works to deliver professional and reliable digital services, but we are not liable for indirect losses, third-party platform downtime, client-side delays, or outcomes outside the agreed scope.",
      },
      {
        title: "Questions",
        body: `For questions about these terms, contact ${businessInfo.email} or ${businessInfo.phoneDisplay}.`,
      },
    ],
  },
  refund: {
    path: "/refund-cancellation-policy",
    title: "Refund & Cancellation Policy | Techneyo Solutions",
    description:
      "Understand the refund and cancellation policy for Techneyo Solutions website, software, CRM, and digital service projects.",
    kicker: "01 / Legal & Billing",
    heading: "Refund & Cancellation Policy.",
    intro:
      "At Techneyo Solutions, we strive to deliver high-quality digital services. Once a project has commenced or a digital service has been delivered, payments are generally non-refundable.",
    sections: [
      {
        title: "Cancellation before work starts",
        body: "Customers may request cancellation before work has started. If approved, eligible refunds (after deducting any applicable processing or administrative charges) will be processed within 7–10 business days to the original payment method.",
      },
      {
        title: "Subscription-based services",
        body: "For subscription-based services, cancellation requests must be submitted before the next billing cycle to avoid future charges. No partial refunds are provided for the current billing period.",
      },
      {
        title: "Contact us",
        body: `For any refund or cancellation requests, please contact us at ${businessInfo.email}.`,
      },
    ],
  },
};

const PolicyPage = ({ type }: PolicyPageProps) => {
  const content = pageContent[type];

  return (
    <div className="public-premium min-h-screen overflow-x-hidden bg-background text-foreground">
      <PageMeta
        title={content.title}
        description={content.description}
        canonicalPath={content.path}
        schema={organizationSchema}
      />

      {/* Editorial Hero */}
      <section className="premium-hero relative overflow-hidden pt-32 pb-12 sm:pt-36 sm:pb-14">
        <HeroBackgroundMotion />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="editorial-kicker">{content.kicker}</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#011B52] dark:text-white leading-[1.06]">
              {content.heading}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground dark:text-slate-300 max-w-2xl">
              {content.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Policy Sections + Official Contact Sidebar */}
      <section className="pb-16 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-4">
            {content.sections.map((section, idx) => (
              <article
                key={section.title}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm dark:border-white/10 dark:bg-[#06122B]/80"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#FE6F17]">
                    0{idx + 1}
                  </span>
                  <ShieldCheck className="text-[#00A0E0] shrink-0" size={18} />
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#011B52] dark:text-white">
                    {section.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-muted-foreground dark:text-slate-300">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 rounded-2xl border border-border bg-card p-6 shadow-sm dark:border-white/10 dark:bg-[#06122B]/85 space-y-5">
            <div>
              <span className="editorial-kicker">Official Contact</span>
              <h2 className="mt-2 font-display text-xl font-bold text-[#011B52] dark:text-white">
                {businessInfo.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground dark:text-slate-400">
                Ludhiana Web Development &amp; Custom Software Studio
              </p>
            </div>

            <div className="space-y-3 border-t border-border pt-4 text-xs sm:text-sm text-muted-foreground dark:border-white/10 dark:text-slate-300">
              <a
                href={businessInfo.phoneHref}
                className="flex items-center gap-3 hover:text-[#011B52] dark:hover:text-white transition-colors"
              >
                <Phone size={15} className="shrink-0 text-[#00A0E0]" />
                <span>{businessInfo.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${businessInfo.email}`}
                className="flex items-center gap-3 hover:text-[#011B52] dark:hover:text-white transition-colors"
              >
                <Mail size={15} className="shrink-0 text-[#00A0E0]" />
                <span>{businessInfo.email}</span>
              </a>
              <a
                href={businessInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-[#011B52] dark:hover:text-white transition-colors"
              >
                <MapPin size={15} className="shrink-0 mt-0.5 text-[#FE6F17]" />
                <span className="leading-relaxed">{businessInfo.address}</span>
              </a>
              <a
                href={businessInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                <MessageCircle size={15} className="shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <Link
              to="/contact"
              className="btn-brand-primary w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold shadow-brand-orange"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} />
            </Link>
          </aside>
        </div>
      </section>

      <ClosingCtaSection />
    </div>
  );
};

export default PolicyPage;
