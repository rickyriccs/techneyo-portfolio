import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import PageMeta from "@/components/PageMeta";
import { businessInfo, pageDescriptions } from "@/lib/business-info";
import { organizationSchema, offersSchema, graphSchema } from "@/lib/schema";
import { servicePages, servicePath } from "@/lib/seo-content";
import ClientsSection from "@/components/ClientsSection";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  LayoutDashboard,
  MessageCircle,
  MousePointerClick,
  HelpCircle,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  Workflow,
  Stethoscope,
  GraduationCap,
  Utensils,
  Scissors,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";

import { useCurrency } from "@/context/CurrencyContext";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.55, ease: "easeOut" as const },
  }),
};

const trustItems = [
  "Serving businesses worldwide & across global markets",
  "Affordable digital presence",
  "Admin-controlled website tools",
  "Lead capture ready",
  "Mobile-first design",
  "WhatsApp-ready enquiry flow",
];

const problems = [
  "No professional website",
  "No lead capture",
  "No WhatsApp enquiry flow",
  "No digital trust",
  "No booking/contact system",
  "No automation",
  "Outdated design",
  "Missed follow-ups",
];

const solutions = [
  { icon: Globe2, title: "Business Websites", text: "High-trust websites, landing pages, e-commerce & online booking." },
  { icon: MessageCircle, title: "Direct Lead Flows", text: "WhatsApp routing, direct phone call buttons & enquiry alerts." },
  { icon: Smartphone, title: "Mobile App Development", text: "Custom iOS & Android apps designed for smooth performance & customer engagement." },
  { icon: TrendingUp, title: "Google & Meta Ad Campaigns", text: "Targeted ad campaigns that bring phone calls and WhatsApp buyers within 48 hours." },
];

type Offer = {
  id: string;
  title: string;
  short_description: string;
  detailed_description: string | null;
  offer_type: string;
  starting_price: number | null;
  starting_price_usd?: number | null;
  discount_price: number | null;
  discount_price_usd?: number | null;
  button_text: string;
  button_action: string;
  button_url: string | null;
  is_featured: boolean;
  valid_from?: string | null;
  valid_till?: string | null;
};


const actionHref = (offer: Offer) => {
  if (offer.button_action === "WhatsApp") return businessInfo.whatsappUrl;
  if (offer.button_action === "Call") return "tel:+919988773122";
  if (offer.button_action === "Custom Link" && offer.button_url) return offer.button_url;
  return "/contact";
};

const formatPriceVal = (price: number | null) => {
  if (!price) return "";
  return `Rs. ${Number(price).toLocaleString("en-IN")}`;
};

const CountdownTimer = ({ validTill }: { validTill: string }) => {
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    const targetDate = new Date(`${validTill}T23:59:59`);

    const updateTimer = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft("Expired");
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      const parts = [];
      if (days > 0) parts.push(`${days}d`);
      if (hours > 0 || days > 0) parts.push(`${hours}h`);
      parts.push(`${minutes}m`);
      parts.push(`${seconds}s`);

      setTimeLeft(parts.join(" "));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [validTill]);

  if (!timeLeft || timeLeft === "Expired") return null;

  return (
    <div className="mt-4 rounded-md border border-orange-500/20 bg-orange-500/5 px-3 py-2 text-center text-xs font-semibold text-orange-300 flex items-center justify-center gap-1.5 animate-pulse">
      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
      Ends in: {timeLeft}
    </div>
  );
};

const services = [
  "Website Development",
  "Business Website",
  "Landing Page",
  "Ecommerce Website",
  "Booking Website",
  "CRM / Admin Tools",
  "WhatsApp Automation",
  "Custom Business Software",
  "SEO-ready Website Structure",
  "Website Maintenance",
];

const process = [
  { icon: Users, title: "Discuss your business", text: "We understand what you sell, who you serve, and what kind of leads matter." },
  { icon: MousePointerClick, title: "Select website/tool offer", text: "Choose a starter website, digital presence setup, automation, or custom tool." },
  { icon: Sparkles, title: "We design and build", text: "We create a mobile-first, trust-building experience with enquiry flow built in." },
  { icon: BarChart3, title: "You start receiving leads", text: "Launch with WhatsApp, form tracking, and admin-ready lead management." },
];

