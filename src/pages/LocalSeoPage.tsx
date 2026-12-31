import { Link } from "react-router-dom";
import { ArrowRight, Building2, CheckCircle2, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { HeroBackgroundMotion } from "@/components/hero/HeroBackgroundMotion";
import PageMeta from "@/components/PageMeta";
import SeoCta from "@/components/SeoCta";
import { businessInfo } from "@/lib/business-info";
import { servicePages, servicePath } from "@/lib/seo-content";
import { breadcrumbSchema, graphSchema, localBusinessSchema } from "@/lib/schema";

const audiences = ["Shops", "Service providers", "Startups", "Consultants", "Clinics", "Institutes", "Manufacturers", "Small and medium businesses"];
const system = [
  "website designer in India",
  "business website development in India",
  "CRM development company in India",
  "SEO services in India",
  "business automation services India",
  "software company in India",
  "IT solutions company in India",
  "landing page designer India",
];

const ludhianaBusinessSchema = {
  ...localBusinessSchema,
  "@type": "LocalBusiness",
  name: "Techneyo Solutions - Website Development Company in Ludhiana",
  url: `${businessInfo.website}/website-development-company-ludhiana`,
  telephone: businessInfo.phoneDisplay,
  email: businessInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ludhiana",
    addressLocality: "Ludhiana",
    addressRegion: "Punjab",
    postalCode: "141001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "30.9010",
    longitude: "75.8573",
  },
  areaServed: ["Ludhiana", "Punjab", "Chandigarh", "India"],
  priceRange: "₹₹",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "11:00",
      closes: "19:00",
    },
  ],
};

const LocalSeoPage = () => {
  const schema = graphSchema(
    ludhianaBusinessSchema,
    breadcrumbSchema([
      { name: "Home", url: businessInfo.website },
      { name: "Website Development Company in Ludhiana", url: `${businessInfo.website}/website-development-company-ludhiana` },
    ]),
  );

  return (
    <div className="public-premium min-h-screen overflow-hidden text-white">
      <PageMeta
        title="Top Website Development Company in Ludhiana | Techneyo Solutions"
        description="Looking for the best website development company in Ludhiana, Punjab? Techneyo Solutions builds fast, lead-generating business websites, CRM software, and WhatsApp automation for local businesses."
        keywords="website development company ludhiana, web designer ludhiana, website development punjab, best it company ludhiana, business website design ludhiana, lead generation website ludhiana"
        canonicalPath="/website-development-company-ludhiana"
        schema={schema}
      />
      <section className="premium-hero relative overflow-hidden pb-16 pt-32">
        <HeroBackgroundMotion />
        <div className="section-container relative z-10">
          <Breadcrumbs items={[{ label: "Home", path: "/" }, { label: "Ludhiana Website Development", path: "/website-development-company-ludhiana" }]} />
          <div className="max-w-4xl">
            <p className="premium-eyebrow">Local Presence & Pan-India Scale</p>
            <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              Website Development Company in Ludhiana for Growing Businesses
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/68">
              Techneyo Solutions helps businesses in Ludhiana, Punjab, and across India grow with modern business websites, CRM systems, WhatsApp enquiry automation, local Google rankings, and digital sales funnels.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="premium-btn premium-btn-primary">
                Discuss Website Project <ArrowRight size={18} />
              </Link>
              <a href={businessInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="premium-btn premium-btn-ghost">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="premium-section pt-8">
        <div className="section-container space-y-8">
          <div className="premium-card p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <MapPin className="mb-4 text-cyan-200" size={28} />
                <h2 className="font-display text-3xl font-bold text-white">Digital presence for businesses across India</h2>
                <p className="mt-4 leading-8 text-white/64">
                  Customers often check Google, websites, social profiles, and WhatsApp availability before contacting a business. A clear website helps businesses present services, contact details, FAQs, and trust-building information in one place.
                </p>
                <p className="mt-4 leading-8 text-white/64">
                  Techneyo Solutions works with shops, service providers, institutes, clinics, manufacturers, consultants, startups, and India-wide businesses that need a practical digital growth system: website plus WhatsApp, CRM, SEO, and dashboards where needed. The aim is simple: help customers understand your business and contact you faster.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {audiences.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.045] p-4 text-white/68">
                    <Building2 size={17} className="shrink-0 text-cyan-200" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {system.map((item) => (
              <div key={item} className="premium-card p-5">
                <CheckCircle2 className="mb-4 text-emerald-200" size={22} />
                <h3 className="font-display text-xl font-bold text-white">{item}</h3>
                <p className="mt-3 text-sm leading-6 text-white/62">
                  Planned naturally as part of a connected online presence so your website can support discovery, trust, lead capture, follow-up, and business operations without keyword stuffing.
                </p>
              </div>
            ))}
          </div>

          <section>
            <h2 className="mb-5 font-display text-3xl font-bold text-white">Services for India-wide businesses</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {servicePages.slice(0, 8).map((service) => (
                <Link key={service.slug} to={servicePath(service.slug)} className="premium-card premium-card-hover p-5">
                  <h3 className="font-display text-lg font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/58">{service.metaDescription}</p>
                </Link>
              ))}
            </div>
          </section>

          <SeoCta title="Need a website development company in Ludhiana?" />
        </div>
      </section>
    </div>
  );
};

export default LocalSeoPage;
