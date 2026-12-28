import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Globe2, Cpu, Smartphone, Workflow } from "lucide-react";

type ShowcaseMode = "web" | "software" | "mobile" | "api";

const modes: { id: ShowcaseMode; label: string; icon: React.ElementType; tag: string }[] = [
  { id: "web", label: "Websites", icon: Globe2, tag: "0.7s Load • Responsive UI" },
  { id: "software", label: "Software", icon: Cpu, tag: "Custom SaaS & Dashboards" },
  { id: "mobile", label: "Mobile", icon: Smartphone, tag: "60 FPS iOS & Android" },
  { id: "api", label: "APIs", icon: Workflow, tag: "Real-Time Cloud Sync" },
];

export const HeroShowcase: React.FC = () => {
  const [active, setActive] = useState<ShowcaseMode>("web");
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const current = modes.find((m) => m.id === active) || modes[0];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), { stiffness: 220, damping: 24 });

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
        const idx = modes.findIndex((m) => m.id === prev);
        return modes[(idx + 1) % modes.length].id;
      });
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, active]);

  return (
    <div
      className="relative w-full min-w-0"
      style={{ perspective: 1000 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle Ambient Vector Glow */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#00A0E0]/12 via-transparent to-[#FE6F17]/10 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        className="relative overflow-hidden rounded-3xl border border-border bg-white/90 p-4 sm:p-5 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-white/12 dark:bg-[#06122B]/85 dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
      >
        {/* Clean Single-Row Mode Switcher */}
        <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5 dark:border-white/10">
          <div className="flex items-center gap-1 rounded-xl bg-slate-100/90 p-1 dark:bg-[#020817]/70">
            {modes.map((mode) => {
              const Icon = mode.icon;
              const isActive = active === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActive(mode.id)}
                  className={`relative flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-[#011B52] dark:text-white"
                      : "text-muted-foreground hover:text-foreground dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="heroVectorTab"
                      className="absolute inset-0 overflow-hidden rounded-lg bg-white border border-[#00A0E0]/35 shadow-sm dark:bg-[#0B1E45] dark:border-cyan-400/40"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    >
                      {!isPaused && !prefersReducedMotion && (
                        <motion.span
                          key={`progress-${active}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 4, ease: "linear" }}
                          style={{ transformOrigin: "left" }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00A0E0] to-[#FE6F17]"
                        />
                      )}
                    </motion.div>
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon size={13} className={isActive ? "text-[#00A0E0]" : ""} />
                    <span>{mode.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {current.tag}
          </span>
        </div>

        {/* Interactive Animated Vector Motion Graphic Canvas */}
        <div className="relative mt-4 flex items-center justify-center rounded-2xl border border-border/80 bg-slate-50/70 p-4 sm:p-6 min-h-[300px] sm:min-h-[320px] overflow-hidden dark:border-white/10 dark:bg-[#020817]/65">
          {/* Subtle Vector Dot Grid */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40 dark:opacity-20"
            aria-hidden="true"
          >
            <defs>
              <pattern id="heroDots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" className="fill-slate-300 dark:fill-slate-600" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#heroDots)" />
          </svg>

          <AnimatePresence mode="wait">
            {active === "web" && (
              <motion.svg
                key="vector-web"
                viewBox="0 0 480 280"
                className="relative z-10 w-full max-w-[460px] h-auto"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                {/* Main Browser Vector Frame */}
                <motion.g
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <rect
                    x="30"
                    y="24"
                    width="340"
                    height="220"
                    rx="16"
                    className="fill-white stroke-slate-200 dark:fill-[#0B1E45] dark:stroke-white/15"
                    strokeWidth="2"
                  />
                  {/* Browser Top Bar */}
                  <line
                    x1="30"
                    y1="56"
                    x2="370"
                    y2="56"
                    className="stroke-slate-200 dark:stroke-white/10"
                    strokeWidth="1.5"
                  />
                  <circle cx="52" cy="40" r="4.5" fill="#F43F5E" />
                  <circle cx="68" cy="40" r="4.5" fill="#F59E0B" />
                  <circle cx="84" cy="40" r="4.5" fill="#10B981" />
                  <rect x="115" y="34" width="140" height="12" rx="6" className="fill-slate-100 dark:fill-white/10" />

                  {/* Vector Hero Layout Inside Browser */}
                  <rect x="52" y="76" width="130" height="14" rx="7" fill="#00A0E0" fillOpacity="0.2" />
                  <rect x="52" y="102" width="175" height="16" rx="4" className="fill-[#011B52] dark:fill-white" />
                  <rect x="52" y="126" width="140" height="10" rx="5" className="fill-slate-200 dark:fill-white/20" />
                  <rect x="52" y="144" width="110" height="10" rx="5" className="fill-slate-200 dark:fill-white/20" />

                  {/* Animated CTA Button */}
                  <motion.rect
                    x="52"
                    y="172"
                    width="96"
                    height="28"
                    rx="8"
                    fill="#FE6F17"
                    whileHover={{ scale: 1.05 }}
                  />
                  <rect x="68" y="183" width="64" height="6" rx="3" fill="#FFFFFF" />

                  {/* Right Vector Graphic Card inside Browser */}
                  <rect
                    x="244"
                    y="76"
                    width="106"
                    height="124"
                    rx="12"
                    className="fill-slate-50 stroke-slate-200 dark:fill-[#06122B] dark:stroke-white/10"
                    strokeWidth="1.5"
                  />
                  <motion.path
                    d="M 260 165 Q 285 120 305 140 T 335 100"
                    fill="none"
                    stroke="#00A0E0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />
                  <circle cx="335" cy="100" r="5" fill="#FE6F17" />
                </motion.g>

                {/* Floating Performance Gauge Vector Badge */}
                <motion.g
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                >
                  <rect
                    x="325"
                    y="130"
                    width="128"
                    height="96"
                    rx="16"
                    className="fill-white stroke-[#00A0E0]/40 dark:fill-[#06122B] dark:stroke-cyan-400/40"
                    strokeWidth="2"
                  />
                  <circle
                    cx="389"
                    cy="170"
                    r="24"
                    fill="none"
                    className="stroke-slate-200 dark:stroke-white/10"
                    strokeWidth="5"
                  />
                  <motion.circle
                    cx="389"
                    cy="170"
                    r="24"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="150"
                    initial={{ strokeDashoffset: 150 }}
                    animate={{ strokeDashoffset: 10 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    transform="rotate(-90 389 170)"
                  />
                  <text
                    x="389"
                    y="175"
                    textAnchor="middle"
                    className="fill-[#011B52] dark:fill-white font-mono text-[13px] font-bold"
                  >
                    99+
                  </text>
                  <text
                    x="389"
                    y="211"
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 font-sans text-[10px] font-semibold"
                  >
                    CORE WEB VITALS
                  </text>
                </motion.g>
              </motion.svg>
            )}

            {active === "software" && (
              <motion.svg
                key="vector-software"
                viewBox="0 0 480 280"
                className="relative z-10 w-full max-w-[460px] h-auto"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                {/* SaaS Dashboard Vector Frame */}
                <rect
                  x="28"
                  y="24"
                  width="424"
                  height="232"
                  rx="16"
                  className="fill-white stroke-slate-200 dark:fill-[#0B1E45] dark:stroke-white/15"
                  strokeWidth="2"
                />
                {/* Sidebar */}
                <rect
                  x="28"
                  y="24"
                  width="84"
                  height="232"
                  rx="16"
                  className="fill-[#011B52] dark:fill-[#020817]"
                />
                <circle cx="52" cy="50" r="8" fill="#FE6F17" />
                <rect x="44" y="80" width="52" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.8" />
                <rect x="44" y="102" width="44" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.3" />
                <rect x="44" y="124" width="48" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.3" />
                <rect x="44" y="146" width="40" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.3" />

                {/* Top KPI Vector Cards */}
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${130 + i * 102}, 44)`}>
                    <rect
                      width="92"
                      height="56"
                      rx="10"
                      className="fill-slate-50 stroke-slate-200 dark:fill-[#06122B] dark:stroke-white/10"
                      strokeWidth="1.5"
                    />
                    <rect x="12" y="14" width="40" height="6" rx="3" className="fill-slate-300 dark:fill-white/20" />
                    <rect
                      x="12"
                      y="30"
                      width="56"
                      height="12"
                      rx="4"
                      fill={i === 1 ? "#FE6F17" : "#00A0E0"}
                      fillOpacity="0.85"
                    />
                  </g>
                ))}

                {/* Animated Vector Bar Chart */}
                <rect
                  x="130"
                  y="116"
                  width="296"
                  height="118"
                  rx="12"
                  className="fill-slate-50 stroke-slate-200 dark:fill-[#06122B] dark:stroke-white/10"
                  strokeWidth="1.5"
                />
                {[42, 68, 54, 84, 72, 96, 88].map((h, i) => (
                  <motion.rect
                    key={i}
                    x={152 + i * 38}
                    y={216 - h}
                    width="22"
                    height={h}
                    rx="5"
                    fill={i >= 5 ? "#FE6F17" : "#00A0E0"}
                    fillOpacity={i >= 5 ? 0.9 : 0.75}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    style={{ transformOrigin: "bottom" }}
                  />
                ))}
              </motion.svg>
            )}

            {active === "mobile" && (
              <motion.svg
                key="vector-mobile"
                viewBox="0 0 480 280"
                className="relative z-10 w-full max-w-[460px] h-auto"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                {/* Left Phone Vector */}
                <motion.g
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <rect
                    x="105"
                    y="24"
                    width="126"
                    height="232"
                    rx="22"
                    className="fill-white stroke-[#011B52]/30 dark:fill-[#0B1E45] dark:stroke-white/25"
                    strokeWidth="3"
                  />
                  <rect x="148" y="34" width="40" height="5" rx="2.5" className="fill-slate-300 dark:fill-white/20" />
                  <rect x="121" y="54" width="94" height="58" rx="10" fill="#00A0E0" fillOpacity="0.15" />
                  <circle cx="168" cy="83" r="14" fill="#00A0E0" fillOpacity="0.3" />
                  <circle cx="168" cy="83" r="6" fill="#FE6F17" />
                  <rect x="121" y="126" width="94" height="10" rx="5" className="fill-[#011B52] dark:fill-white" />
                  <rect x="121" y="144" width="70" height="8" rx="4" className="fill-slate-200 dark:fill-white/20" />
                  <rect x="121" y="170" width="94" height="32" rx="8" fill="#FE6F17" />
                  <rect x="145" y="183" width="46" height="6" rx="3" fill="#FFFFFF" />
                  <rect x="121" y="214" width="94" height="24" rx="8" className="fill-slate-100 dark:fill-white/10" />
                </motion.g>

                {/* Right Phone Vector */}
                <motion.g
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <rect
                    x="252"
                    y="38"
                    width="126"
                    height="220"
                    rx="22"
                    className="fill-white stroke-[#00A0E0]/45 dark:fill-[#06122B] dark:stroke-cyan-400/40"
                    strokeWidth="2.5"
                  />
                  <rect x="295" y="48" width="40" height="5" rx="2.5" className="fill-slate-300 dark:fill-white/20" />
                  <rect x="268" y="68" width="94" height="44" rx="10" fill="#10B981" fillOpacity="0.14" />
                  <circle cx="288" cy="90" r="10" fill="#10B981" />
                  <rect x="306" y="84" width="42" height="6" rx="3" className="fill-[#011B52] dark:fill-white" />
                  <rect x="306" y="95" width="28" height="5" rx="2.5" className="fill-slate-300 dark:fill-white/25" />

                  <rect x="268" y="126" width="94" height="48" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-white/5 dark:stroke-white/10" />
                  <motion.path
                    d="M 278 158 L 298 144 L 318 152 L 348 134"
                    fill="none"
                    stroke="#00A0E0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9 }}
                  />
                  <rect x="268" y="188" width="94" height="48" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-white/5 dark:stroke-white/10" />
                  <rect x="280" y="204" width="60" height="7" rx="3.5" className="fill-[#011B52]/70 dark:fill-white/70" />
                  <rect x="280" y="218" width="42" height="6" rx="3" fill="#00A0E0" />
                </motion.g>
              </motion.svg>
            )}

            {active === "api" && (
              <motion.svg
                key="vector-api"
                viewBox="0 0 480 280"
                className="relative z-10 w-full max-w-[460px] h-auto"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                {/* Animated Vector Connection Paths */}
                <motion.path
                  d="M 110 85 C 180 85, 180 140, 240 140"
                  fill="none"
                  stroke="#00A0E0"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.path
                  d="M 110 195 C 180 195, 180 140, 240 140"
                  fill="none"
                  stroke="#FE6F17"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.path
                  d="M 240 140 C 300 140, 300 85, 370 85"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
                <motion.path
                  d="M 240 140 C 300 140, 300 195, 370 195"
                  fill="none"
                  stroke="#00A0E0"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />

                {/* Left Input Nodes */}
                {[
                  { y: 55, label: "Web App", color: "#00A0E0" },
                  { y: 165, label: "Mobile UI", color: "#FE6F17" },
                ].map((node) => (
                  <g key={node.label} transform={`translate(36, ${node.y})`}>
                    <rect
                      width="96"
                      height="60"
                      rx="14"
                      className="fill-white stroke-slate-200 dark:fill-[#0B1E45] dark:stroke-white/15"
                      strokeWidth="2"
                    />
                    <circle cx="24" cy="30" r="8" fill={node.color} fillOpacity="0.2" />
                    <circle cx="24" cy="30" r="4" fill={node.color} />
                    <text
                      x="40"
                      y="34"
                      className="fill-[#011B52] dark:fill-white font-sans text-[11px] font-bold"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}

                {/* Center Core Engine Node */}
                <motion.g
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "240px 140px" }}
                >
                  <circle
                    cx="240"
                    cy="140"
                    r="40"
                    className="fill-[#011B52] stroke-[#00A0E0] dark:fill-[#06122B]"
                    strokeWidth="3"
                  />
                  <text
                    x="240"
                    y="137"
                    textAnchor="middle"
                    className="fill-white font-mono text-[11px] font-bold"
                  >
                    API
                  </text>
                  <text
                    x="240"
                    y="152"
                    textAnchor="middle"
                    className="fill-[#00A0E0] font-mono text-[9px] font-semibold"
                  >
                    CORE
                  </text>
                </motion.g>

                {/* Right Output Nodes */}
                {[
                  { y: 55, label: "Database", color: "#10B981" },
                  { y: 165, label: "AI Engine", color: "#00A0E0" },
                ].map((node) => (
                  <g key={node.label} transform={`translate(348, ${node.y})`}>
                    <rect
                      width="96"
                      height="60"
                      rx="14"
                      className="fill-white stroke-slate-200 dark:fill-[#0B1E45] dark:stroke-white/15"
                      strokeWidth="2"
                    />
                    <circle cx="24" cy="30" r="8" fill={node.color} fillOpacity="0.2" />
                    <circle cx="24" cy="30" r="4" fill={node.color} />
                    <text
                      x="40"
                      y="34"
                      className="fill-[#011B52] dark:fill-white font-sans text-[11px] font-bold"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </motion.svg>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroShowcase;
