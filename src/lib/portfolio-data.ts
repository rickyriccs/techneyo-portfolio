import { supabase } from "@/lib/supabase";

export const projectCategories = [
  "All Solutions",
  "Websites",
  "Business Software",
  "AI & Automation",
  "Mobile Apps",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface CaseStudyItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All Solutions">;
  industry: string;
  tag: string;
  featured?: boolean;
  heroMetric: string;
  heroMetricLabel: string;
  timeline: string;
  accent: "cyan" | "orange" | "navy";
  problem: string;
  solution: string;
  result: string;
  impactStats: { label: string; value: string }[];
  stack: string[];
  previewUrl: string;
  imageUrl?: string;
}

export const portfolioCaseStudies: CaseStudyItem[] = [
  {
    id: "corporate-tech-web",
    title: "High-Converting B2B Corporate Platform",
    category: "Websites",
    industry: "B2B & Enterprise Services",
    tag: "Website & UI/UX",
    featured: true,
    heroMetric: "+180%",
    heroMetricLabel: "Organic Traffic & Enquiries",
    timeline: "18 Days",
    accent: "cyan",
    problem:
      "An outdated, slow website generated near-zero client calls and caused prospective design buyers to question credibility.",
    solution:
      "Designed a crisp, light-first Swiss-Tech interface with interactive service previews, sub-second page loads, and instant WhatsApp + booking routing.",
    result: "Boosted Google visitors by 180% and generated 4x more qualified client enquiries within 60 days.",
    impactStats: [
      { label: "Lead Lift", value: "4.0x" },
      { label: "LCP Speed", value: "0.7s" },
      { label: "Bounce Drop", value: "-42%" },
    ],
    stack: ["React 18", "TypeScript", "Framer Motion", "Tailwind CSS"],
    previewUrl: "https://preview.techneyo.com/b2b-corporate",
    imageUrl: "/portfolio/b2b-platform.jpg",
  },
  {
    id: "saas-crm",
    title: "Automated Lead & Sales CRM Dashboard",
    category: "Business Software",
    industry: "Multi-Branch Sales Teams",
    tag: "Web App & CRM",
    featured: true,
    heroMetric: "+35%",
    heroMetricLabel: "Lead-to-Close Conversion",
    timeline: "24 Days",
    accent: "orange",
    problem:
      "Sales reps were losing track of enquiries across spreadsheets and missed follow-ups, causing preventable revenue leakage.",
    solution:
      "Engineered a clean role-based CRM dashboard with automatic lead assignment, instant WhatsApp alerts, and live pipeline analytics.",
    result: "Increased lead conversion by 35% across 20+ active business teams.",
    impactStats: [
      { label: "Conversion", value: "+35%" },
      { label: "Response", value: "< 2 min" },
      { label: "Teams Live", value: "20+" },
    ],
    stack: ["React", "Supabase", "PostgreSQL", "WhatsApp API"],
    previewUrl: "https://preview.techneyo.com/sales-crm",
    imageUrl: "/portfolio/crm-dashboard.jpg",
  },
  {
    id: "mobile-commerce",
    title: "On-Demand Service Booking Mobile App",
    category: "Mobile Apps",
    industry: "Home & Field Services",
    tag: "iOS & Android App",
    featured: true,
    heroMetric: "4.8★",
    heroMetricLabel: "App Store Rating (15k+ Bookings)",
    timeline: "32 Days",
    accent: "navy",
    problem:
      "Customers had to call dispatchers manually to book technicians and had zero visibility into arrival times or pricing.",
    solution:
      "Launched a smooth cross-platform mobile app featuring 3-tap service booking, live map tracking, and instant UPI/card checkout.",
    result: "Achieved a 4.8/5 rating with over 15,000 completed customer bookings.",
    impactStats: [
      { label: "App Rating", value: "4.8 / 5" },
      { label: "Bookings", value: "15,000+" },
      { label: "Rebook Rate", value: "68%" },
    ],
    stack: ["Flutter", "Dart", "Google Maps", "Razorpay"],
    previewUrl: "https://preview.techneyo.com/service-app",
    imageUrl: "/portfolio/mobile-booking.jpg",
  },
  {
    id: "whatsapp-api-engine",
    title: "Instant WhatsApp AI Checkout & UPI Engine",
    category: "AI & Automation",
    industry: "D2C & Retail Commerce",
    tag: "AI & WhatsApp Flow",
    featured: true,
    heroMetric: "60 sec",
    heroMetricLabel: "End-to-End Order Checkout",
    timeline: "14 Days",
    accent: "orange",
    problem:
      "Manual WhatsApp ordering required staff to type payment links and copy addresses by hand, taking 10+ minutes per customer.",
    solution:
      "Built an automated WhatsApp AI flow that collects order items, sends instant UPI payment links, and syncs confirmed orders to the dashboard.",
    result: "Cut customer checkout time from 10 minutes to under 60 seconds with 24/7 availability.",
    impactStats: [
      { label: "Checkout", value: "< 60s" },
      { label: "Auto-Handled", value: "84%" },
      { label: "Cart Recovery", value: "+28%" },
    ],
    stack: ["WhatsApp Cloud API", "Node.js", "AI Agents", "UPI / Stripe"],
    previewUrl: "https://preview.techneyo.com/whatsapp-checkout",
    imageUrl: "/portfolio/api-workflow.jpg",
  },
  {
    id: "b2b-portal",
    title: "B2B Wholesale Ordering Portal",
    category: "Business Software",
    industry: "Distribution & Manufacturing",
    tag: "B2B Portal",
    heroMetric: "-75%",
    heroMetricLabel: "Order Processing Time",
    timeline: "26 Days",
    accent: "cyan",
    problem:
      "Distributors were taking orders via phone calls and paper slips, leading to pricing errors and delayed dispatches.",
    solution:
      "Built a self-service dealer portal with live stock visibility, tiered wholesale pricing, and instant PDF GST invoice generation.",
    result: "Cut order processing time by 75% and eliminated 90% of manual order entry mistakes.",
    impactStats: [
      { label: "Speed Gain", value: "75% faster" },
      { label: "Error Drop", value: "-90%" },
      { label: "24/7 Orders", value: "100%" },
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "PDF Engine"],
    previewUrl: "https://preview.techneyo.com/b2b-wholesale",
    imageUrl: "/portfolio/b2b-wholesale.jpg",
  },
  {
    id: "food-ordering",
    title: "Direct Restaurant Ordering & Kitchen Sync",
    category: "Websites",
    industry: "Hospitality & Food",
    tag: "Direct E-Commerce",
    heroMetric: "+25%",
    heroMetricLabel: "Net Margin Saved",
    timeline: "16 Days",
    accent: "orange",
    problem:
      "High third-party delivery app commissions (up to 30%) were eroding restaurant profit margins on every order.",
    solution:
      "Designed a mobile-first direct ordering storefront with live kitchen display sync, WhatsApp order alerts, and instant UPI checkout.",
    result: "Saved restaurants 25% in aggregator commissions and drove 40% repeat direct orders.",
    impactStats: [
      { label: "Fee Saved", value: "25%" },
      { label: "Repeat Orders", value: "40%" },
      { label: "Mobile Speed", value: "98/100" },
    ],
    stack: ["React", "Tailwind CSS", "UPI Gateway", "WebSockets"],
    previewUrl: "https://preview.techneyo.com/direct-ordering",
    imageUrl: "/portfolio/direct-ordering.jpg",
  },
  {
    id: "ai-assistant",
    title: "24/7 AI Customer Support & Triage Bot",
    category: "AI & Automation",
    industry: "SaaS & Healthcare",
    tag: "AI Assistant",
    heroMetric: "80%",
    heroMetricLabel: "Routine Queries Automated",
    timeline: "12 Days",
    accent: "cyan",
    problem:
      "Support teams were overwhelmed answering the same pricing, status, and onboarding questions hundreds of times daily.",
    solution:
      "Deployed a knowledge-grounded AI assistant across web chat and WhatsApp that resolves common questions in under 2 seconds.",
    result: "Handled 80% of routine customer questions automatically while escalating complex cases cleanly.",
    impactStats: [
      { label: "Auto-Resolved", value: "80%" },
      { label: "Reply Latency", value: "1.8s" },
      { label: "CSAT Score", value: "96%" },
    ],
    stack: ["Gemini / OpenAI", "RAG Vector DB", "React Widget", "Webhooks"],
    previewUrl: "https://preview.techneyo.com/ai-support",
    imageUrl: "/portfolio/ai-support.jpg",
  },
  {
    id: "business-erp",
    title: "Multi-Store Inventory & Billing Manager",
    category: "Business Software",
    industry: "Multi-Location Retail",
    tag: "Cloud Dashboard",
    heroMetric: "100%",
    heroMetricLabel: "Real-Time Stock Clarity",
    timeline: "28 Days",
    accent: "navy",
    problem:
      "Store owners lacked real-time visibility into inventory and daily cashflow across 5 separate branch locations.",
    solution:
      "Engineered a unified cloud dashboard connecting POS billing counters, stock transfers, and automated daily profit/loss summaries.",
    result: "Gave owners 100% real-time stock clarity and prevented costly branch stockouts.",
    impactStats: [
      { label: "Branches Synced", value: "5 Live" },
      { label: "Stockouts", value: "0%" },
      { label: "Report Time", value: "Instant" },
    ],
    stack: ["React", "Express / MySQL", "Recharts", "Role Auth"],
    previewUrl: "https://preview.techneyo.com/multi-store-erp",
    imageUrl: "/portfolio/multi-store-erp.jpg",
  },
  {
    id: "table-reservation",
    title: "Automated Table & Appointment Booking Engine",
    category: "Business Software",
    industry: "Clinics, Salons & Dining",
    tag: "Booking Engine",
    heroMetric: "-60%",
    heroMetricLabel: "No-Show & Missed Bookings",
    timeline: "14 Days",
    accent: "cyan",
    problem:
      "Manual phone bookings caused double-booked slots, missed calls after hours, and high customer no-show rates.",
    solution:
      "Built an interactive calendar booking flow with automated WhatsApp reminders and optional advance deposit collection.",
    result: "Reduced missed appointments by 60% and eliminated manual weekend scheduling.",
    impactStats: [
      { label: "No-Shows", value: "-60%" },
      { label: "24/7 Booking", value: "Active" },
      { label: "Admin Saved", value: "12h/wk" },
    ],
    stack: ["React", "Calendar Sync", "WhatsApp Reminders", "Razorpay"],
    previewUrl: "https://preview.techneyo.com/booking-engine",
    imageUrl: "/portfolio/booking-engine.jpg",
  },
];

