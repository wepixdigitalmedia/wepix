import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MetaPixelRoutes } from "@/components/MetaPixelRoutes";
import { RouteMeta } from "@/seo/RouteMeta";
import { PageFallback } from "@/components/PageFallback";

// Every page is its own download, so a phone only loads the page it opens.
const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const Manifesto = lazy(() => import("./pages/Manifesto"));
const Contact = lazy(() => import("./pages/Contact"));
const People = lazy(() => import("./pages/People"));
const Abdul = lazy(() => import("./pages/Abdul"));
const Santhosh = lazy(() => import("./pages/Santhosh"));
const Handbook = lazy(() => import("./pages/Handbook"));
const Careers = lazy(() => import("./pages/Careers"));
const Perennial = lazy(() => import("./pages/Perennial"));
const BlogIndex = lazy(() => import("./pages/blog/BlogIndex"));
const BlogPost = lazy(() => import("./pages/blog/BlogPost"));
const Fashion = lazy(() => import("./pages/fashion/Fashion"));
const Kickstarter = lazy(() => import("./pages/fashion/Kickstarter"));
const Scale = lazy(() => import("./pages/fashion/Scale"));
const AIStudio = lazy(() => import("./pages/AIStudio"));
const ShopifyService = lazy(() => import("./pages/fashion/ShopifyService"));
const CaseStudies = lazy(() => import("./pages/fashion/CaseStudies"));
const BookACall = lazy(() => import("./pages/fashion/BookACall"));
const Academy = lazy(() => import("./pages/academy/Academy"));
const Masterclass = lazy(() => import("./pages/fashion/Masterclass"));
const MasterclassThankYou = lazy(() => import("./pages/fashion/MasterclassThankYou"));
const KickstartCourse = lazy(() => import("./pages/fashion/KickstartCourse"));
const AcademyTrack = lazy(() => import("./pages/academy/AcademyTrack"));
const AcademyApply = lazy(() => import("./pages/academy/AcademyApply"));
const AcademySuccess = lazy(() => import("./pages/academy/AcademySuccess"));
const Business = lazy(() => import("./pages/business/Business"));
const AIAgents = lazy(() => import("./pages/business/AIAgents"));
const BusinessContact = lazy(() => import("./pages/business/BusinessContact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Legal = lazy(() => import("./pages/Legal"));
const DataDeletion = lazy(() => import("./pages/DataDeletion"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const WorkProjectDetail = lazy(() => import("./pages/WorkProjectDetail"));

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <MetaPixelRoutes />
          <RouteMeta />
          <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/people" element={<People />} />
            <Route path="/abdul" element={<Abdul />} />
            <Route path="/santhosh" element={<Santhosh />} />
            <Route path="/handbook" element={<Handbook />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/blogs" element={<Navigate to="/blog" replace />} />
            <Route path="/digital-store" element={<Navigate to="/academy" replace />} />
            <Route path="/manifesto" element={<Manifesto />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/perennial" element={<Perennial />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/my-works" element={<MyWorks />} />
            <Route path="/work" element={<Navigate to="/my-works" replace />} />
            <Route path="/work/:slug" element={<WorkProjectDetail />} />
            <Route path="/fashion" element={<Fashion />} />
            <Route path="/fashion/kickstarter" element={<Kickstarter />} />
            <Route path="/fashion/scale" element={<Scale />} />
            <Route path="/fashion/kickstart-course" element={<KickstartCourse />} />
            <Route path="/ai-studio" element={<AIStudio />} />
            <Route path="/fashion/wepixstudio" element={<Navigate to="/ai-studio" replace />} />
            <Route path="/fashion/case-studies" element={<CaseStudies />} />
            <Route path="/fashion/shopify" element={<ShopifyService />} />
            <Route path="/fashion/book" element={<BookACall />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/academy/kickstart-course" element={<Navigate to="/fashion/kickstart-course" replace />} />
            <Route path="/academy/ai-marketing" element={<AcademyTrack slug="ai-marketing" />} />
            <Route path="/academy/ai-design" element={<AcademyTrack slug="ai-design" />} />
            <Route path="/academy/ai-development" element={<AcademyTrack slug="ai-development" />} />
            <Route path="/academy/ai-video-editing" element={<Navigate to="/academy/ai-design" replace />} />
            <Route path="/academy/apply" element={<AcademyApply />} />
            <Route path="/academy/application-success" element={<AcademySuccess />} />
            {/* Retired 9 Nov 2026 (files in .audit/academy-*.retired.tsx) */}
            <Route path="/academy/success" element={<Navigate to="/academy/application-success" replace />} />
            <Route path="/academy/digital-store" element={<Navigate to="/academy" replace />} />
            <Route path="/academy/meta-ads-course" element={<Navigate to="/academy" replace />} />
            <Route path="/academy/community" element={<Navigate to="/academy" replace />} />
            <Route path="/fashion/masterclass" element={<Masterclass />} />
            <Route path="/fashion/masterclass/thank-you" element={<MasterclassThankYou />} />
            <Route path="/academy/webinar" element={<Navigate to="/fashion/masterclass" replace />} />
            <Route path="/academy/masterclass" element={<Navigate to="/fashion/masterclass" replace />} />
            <Route path="/academy/masterclasses" element={<Navigate to="/fashion/masterclass" replace />} />
            <Route path="/masterclass" element={<Navigate to="/fashion/masterclass" replace />} />
            <Route path="/masterclasses" element={<Navigate to="/fashion/masterclass" replace />} />
            <Route path="/business" element={<Business />} />
            <Route path="/business/ai-agents" element={<AIAgents />} />
            <Route path="/business/mentorship" element={<Navigate to="/business" replace />} />
            <Route path="/business/contact" element={<BusinessContact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookie" element={<CookiePolicy />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/data-deletion" element={<DataDeletion />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
  </ThemeProvider>
);

export default App;