const showcases = [
  { icon: Building2, title: "Clinic website", text: "Appointment enquiry, services, doctor profile, WhatsApp follow-up." },
  { icon: ClipboardCheck, title: "Coaching institute", text: "Courses, demo class leads, admission enquiry and follow-up dashboard." },
  { icon: ShoppingBag, title: "Product catalogue", text: "Offer-led product pages with WhatsApp order and enquiry routing." },
  { icon: Workflow, title: "Admin dashboard", text: "Lead status, offers, packages, tools and activity tracking." },
];

const testimonials = [
  { name: "Business Owner", tag: "Website Launch", text: "Techneyo Solutions made our online presence clearer, faster and easier for customers to contact us." },
  { name: "Service Provider", tag: "Lead Flow", text: "The WhatsApp and contact flow helped us stop losing enquiries between calls and messages." },
  { name: "Growing Team", tag: "Automation", text: "They understood the business problem first, then built a practical digital system around it." },
];

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="premium-stat">
    <div className="font-display text-3xl font-bold text-white">{value}</div>
    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/50">{label}</p>
  </div>
);

const SectionIntro = ({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) => (
  <motion.div variants={fadeUp} custom={0} className="mx-auto mb-12 max-w-3xl text-center">
    <p className="premium-eyebrow">{eyebrow}</p>
    <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{title}</h2>
    {text && <p className="mt-4 text-base leading-7 text-white/62 sm:text-lg">{text}</p>}
  </motion.div>
);

import HeroDiagnosticWidget from "@/components/interactive/HeroDiagnosticWidget";
// import ServiceMatrix from "@/components/interactive/ServiceMatrix";
import GlobalPresenceVisual from "@/components/interactive/GlobalPresenceVisual";
import ProblemSolverSection from "@/components/ProblemSolverSection";
import HeroShowcase from "@/components/hero/HeroShowcase";
import BentoGridServices from "@/components/bento/BentoGridServices";
import ROICalculator from "@/components/conversion/ROICalculator";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BadgePill } from "@/components/ui/BadgePill";
import { Calendar } from "lucide-react";
import { usePersonalization } from "@/context/PersonalizationContext";
import { fetchPublishedBlogs } from "@/lib/blog-data";
import type { BlogPost } from "@/types/blog";