interface CaseStudyRow {
  id: string;
  title: string;
  category: string;
  industry: string;
  tag: string;
  is_featured: boolean | number;
  is_published?: boolean | number;
  hero_metric: string;
  hero_metric_label: string;
  timeline: string;
  accent: string;
  problem: string;
  solution: string;
  result: string;
  impact_stats: unknown;
  stack: unknown;
  preview_url: string;
  image_url?: string | null;
  display_order?: number;
}

const normalizeCategory = (cat: string): CaseStudyItem["category"] => {
  if (cat === "Websites" || cat === "Business Software" || cat === "AI & Automation" || cat === "Mobile Apps") {
    return cat;
  }
  return "Websites";
};

const normalizeAccent = (accent: string): CaseStudyItem["accent"] => {
  if (accent === "cyan" || accent === "orange" || accent === "navy") {
    return accent;
  }
  return "cyan";
};

const parseJsonArray = <T,>(val: unknown, fallback: T[]): T[] => {
  if (Array.isArray(val)) return val as T[];
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? (parsed as T[]) : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
};

export async function fetchCaseStudies(options?: { featuredOnly?: boolean }): Promise<CaseStudyItem[]> {
  if (!supabase) {
    return options?.featuredOnly
      ? portfolioCaseStudies.filter((p) => p.featured)
      : portfolioCaseStudies;
  }

  try {
    const { data, error } = await supabase
      .from("case_studies")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: false });

    if (error || !data || data.length === 0) {
      return options?.featuredOnly
        ? portfolioCaseStudies.filter((p) => p.featured)
        : portfolioCaseStudies;
    }

    const mapped: CaseStudyItem[] = (data as CaseStudyRow[]).map((row) => ({
      id: row.id,
      title: row.title,
      category: normalizeCategory(row.category),
      industry: row.industry || "",
      tag: row.tag || row.category,
      featured: Boolean(row.is_featured),
      heroMetric: row.hero_metric || "",
      heroMetricLabel: row.hero_metric_label || "",
      timeline: row.timeline || "",
      accent: normalizeAccent(row.accent),
      problem: row.problem || "",
      solution: row.solution || "",
      result: row.result || "",
      impactStats: parseJsonArray<{ label: string; value: string }>(row.impact_stats, []),
      stack: parseJsonArray<string>(row.stack, []),
      previewUrl: row.preview_url || "",
      imageUrl: row.image_url || undefined,
    }));

    if (options?.featuredOnly) {
      const featured = mapped.filter((m) => m.featured);
      return featured.length > 0 ? featured : mapped.slice(0, 4);
    }

    return mapped;
  } catch {
    return options?.featuredOnly
      ? portfolioCaseStudies.filter((p) => p.featured)
      : portfolioCaseStudies;
  }
}

export async function fetchCaseStudyById(id: string): Promise<CaseStudyItem | null> {
  const all = await fetchCaseStudies();
  return all.find((item) => item.id === id) || null;
}
