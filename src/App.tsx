import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { AdminAuthProvider } from "@/lib/admin-auth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AdminGuard from "./components/admin/AdminGuard";
import AdminLayout from "./components/admin/AdminLayout";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Offers from "./pages/Offers";
import Tools from "./pages/Tools";
import Contact from "./pages/Contact";
import PolicyPage from "./pages/PolicyPage";
import ServiceDetail from "./pages/ServiceDetail";
import LocalSeoPage from "./pages/LocalSeoPage";
import Resources from "./pages/Resources";
import ResourcePost from "./pages/ResourcePost";
import CompanyProfile from "./pages/CompanyProfile";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import AnalyticsRouteTracker from "./components/AnalyticsRouteTracker";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminResourceList from "./pages/admin/AdminResourceList";
import AdminEnquiries from "./pages/admin/AdminEnquiries";
import AdminLogs from "./pages/admin/AdminLogs";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminServices from "./pages/admin/AdminServices";
import AdminPortfolio from "./pages/admin/AdminPortfolio";
import AdminCaseStudies from "./pages/admin/AdminCaseStudies";
import AdminOffers from "./pages/admin/AdminOffers";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

import OfferDetails from "./pages/OfferDetails";
import Onboarding from "./pages/Onboarding";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminBlogs from "./pages/admin/AdminBlogs";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminClientNeeds from "./pages/admin/AdminClientNeeds";
import AdminVisitors from "./pages/admin/AdminVisitors";
import Blog from "./pages/Blog";
import BlogPostPage from "./pages/BlogPostPage";
import SolutionFinder from "./pages/SolutionFinder";
import CustomPay from "./pages/CustomPay";
import Global from "./pages/Global";

import { PersonalizationProvider } from "@/context/PersonalizationContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import SmartProposalModal from "@/components/interactive/SmartProposalModal";

import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";
import Audit from "./pages/Audit";
import VisitorCheckin from "./pages/VisitorCheckin";

const AppRoutes = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isDedicatedCheckin = location.pathname === "/checkin" || location.pathname === "/visitor-checkin";
  const hideMarketingChrome = isAdminRoute || isDedicatedCheckin;

  return (
    <>
      {!hideMarketingChrome && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:slug" element={<IndustryDetail />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/offers/:slug" element={<OfferDetails />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="/website-audit" element={<Navigate to="/audit" replace />} />
          <Route path="/solution-finder" element={<SolutionFinder />} />
          <Route path="/quiz" element={<Navigate to="/solution-finder" replace />} />
          <Route path="/checkin" element={<VisitorCheckin />} />
          <Route path="/visitor-checkin" element={<Navigate to="/checkin" replace />} />
          <Route path="/pay" element={<CustomPay />} />
          <Route path="/global" element={<Global />} />
          <Route path="/offshore" element={<Navigate to="/global" replace />} />
          <Route path="/hire-developers-india" element={<Navigate to="/global" replace />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolio" element={<CaseStudies />} />
          <Route path="/case-studies" element={<Navigate to="/portfolio" replace />} />
          <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
          <Route path="/techneyo-portfolio" element={<Navigate to="/portfolio" replace />} />
          <Route path="/website-development-company-ludhiana" element={<LocalSeoPage />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<ResourcePost />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<PolicyPage type="terms" />} />
          <Route path="/refund-cancellation-policy" element={<PolicyPage type="refund" />} />
          <Route path="/support" element={<PolicyPage type="support" />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<AdminGuard />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="visitors" element={<AdminVisitors />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="blogs" element={<AdminBlogs />} />
              <Route path="enquiries" element={<AdminEnquiries />} />
              <Route path="client-needs" element={<AdminClientNeeds />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="offers" element={<AdminOffers />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="packages" element={<AdminResourceList type="packages" />} />
              <Route path="tools" element={<AdminResourceList type="tools" />} />
              <Route path="portfolio" element={<AdminPortfolio />} />
              <Route path="case-studies" element={<AdminCaseStudies />} />
              <Route path="logs" element={<AdminLogs />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!hideMarketingChrome && <Footer />}
      {!hideMarketingChrome && <WhatsAppButton />}
      {!hideMarketingChrome && <SmartProposalModal />}
    </>
  );
};

const App = () => (
  <ThemeProvider
    attribute="class"
    defaultTheme="light"
    enableSystem={false}
    storageKey="techneyo-theme"
  >
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AdminAuthProvider>
            <PersonalizationProvider>
              <CurrencyProvider>
                <BrowserRouter>
                  <ScrollToTop />
                  <AnalyticsRouteTracker />
                  <AppRoutes />
                </BrowserRouter>
              </CurrencyProvider>
            </PersonalizationProvider>
          </AdminAuthProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </MotionConfig>
  </ThemeProvider>
);

export default App;
