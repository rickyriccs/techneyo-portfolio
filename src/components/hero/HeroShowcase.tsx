import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ShowcaseItem {
  id: string;
  num: string;
  label: string;
  title: string;
  caption: string;
  metric: string;
  metricLabel: string;
  image: string;
  href: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: "web",
    num: "01",
    label: "Websites",
    title: "Enterprise Web Platform",
    caption: "0.7s LCP • Editorial UI Architecture",
    metric: "+180%",
    metricLabel: "Organic Traffic",
    image: "/portfolio/b2b-platform.jpg",
    href: "/case-studies/corporate-tech-web",
  },
  {
    id: "software",
    num: "02",
    label: "Software",
    title: "Automated Sales & Pipeline CRM",
    caption: "Custom SaaS • Real-Time Analytics",
    metric: "+35%",
    metricLabel: "Pipeline Velocity",
    image: "/portfolio/crm-dashboard.jpg",
    href: "/case-studies/saas-crm",
  },
  {
    id: "mobile",
    num: "03",
    label: "Mobile",
    title: "On-Demand Service Booking App",
    caption: "60 FPS Native • iOS & Android",
    metric: "4.8★",
    metricLabel: "15k+ Bookings",
    image: "/portfolio/mobile-booking.jpg",
    href: "/case-studies/mobile-commerce",
  },
  {
    id: "api",
    num: "04",
    label: "APIs",
    title: "AI & Automated Checkout Engine",
    caption: "Real-Time Webhooks • Cloud Sync",
    metric: "< 60s",
    metricLabel: "End-to-End Flow",
    image: "/portfolio/api-workflow.jpg",
    href: "/case-studies/whatsapp-api-engine",
  },
];

export const HeroShowcase: React.FC = () => {
  const [active, setActive] = useState<string>("web");
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const current = showcaseItems.find((m) => m.id === active) || showcaseItems[0];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2.5, 2.5]), { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActive((prev) => {
        const idx = showcaseItems.findIndex((m) => m.id === prev);
        return showcaseItems[(idx + 1) % showcaseItems.length].id;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, active]);

  return (
    <div
      className="relative w-full min-w-0"
      style={{ perspective: 1100 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        className="relative rounded-2xl border border-border bg-white p-3 sm:p-4 shadow-[0_24px_60px_-15px_rgba(1,27,82,0.12)] dark:border-white/12 dark:bg-[#06122B]/90 dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
      >
        {/* Editorial Numbered Index Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3 mb-3 dark:border-white/10">
          <div className="flex items-center gap-1 sm:gap-2">
            {showcaseItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={`relative px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-[#011B52] font-semibold dark:text-white"
                      : "text-muted-foreground hover:text-foreground dark:text-slate-400"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#FE6F17] mr-1">{item.num}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="editorialHeroUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#011B52] dark:bg-white overflow-hidden"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    >
                      {!isPaused && !prefersReducedMotion && (
                        <motion.span
                          key={`bar-${active}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 4.5, ease: "linear" }}
                          style={{ transformOrigin: "left" }}
                          className="block h-full w-full bg-[#FE6F17]"
                        />
                      )}
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {current.caption}
          </span>
        </div>

        {/* Tactile Product Visual Frame */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-slate-100 dark:border-white/10 dark:bg-[#020817]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="aspect-[16/10] w-full overflow-hidden"
            >
              <img
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Overlapping Editorial Caption & Metric Card */}
          <div className="flex items-center justify-between gap-4 border-t border-border bg-white/95 px-4 py-3 backdrop-blur-md dark:border-white/10 dark:bg-[#06122B]/95">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#011B52] dark:text-white truncate">
                {current.title}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground">
                {current.metricLabel}: <span className="font-bold text-[#011B52] dark:text-cyan-300">{current.metric}</span>
              </p>
            </div>

            <Link
              to={current.href}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-secondary/70 px-3 py-1.5 text-xs font-semibold text-[#011B52] transition-colors hover:border-[#FE6F17] hover:text-[#FE6F17] dark:border-white/15 dark:bg-white/[0.06] dark:text-white"
            >
              <span>Inspect</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroShowcase;