const Index = () => {
  const [dbOffers, setDbOffers] = useState<Offer[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<BlogPost[]>([]);
  const { openProposalModal, preferences } = usePersonalization();
  const { currency, formatPrice } = useCurrency();

  const heroBadges = [
    currency === "USD" ? "Website from $19/month" : "Website from Rs. 499/month",
    "Global Coverage",
    "Fast Delivery",
    "SEO Friendly",
    "WhatsApp Ready",
    "Business-Focused UI",
  ];

  useEffect(() => {
    const loadOffers = async () => {
      if (!supabase) return;
      const { data, error } = await supabase
        .from("offers")
        .select("id,title,short_description,detailed_description,offer_type,starting_price,starting_price_usd,discount_price,discount_price_usd,button_text,button_action,button_url,is_featured,valid_from,valid_till")
        .eq("status", "Active")
        .eq("is_featured", true)
        .order("display_order", { ascending: true });

      if (error) {
        console.error("Failed to load offers from DB", error);
        return;
      }
      if (data) {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const todayStr = `${year}-${month}-${day}`;

        const activeOffers = (data as Offer[]).filter((offer) => {
          if (offer.valid_from && offer.valid_from > todayStr) return false;
          if (offer.valid_till && offer.valid_till < todayStr) return false;
          return true;
        });

        setDbOffers(activeOffers);
      }
    };

    const loadBlogs = async () => {
      const posts = await fetchPublishedBlogs();
      setRecentBlogs(posts.slice(0, 3));
    };

    loadOffers();
    loadBlogs();
  }, []);

  const pageSchema = graphSchema(organizationSchema, offersSchema(dbOffers));

  return (
    <div className="public-premium min-h-screen overflow-hidden bg-[#030711] text-white">
      <PageMeta
        title="Techneyo Solutions | Website, Mobile Apps, Social Media & Digital Marketing Services"
        description={pageDescriptions.home}
        canonicalPath="/"
        schema={pageSchema}
      />

      <section className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 bg-[#020817]">
        {/* Ambient brand lighting behind hero */}
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-[#FE6F17]/15 to-transparent blur-[140px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/3 -left-32 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-[#00A0E0]/15 to-transparent blur-[140px]"
          aria-hidden="true"
        />

        <div className="section-container relative z-10 w-full min-w-0 space-y-16">
          <div className="grid min-w-0 items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <motion.div initial="hidden" animate="visible" className="min-w-0 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <BadgePill variant="orange" pulsing>
                  ⚡ Silicon Valley High-Craft • 70% Offshore Cost Arbitrage
                </BadgePill>
              </div>

              <motion.h1 variants={fadeUp} custom={1} className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.0] tracking-[-0.03em] text-white">
                We Build Digital Products That <span className="brand-gradient-text">Global Giants Envy.</span>
              </motion.h1>

              <motion.p variants={fadeUp} custom={2} className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                High-velocity React, TypeScript, AI autonomous agents, and cloud platforms engineered for US & Canadian founders who refuse to compromise on design or speed.
              </motion.p>

              {/* Dual Action CTAs */}
              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/contact">
                  <MagneticButton variant="primary" className="py-3 px-6 text-sm font-bold shadow-brand-orange">
                    <Calendar size={16} />
                    <span>Book 15-Min Strategy Call</span>
                    <ArrowRight size={16} />
                  </MagneticButton>
                </Link>

                <Link to="/solution-finder">
                  <MagneticButton variant="secondary" className="py-3 px-5 text-sm font-bold text-cyan-200 hover:text-white">
                    <Sparkles size={16} className="text-cyan-400" />
                    <span>Take 60s Needs Quiz</span>
                  </MagneticButton>
                </Link>
              </motion.div>

              {/* Quick Trust Badges */}
              <motion.div variants={fadeUp} custom={4} className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>100% Day-One IP Ownership</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>14-Day Risk-Free Trial</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-cyan-400" />
                  <span>Delaware/Ontario Compliant</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Interactive Hero Showcase Centerpiece */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full min-w-0"
            >
              <HeroShowcase />
            </motion.div>
          </div>

          {/* Interactive Hero Diagnostic Widget */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <HeroDiagnosticWidget />
          </motion.div>

          {/* Problem Solver Interactive Section */}
          <ProblemSolverSection />

          {/* Solution Finder Quiz Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-black p-6 sm:p-8 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Sparkles size={13} className="text-cyan-400" />
                  <span>30-Second Diagnostic Quiz</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Not sure what your industry actually needs right now?
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Take our interactive assessment to receive instant real-time urgency hints, competitor benchmarks, and an immediately purchasable solution package tailored to your exact bottleneck.
                </p>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/solution-finder"
                  className="btn-brand-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold shadow-xl shadow-cyan-500/25"
                >
                  Find My Solution Now <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee Trust Bar */}
      <div className="premium-marquee border-y border-white/10 bg-white/[0.03] py-4">
        <div className="premium-marquee-track">
          {trustItems.map((item) => (
            <span key={item}><BadgeCheck size={16} /> {item}</span>
          ))}
        </div>
      </div>

      {/* Flagship Silicon Valley Bento Grid */}
      {/*<BentoGridServices />*/}

      {/* Interactive North America ROI Cost Arbitrage Calculator */}
      {/*<section className="relative py-12">*/}
      {/*  <div className="section-container">*/}
      {/*    <ROICalculator />*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/* Global Presence & Timezone Collaboration Visual */}
      {/*<section className="relative py-12">*/}
      {/*  <div className="section-container">*/}
      {/*    <GlobalPresenceVisual />*/}
      {/*  </div>*/}
      {/*</section>*/}


      {/*<div className="premium-marquee border-y border-white/10 bg-white/[0.03] py-4">*/}
      {/*  <div className="premium-marquee-track">*/}
      {/*    {trustItems.map((item) => (*/}
      {/*      <span key={item}><BadgeCheck size={16} /> {item}</span>*/}
      {/*    ))}*/}
      {/*  </div>*/}
      {/*</div>*/}

      <section className="premium-section pt-0">
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            <SectionIntro eyebrow="The Techneyo Solutions system" title="A practical digital growth stack, not just a pretty website." />
            <div className="grid gap-5 lg:grid-cols-4">
              {solutions.map((solution, index) => (
                <motion.div key={solution.title} variants={fadeUp} custom={index + 1} className="premium-card premium-card-hover p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-200">
                    <solution.icon size={23} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{solution.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">{solution.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/*{dbOffers.length > 0 && (*/}
      {/*  <section className="premium-section bg-white/[0.025]">*/}
      {/*    <div className="section-container">*/}
      {/*      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>*/}
      {/*        <SectionIntro eyebrow="Offers" title="Start small, launch fast, upgrade when the leads begin." text="Clear offer cards help business owners choose the next right step without confusion." />*/}
      {/*        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">*/}
      {/*          {dbOffers.map((offer, index) => {*/}
      {/*            const href = actionHref(offer);*/}
      {/*            const isExternal = href.startsWith("http") || href.startsWith("tel:");*/}
      {/*            const features = offer.detailed_description*/}
      {/*              ? offer.detailed_description.split("\n").map((f) => f.trim()).filter(Boolean)*/}
      {/*              : [];*/}

      {/*            return (*/}
      {/*              <motion.div key={offer.id} variants={fadeUp} custom={index + 1} className="premium-card premium-card-hover flex h-full flex-col p-6">*/}
      {/*                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{offer.offer_type}</p>*/}
      {/*                <h3 className="mt-3 font-display text-2xl font-semibold text-white">{offer.title}</h3>*/}
      {/*                <div className="mt-2 flex items-end gap-3 min-h-[2rem]">*/}
      {/*                  {offer.discount_price || offer.starting_price ? (*/}
      {/*                    <>*/}
      {/*                      <span className="font-display text-2xl font-bold text-orange-200">*/}
      {/*                        {offer.discount_price && offer.starting_price ? "" : "From "}*/}
      {/*                        {formatPriceVal(offer.discount_price || offer.starting_price)}*/}
      {/*                      </span>*/}
      {/*                      {offer.discount_price && offer.starting_price && (*/}
      {/*                        <span className="pb-1 text-sm text-white/35 line-through">{formatPriceVal(offer.starting_price)}</span>*/}
      {/*                      )}*/}
      {/*                    </>*/}
      {/*                  ) : (*/}
      {/*                    <span className="font-display text-2xl font-bold text-orange-200">*/}
      {/*                      {offer.id === "custom-tool" ? "Consultation" : "Custom"}*/}
      {/*                    </span>*/}
      {/*                  )}*/}
      {/*                </div>*/}
      {/*                {offer.short_description && (*/}
      {/*                  <p className="mt-3 text-sm leading-6 text-white/60">{offer.short_description}</p>*/}
      {/*                )}*/}
      {/*                <div className="mt-5 space-y-2 flex-grow">*/}
      {/*                  {features.map((feature) => (*/}
      {/*                    <div key={feature} className="flex items-center gap-2 text-sm text-white/64">*/}
      {/*                      <CheckCircle2 size={15} className="text-emerald-200 shrink-0" />*/}
      {/*                      <span>{feature}</span>*/}
      {/*                    </div>*/}
      {/*                  ))}*/}
      {/*                </div>*/}
      {/*                {offer.valid_till && <CountdownTimer validTill={offer.valid_till} />}*/}
      {/*                {isExternal ? (*/}
      {/*                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="premium-link mt-6" data-offer-name={offer.title} data-cta-location="home_offers">*/}
      {/*                    {offer.button_text || "View offer"} <ArrowRight size={16} />*/}
      {/*                  </a>*/}
      {/*                ) : (*/}
      {/*                  <Link to={href} className="premium-link mt-6" data-offer-name={offer.title} data-cta-location="home_offers">*/}
      {/*                    {offer.button_text || "View offer"} <ArrowRight size={16} />*/}
      {/*                  </Link>*/}
      {/*                )}*/}
      {/*              </motion.div>*/}
      {/*            );*/}
      {/*          })}*/}
      {/*        </div>*/}
      {/*      </motion.div>*/}
      {/*    </div>*/}
      {/*  </section>*/}
      {/*)}*/}

      {/* Interactive Service Matrix Hub */}
      {/*<ServiceMatrix />*/}

      {/* Industry Solutions Showcase */}
      {/*<section className="premium-section bg-white/[0.02]">*/}
      {/*  <div className="section-container">*/}
      {/*    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>*/}
      {/*      <SectionIntro*/}
      {/*        eyebrow="Solutions by Industry"*/}
      {/*        title="Tailored Websites, Mobile Apps & Digital Ads for Your Specific Industry"*/}
      {/*        text="Explore custom solutions, industry pain points solved, and pricing packages built for your business category."*/}
      {/*      />*/}
      {/*      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">*/}
      {/*        {[*/}
      {/*          { slug: "healthcare-clinics", title: "Healthcare & Clinics", desc: "Patient appointment booking, doctor profiles & Google Map #1 ranking", icon: Stethoscope },*/}
      {/*          { slug: "ecommerce-retail", title: "E-Commerce & Retail Stores", desc: "Online shopping store, UPI payment gateway & instant WhatsApp orders", icon: ShoppingBag },*/}
      {/*          { slug: "real-estate", title: "Real Estate & Builders", desc: "High-converting property landing pages & Meta buyer lead ads", icon: Building2 },*/}
      {/*          { slug: "education-coaching", title: "Coaching & Institutes", desc: "Course portals, student demo class registration & result showcases", icon: GraduationCap },*/}
      {/*          { slug: "restaurants-food", title: "Restaurants & Cafes", desc: "QR digital food menus, direct WhatsApp orders & 5-star Google review stands", icon: Utensils },*/}
      {/*          { slug: "local-services", title: "Salons & Local Services", desc: "Local service catalog, appointment slot booking & instant phone call leads", icon: Scissors },*/}
      {/*        ].map((ind, index) => {*/}
      {/*          const IconComp = ind.icon;*/}
      {/*          return (*/}
      {/*            <motion.div key={ind.slug} variants={fadeUp} custom={index + 1}>*/}
      {/*              <Link to={`/industries/${ind.slug}`} className="premium-card premium-card-hover block h-full p-6 group">*/}
      {/*                <div className="flex items-center justify-between mb-4">*/}
      {/*                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-300 group-hover:bg-cyan-500 group-hover:text-white transition-colors">*/}
      {/*                    <IconComp size={24} />*/}
      {/*                  </div>*/}
      {/*                  <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">*/}
      {/*                    View Solution →*/}
      {/*                  </span>*/}
      {/*                </div>*/}
      {/*                <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">*/}
      {/*                  {ind.title}*/}
      {/*                </h3>*/}
      {/*                <p className="mt-2 text-sm leading-6 text-white/60">{ind.desc}</p>*/}
      {/*              </Link>*/}
      {/*            </motion.div>*/}
      {/*          );*/}
      {/*        })}*/}
      {/*      </div>*/}
      {/*      <div className="mt-8 text-center">*/}
      {/*        <Link to="/industries" className="premium-btn premium-btn-ghost inline-flex items-center gap-2">*/}
      {/*          Explore All 6 Industry Solutions <ArrowRight size={16} />*/}
      {/*        </Link>*/}
      {/*      </div>*/}
      {/*    </motion.div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/*<section className="premium-section pt-0">*/}
      {/*  <div className="section-container">*/}
      {/*    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>*/}
      {/*      <SectionIntro*/}
      {/*        eyebrow="Service pages"*/}
      {/*        title="Detailed service pages for website, CRM, SEO, and automation needs."*/}
      {/*        text="Use these pages to understand each service, compare related solutions, and move toward the right contact flow."*/}
      {/*      />*/}
      {/*      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">*/}
      {/*        {servicePages.map((service, index) => (*/}
      {/*          <motion.div key={service.slug} variants={fadeUp} custom={index + 1}>*/}
      {/*            <Link to={servicePath(service.slug)} className="premium-card premium-card-hover block h-full p-5">*/}
      {/*              <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>*/}
      {/*              <p className="mt-3 text-sm leading-6 text-white/60">{service.metaDescription}</p>*/}
      {/*              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100">*/}
      {/*                Learn more <ArrowRight size={15} />*/}
      {/*              </span>*/}
      {/*            </Link>*/}
      {/*          </motion.div>*/}
      {/*        ))}*/}
      {/*      </div>*/}
      {/*      <div className="mt-8 flex flex-wrap justify-center gap-3">*/}
      {/*        <Link to="/website-development-company-ludhiana" className="premium-btn premium-btn-ghost">Worldwide Website Development</Link>*/}
      {/*        <Link to="/resources" className="premium-btn premium-btn-ghost">Read Resources</Link>*/}
      {/*        <Link to="/company-profile" className="premium-btn premium-btn-ghost">Company Profile</Link>*/}
      {/*      </div>*/}
      {/*    </motion.div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/*<section className="premium-section bg-white/[0.025]">*/}
      {/*  <div className="section-container">*/}
      {/*    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>*/}
      {/*      <SectionIntro eyebrow="Process" title="From business conversation to live lead system." />*/}
      {/*      <div className="grid gap-5 lg:grid-cols-4">*/}
      {/*        {process.map((step, index) => (*/}
      {/*          <motion.div key={step.title} variants={fadeUp} custom={index + 1} className="premium-card p-6">*/}
      {/*            <div className="mb-5 flex items-center justify-between">*/}
      {/*              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-300/10 text-purple-100">*/}
      {/*                <step.icon size={21} />*/}
      {/*              </div>*/}
      {/*              <span className="font-mono text-xs text-white/35">0{index + 1}</span>*/}
      {/*            </div>*/}
      {/*            <h3 className="font-display text-xl font-semibold text-white">{step.title}</h3>*/}
      {/*            <p className="mt-3 text-sm leading-6 text-white/60">{step.text}</p>*/}
      {/*          </motion.div>*/}
      {/*        ))}*/}
      {/*      </div>*/}
      {/*    </motion.div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/*<section className="premium-section">*/}
      {/*  <div className="section-container">*/}
      {/*    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>*/}
      {/*      <SectionIntro eyebrow="What we can build" title="Conceptual demos for real business workflows worldwide." />*/}
      {/*      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">*/}
      {/*        {showcases.map((item, index) => (*/}
      {/*          <motion.div key={item.title} variants={fadeUp} custom={index + 1} className="premium-showcase-card">*/}
      {/*            <item.icon size={24} className="text-cyan-200" />*/}
      {/*            <h3 className="mt-5 font-display text-xl font-semibold text-white">{item.title}</h3>*/}
      {/*            <p className="mt-3 text-sm leading-6 text-white/60">{item.text}</p>*/}
      {/*          </motion.div>*/}
      {/*        ))}*/}
      {/*      </div>*/}
      {/*    </motion.div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/* Latest Insights & Articles Section */}
      {recentBlogs.length > 0 && (
        <section className="premium-section py-20 border-t border-white/5 bg-white/[0.015]">
          <div className="section-container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div>
                  <p className="premium-eyebrow">Knowledge Hub & Insights</p>
                  <h2 className="font-display text-3xl font-bold text-white sm:text-5xl mt-2">
                    Latest Insights & Growth Guides
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/65 max-w-xl">
                    Actionable tutorials and case studies to help your business leverage modern web
                    architecture, SEO, and automation.
                  </p>
                </div>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-300 hover:text-white transition-colors"
                >
                  Explore All Articles <ArrowRight size={15} />
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {recentBlogs.map((b, idx) => (
                  <motion.article
                    key={b.id}
                    variants={fadeUp}
                    custom={idx}
                    className="premium-card premium-card-hover flex flex-col justify-between p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md group"
                  >
                    <div>
                      {b.cover_image && (
                        <div className="overflow-hidden rounded-xl h-44 mb-4 border border-white/10">
                          <img
                            src={b.cover_image}
                            alt={b.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs text-white/50 mb-2">
                        <span className="text-cyan-300 font-semibold uppercase tracking-wider text-[11px]">
                          {b.category}
                        </span>
                        <span>{b.reading_time}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-200 transition-colors line-clamp-2">
                        <Link to={`/blog/${b.slug}`}>{b.title}</Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-white/60 mt-2 line-clamp-2 leading-relaxed">
                        {b.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-white/50">{b.author_name}</span>
                      <Link
                        to={`/blog/${b.slug}`}
                        className="font-semibold text-cyan-300 hover:text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                      >
                        Read Article <ArrowRight size={13} />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <ClientsSection />

      <section className="premium-section bg-white/[0.025]">
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            <SectionIntro eyebrow="Social proof ready" title="Built around trust, clarity, and business outcomes." />
            <div className="grid gap-5 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <motion.div key={testimonial.tag} variants={fadeUp} custom={index + 1} className="premium-card p-6">
                  <div className="mb-4 flex gap-1 text-orange-200">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className="fill-current" />)}
                  </div>
                  <p className="text-sm leading-7 text-white/68">"{testimonial.text}"</p>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-cyan-200/70">{testimonial.tag}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="premium-section">
        <div className="section-container">
          <div className="premium-final-cta">
            <div>
              <p className="premium-eyebrow">Ready to grow digitally?</p>
              <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                Your customers are already online. Let’s make sure they find you first.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="premium-btn premium-btn-primary" data-cta-location="home_final_cta">Get Free Consultation</Link>
              <a href="tel:+919988773122" className="premium-btn premium-btn-ghost" data-cta-location="home_final_cta">Call Now</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
