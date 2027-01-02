import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Layers,
  MessageSquareText,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  ProblemSearchInfographic,
  DoneForYouInfographic,
  LeadFlowInfographic,
  WhyTechneyoInfographic,
} from "@/components/infographics/StoryboardInfographics";

interface WebsiteStoryboardProps {
  onCtaClick: () => void;
}

const storyboardActs = [
  {
    act: "Act 01",
    label: "Where Most Businesses Lose Customers",
    title: "Customers Search Your Name — And Leave Without Calling",
    description:
      "When someone hears about your business, they check Google or your link first. If they find no website — or a slow, confusing page — they lose trust and message a competitor instead.",
    before: "No clear online home & missed enquiries",
    after: "Instant credibility the moment they tap your link",
    icon: AlertCircle,
    Visual: ProblemSearchInfographic,
    accentClass: "text-[#FE6F17] bg-[#FE6F17]/10 border-[#FE6F17]/30",
    highlights: [
      { icon: Smartphone, text: "Outdated pages look broken on mobile" },
      { icon: PhoneCall, text: "Hard-to-find phone or WhatsApp buttons" },
    ],
  },
  {
    act: "Act 02",
    label: "What We Provide",
    title: "A Complete, Ready-to-Launch Business Website — Done For You",
    description:
      "You don't write code or struggle with templates. We design your pages, organize your services in simple words, connect your WhatsApp & call buttons, and make sure everything works smoothly on every phone.",
    before: "Weeks of DIY frustration & tech jargon",
    after: "Done-for-you website built for non-tech owners",
    icon: Layers,
    Visual: DoneForYouInfographic,
    accentClass: "text-[#00A0E0] bg-[#00A0E0]/10 border-[#00A0E0]/30",
    highlights: [
      { icon: Sparkles, text: "Clean design tailored to your business" },
      { icon: MessageSquareText, text: "Direct WhatsApp, Call & Quote Form built in" },
    ],
  },
  {
    act: "Act 03",
    label: "How We Help Your Business",
    title: "Turn Everyday Visitors Into Real Calls & WhatsApp Leads",
    description:
      "Your website works like your best salesperson 24/7. Visitors immediately understand what you offer, see why they can trust you, and tap one button to enquire — even while you're busy with customers.",
    before: "Relying only on word-of-mouth or manual replies",
    after: "Consistent daily enquiries sent straight to your phone",
    icon: TrendingUp,
    Visual: LeadFlowInfographic,
    accentClass: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    highlights: [
      { icon: Rocket, text: "Fast-loading pages that keep visitors reading" },
      { icon: CheckCircle2, text: "Clear next step on every screen" },
    ],
  },
  {
    act: "Act 04",
    label: "Why Choose Techneyo",
    title: "Plain-English Support, Fast Launch & Affordable Pricing Today",
    description:
      "We speak your language, not tech buzzwords. You get transparent pricing with zero hidden surprises, quick delivery, and a friendly local & global support team that stays with you after launch.",
    before: "Expensive agencies & confusing contracts",
    after: "Affordable pricing today + dedicated support",
    icon: HeartHandshake,
    Visual: WhyTechneyoInfographic,
    accentClass:
      "text-[#011B52] dark:text-cyan-300 bg-[#011B52]/10 dark:bg-cyan-400/10 border-[#011B52]/20 dark:border-cyan-400/30",
    highlights: [
      { icon: ShieldCheck, text: "No hidden costs or surprise renewals" },
      { icon: CheckCircle2, text: "Guided setup from idea to live website" },
    ],
  },
];

/**
 * Scrollable 4-act visual story timeline for /get-website.
 * Pairs plain-English copy with custom animated SVG infographics.
 */
const WebsiteStoryboard = ({ onCtaClick }: WebsiteStoryboardProps) => {
  return (
    <section className="border-y border-border bg-slate-50/70 py-16 dark:bg-white/[0.02] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FE6F17]">
            Your Business Storyboard
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#011B52] dark:text-white sm:text-4xl">
            How We Turn Your Website Into a 24/7 Customer Magnet
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            From fixing missed enquiries to launching a site your customers trust — here is how we help your business grow step by step.
          </p>
        </div>

        {/* Vertical Story Timeline */}
        <div className="relative mt-12 space-y-6 md:space-y-8">
          {/* Vertical connector line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 hidden w-0.5 bg-gradient-to-b from-[#FE6F17]/40 via-[#00A0E0]/40 to-emerald-500/40 md:block"
          />

          {storyboardActs.map((item, idx) => (
            <motion.div
              key={item.act}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative md:pl-16"
            >
              {/* Timeline node */}
              <div
                className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl border shadow-sm md:absolute md:left-0 md:top-6 md:mb-0 ${item.accentClass}`}
              >
                <item.icon size={22} />
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7">
                <div className="grid items-center gap-6 lg:grid-cols-12">
                  {/* Left: Story Copy, Highlights, Before -> After */}
                  <div className="lg:col-span-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#00A0E0]">
                      {item.act} • {item.label}
                    </span>

                    <h3 className="mt-2 font-display text-xl font-bold text-[#011B52] dark:text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {item.highlights.map((hl) => (
                        <div
                          key={hl.text}
                          className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/80 px-3.5 py-2.5 text-xs font-medium text-foreground dark:border-white/10 dark:bg-white/[0.03] sm:text-sm"
                        >
                          <hl.icon size={15} className="shrink-0 text-[#FE6F17]" />
                          <span>{hl.text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid gap-2.5 rounded-xl border border-border bg-slate-50/80 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-2 sm:gap-4">
                      <div className="flex items-start gap-2">
                        <span className="shrink-0 rounded bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">
                          Before
                        </span>
                        <span className="text-muted-foreground">{item.before}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="shrink-0 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                          After
                        </span>
                        <span className="font-semibold text-foreground">{item.after}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Animated SVG Infographic */}
                  <div className="flex items-center justify-center lg:col-span-4">
                    <item.Visual />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* End-of-Timeline CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FE6F17] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FE6F17]/25 transition-all hover:bg-[#e86210] active:scale-[0.99] sm:text-base"
          >
            <span>Get Affordable Pricing Today</span>
            <ArrowRight size={18} />
          </button>
          <p className="text-xs text-muted-foreground">
            Hurry — takes 30 seconds to request your free custom quote.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WebsiteStoryboard;
