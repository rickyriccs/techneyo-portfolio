import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { businessInfo } from "@/lib/business-info";

/**
 * Minimal, policy-compliant footer for dedicated paid-ad landing pages.
 * Keeps ad traffic focused while providing trust signals and required legal links.
 */
const NominalFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/60 text-card-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-28 items-center justify-center rounded-lg bg-white px-2 py-1 shadow-sm ring-1 ring-slate-200/70">
                <img
                  src="/logo.png"
                  alt="Techneyo Solutions"
                  width={112}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck size={14} /> Verified Business Agency
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We build fast, mobile-friendly websites designed to turn everyday visitors into real phone calls, WhatsApp messages, and paying customers.
            </p>
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#00A0E0]" />
              <span>{businessInfo.address}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Direct Support
              </p>
              <a
                href={businessInfo.phoneHref}
                data-cta-location="nominal_footer"
                className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone size={14} className="text-[#FE6F17]" />
                {businessInfo.phoneDisplay}
              </a>
              <a
                href={`mailto:${businessInfo.email}`}
                data-cta-location="nominal_footer"
                className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail size={14} className="text-[#00A0E0]" />
                {businessInfo.email}
              </a>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock size={14} className="text-muted-foreground" />
                {businessInfo.hoursDisplay}
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Legal &amp; Policies
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <Link to="/privacy-policy" className="transition-colors hover:text-foreground hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="transition-colors hover:text-foreground hover:underline">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/refund-cancellation-policy" className="transition-colors hover:text-foreground hover:underline">
                    Refund &amp; Cancellation Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {year} {businessInfo.name}. All rights reserved.</p>
          <p>Serving businesses across {businessInfo.areaServed}.</p>
        </div>
      </div>
    </footer>
  );
};

export default NominalFooter;
