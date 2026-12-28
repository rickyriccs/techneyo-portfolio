import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, MessageCircle, X, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { businessInfo } from "@/lib/business-info";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ThemeToggle } from "@/components/ThemeToggle";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    const [pathname, hash] = path.split("#");
    return location.pathname === pathname && (!hash || location.hash === `#${hash}`);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 sm:px-6 pt-2 sm:pt-3 transition-all duration-300">
      <div
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          isScrolled
            ? "border-border/90 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/15 dark:bg-[#06122B]/90 dark:shadow-[0_12px_36px_0_rgba(1,27,82,0.6)]"
            : "border-border/70 bg-white/75 shadow-sm backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#06122B]/75 dark:shadow-[0_8px_30px_0_rgba(1,27,82,0.35)]"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          {/* Logo & Availability Status */}
          <div className="flex items-center gap-3">
            <Link to="/" className="group flex items-center gap-2">
              <div className="flex h-10 w-32 sm:w-36 items-center justify-center rounded-lg bg-white px-2 py-1 shadow-[0_0_15px_rgba(0,160,224,0.2)] transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src="/logo.png"
                  alt="Techneyo Solutions Logo"
                  width={144}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
            </Link>

            {/* Subtle Availability Dot */}
            {/*<div className="hidden lg:flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">*/}
            {/*  <span className="relative flex h-1.5 w-1.5">*/}
            {/*    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />*/}
            {/*    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />*/}
            {/*  </span>*/}
            {/*  <span>Available for Q1/Q2</span>*/}
            {/*</div>*/}
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                    active
                      ? "text-[#011B52] dark:text-white"
                      : "text-slate-600 hover:text-[#011B52] hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.06]"
                  }`}
                >
                  {/* Sliding active pill indicator */}
                  {active && (
                    <motion.div
                      layoutId="navActiveIndicator"
                      className="absolute inset-0 rounded-lg bg-[#00A0E0]/10 border border-[#00A0E0]/30 dark:bg-white/[0.1] dark:border-cyan-400/30 dark:shadow-[0_0_15px_rgba(0,160,224,0.2)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />

            <Link to="/contact">
              <MagneticButton
                variant="primary"
                className="py-2 px-4 text-xs shadow-brand-orange"
              >
                <Calendar size={13} />
                <span>Book Strategy Call</span>
              </MagneticButton>
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 xl:hidden">
            <div className="md:hidden">
              <ThemeToggle />
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
              className="rounded-xl border border-border bg-secondary/70 p-2 text-foreground transition-colors hover:bg-secondary dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-border px-4 py-4 dark:border-white/[0.08] xl:hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#00A0E0]/10 text-[#011B52] border border-[#00A0E0]/30 font-semibold dark:bg-cyan-500/20 dark:text-cyan-200 dark:border-cyan-500/30"
                          : "text-slate-600 hover:bg-slate-100 hover:text-[#011B52] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Mobile CTAs */}
              <div className="mt-4 flex flex-col sm:flex-row gap-2 border-t border-border pt-3 dark:border-white/[0.08]">
                <Link to="/contact" className="w-full">
                  <button className="btn-brand-primary w-full py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-2">
                    <Calendar size={14} />
                    <span>Book Strategy Call</span>
                  </button>
                </Link>
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 transition-all dark:text-emerald-300"
                >
                  <MessageCircle size={15} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
