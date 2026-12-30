import { useRouter } from "./router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { EcosystemPage } from "./pages/EcosystemPage";
import { ConsultancyPage } from "./pages/ConsultancyPage";
import { InsightsPage } from "./pages/InsightsPage";
import { InsightDetailPage } from "./pages/InsightDetailPage";
import { AboutPage } from "./pages/AboutPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { FaqPage } from "./pages/FaqPage";
import { ContactPage } from "./pages/ContactPage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function RouteView() {
  const { pathname } = useRouter();

  if (pathname === "/") return <HomePage />;
  if (pathname === "/services") return <ServicesPage />;
  if (pathname.startsWith("/services/")) return <ServiceDetailPage serviceId={pathname.slice(10)} />;
  if (pathname === "/portfolio") return <PortfolioPage />;
  if (pathname.startsWith("/portfolio/")) return <ProjectDetailPage projectId={pathname.slice(11)} />;
  if (pathname === "/ecosystem") return <EcosystemPage />;
  if (pathname === "/consultancy") return <ConsultancyPage />;
  if (pathname === "/insights") return <InsightsPage />;
  if (pathname.startsWith("/insights/")) return <InsightDetailPage slug={pathname.slice(10)} />;
  if (pathname === "/about") return <AboutPage />;
  if (pathname === "/testimonials") return <TestimonialsPage />;
  if (pathname === "/faq") return <FaqPage />;
  if (pathname === "/contact") return <ContactPage />;
  if (pathname === "/privacy") return <LegalPage type="privacy" />;
  if (pathname === "/terms") return <LegalPage type="terms" />;
  return <NotFoundPage />;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1633]">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main-content");
          if (main) {
            main.setAttribute("tabindex", "-1");
            main.focus();
            main.scrollIntoView({ behavior: "smooth" });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:px-4 focus:py-2 focus:bg-[#192153] focus:text-white focus:text-xs focus:font-mono focus:rounded-[5px]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <RouteView />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
