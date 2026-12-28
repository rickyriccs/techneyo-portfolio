import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TechLogo {
  name: string;
  color: string;
  svg: React.ReactNode;
}

const techLogos: TechLogo[] = [
  {
    name: "React",
    color: "#00A0E0",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#00A0E0" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#00A0E0" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#00A0E0" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#00A0E0" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#011B52",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <circle cx="12" cy="12" r="10" className="fill-[#011B52] dark:fill-white" />
        <path d="M8.5 16V8l8.5 10.5M15.5 8v5.5" className="stroke-white dark:stroke-[#020817]" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path d="M6.5 11.5h5M9 11.5V18M14 14c0-1.1.9-1.8 2.2-1.8 1 0 1.8.4 2.2 1M14 16.8c.4.7 1.2 1.2 2.3 1.2 1.3 0 2.2-.7 2.2-1.6 0-1-.7-1.4-2.2-1.8-1.4-.4-2.1-.8-2.1-1.7" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Laravel",
    color: "#FF2D20",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M4 7.5L8.5 5l4.5 2.5v5L8.5 15 4 12.5v-5zM13 12.5l4.5-2.5L22 12.5v5L17.5 20 13 17.5v-5zM8.5 15l4.5-2.5M17.5 10V5L13 2.5 8.5 5" stroke="#FF2D20" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Yii",
    color: "#4399D6",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M12 3c4.5 0 8.5 2.8 9 7.2-.3 3.2-2.6 5.8-5.5 6.8L12 21l-1.5-4.2C6.8 15.8 3.5 13 3.5 8.8 3.5 5.4 7.2 3 12 3z" fill="#4399D6" fillOpacity="0.18" stroke="#4399D6" strokeWidth="1.6" />
        <path d="M8.5 8.5L12 13l3.5-4.5" stroke="#FE6F17" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Flutter",
    color: "#02569B",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M14.5 3L5 12.5l3 3L20.5 3h-6z" fill="#45D1FD" />
        <path d="M14.5 12.5L9.5 17.5l5 5h6l-5-5 5-5h-6z" fill="#02569B" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    color: "#339933",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3L12 2.5z" stroke="#339933" strokeWidth="1.7" fill="#339933" fillOpacity="0.12" />
        <path d="M9.5 14.5V9.5l5 5V9.5" stroke="#339933" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "PHP",
    color: "#777BB4",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="6" fill="#777BB4" />
        <path d="M7 14V10h1.8c1 0 1.6.5 1.6 1.3s-.6 1.3-1.6 1.3H7m5-2.6v4m0-2h2v2m2.5 0V10h1.8c1 0 1.6.5 1.6 1.3s-.6 1.3-1.6 1.3h-1.8" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    color: "#336791",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="#336791" strokeWidth="1.6" fill="#336791" fillOpacity="0.15" />
        <path d="M5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11" stroke="#336791" strokeWidth="1.6" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="#336791" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: "MySQL",
    color: "#00758F",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M4 17c2-5 5-9 9-10 2-.5 4 .5 5.5 2.5-1.5 0-2.8.8-3.5 2 1.8.4 3.5 1.5 4.5 3.5-2.5-.5-4.5.2-6 1.5" stroke="#00758F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="15.5" cy="9.5" r="1" fill="#F29111" />
      </svg>
    ),
  },
  {
    name: "Docker",
    color: "#2496ED",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <rect x="4" y="10" width="3" height="2.5" fill="#2496ED" />
        <rect x="8" y="10" width="3" height="2.5" fill="#2496ED" />
        <rect x="12" y="10" width="3" height="2.5" fill="#2496ED" />
        <rect x="8" y="6.5" width="3" height="2.5" fill="#2496ED" />
        <rect x="12" y="6.5" width="3" height="2.5" fill="#2496ED" />
        <path d="M2.5 14h16.5c1.5 0 2.5-1 2.8-2.2-.8-.3-1.8-.2-2.3.3-.2-1-.9-1.8-1.8-2.1-.6 1-.4 2.2.3 3H2.5c0 3.5 2.8 6 7 6 4.8 0 8.5-2.5 9.8-6" stroke="#2496ED" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    color: "#06B6D4",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z" fill="#06B6D4" />
      </svg>
    ),
  },
  {
    name: "AWS Cloud",
    color: "#FE6F17",
    svg: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none">
        <path d="M6.5 14.5h11a3.5 3.5 0 0 0 .5-6.95A5 5 0 0 0 8.3 6.2 4 4 0 0 0 6.5 14.5z" stroke="#FE6F17" strokeWidth="1.6" fill="#FE6F17" fillOpacity="0.1" />
        <path d="M5 17.5c4.5 2 9.5 2 14 0" stroke="#011B52" className="dark:stroke-white" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const LogoPill = ({ item }: { item: TechLogo }) => (
  <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#011B52] shadow-sm transition-colors hover:border-[#00A0E0]/50 dark:border-white/10 dark:bg-[#06122B]/80 dark:text-slate-200 dark:hover:border-cyan-400/40">
    {item.svg}
    <span>{item.name}</span>
  </div>
);

export const TechStackMarquee: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        {techLogos.map((item) => (
          <LogoPill key={item.name} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-8 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex w-max items-center gap-3 py-1"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...techLogos, ...techLogos].map((item, idx) => (
          <LogoPill key={`${item.name}-${idx}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
};
