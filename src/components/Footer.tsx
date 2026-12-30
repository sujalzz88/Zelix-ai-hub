import { Link } from "../router";
import { siteConfig } from "../data/site";
import { LogoMark } from "./LogoMark";

export function Footer() {
  return (
    <footer className="footer-atmosphere pt-20 pb-8 px-3 sm:px-6 lg:px-8 overflow-hidden">
      {/* Pre-Footer Centered CTA */}
      <div className="max-w-3xl mx-auto text-center pb-16 space-y-5">
        <h2 className="font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[#192153] leading-[1.08]">
          Ready to build or grow in Nagpur?
        </h2>
        <p className="text-base sm:text-lg text-[#4A5470] max-w-xl mx-auto leading-relaxed">
          Start with a free 30-minute discovery call covering AI systems, automation sprints, or IT career consultancy.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/contact" className="btn-mono-primary">
            Book Free Consultation
          </Link>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-mono-secondary"
          >
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Together-inspired Floating Rounded White Footer Box */}
      <div className="max-w-[1400px] mx-auto bg-white rounded-[22px] hairline nav-pill-shadow px-6 sm:px-10 lg:px-14 pt-12 pb-6 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 relative z-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <LogoMark className="w-7 h-7" />
              <span className="font-semibold text-lg tracking-[-0.02em] text-[#192153]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm text-[#4A5470] leading-relaxed max-w-xs">
              AI consulting, agentic software engineering, workflow automation, and IT job placement consultancy based in Somalwada, Nagpur.
            </p>
            <address className="not-italic text-xs text-[#4A5470] space-y-1 pt-1">
              <p>{siteConfig.addressLine1},</p>
              <p>{siteConfig.addressLine2}</p>
              <p className="pt-1.5 flex flex-col gap-0.5">
                <a href={siteConfig.phoneHref} className="text-[#192153] font-medium hover:underline">
                  Call: {siteConfig.phoneDisplay}
                </a>
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#192153] font-medium hover:underline">
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
                <a href={siteConfig.emailHref} className="text-[#192153] font-medium hover:underline">
                  {siteConfig.email}
                </a>
              </p>
            </address>
          </div>

          {/* 4 Link Columns */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A5470]">
              Services
            </h2>
            <ul className="space-y-2 text-sm text-[#192153]">
              <li><Link to="/services" className="hover:text-[#825D2E] transition-colors">All services</Link></li>
              <li><Link to="/services/ai-agents-development" className="hover:text-[#825D2E] transition-colors">AI Agents</Link></li>
              <li><Link to="/services/rag-llm-integration" className="hover:text-[#825D2E] transition-colors">RAG &amp; LLMs</Link></li>
              <li><Link to="/services/workflow-automation" className="hover:text-[#825D2E] transition-colors">Automation</Link></li>
              <li><Link to="/services/cloud-ai-mlops" className="hover:text-[#825D2E] transition-colors">Cloud &amp; MLOps</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A5470]">
              Portfolio
            </h2>
            <ul className="space-y-2 text-sm text-[#192153]">
              <li><Link to="/portfolio" className="hover:text-[#825D2E] transition-colors">Case studies</Link></li>
              <li><Link to="/ecosystem" className="hover:text-[#825D2E] transition-colors">Tech ecosystem</Link></li>
              <li><Link to="/testimonials" className="hover:text-[#825D2E] transition-colors">Customer stories</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A5470]">
              Consultancy
            </h2>
            <ul className="space-y-2 text-sm text-[#192153]">
              <li><Link to="/consultancy" className="hover:text-[#825D2E] transition-colors">Nagpur hub</Link></li>
              <li><Link to="/services/it-career-placement-consultancy" className="hover:text-[#825D2E] transition-colors">IT job advisory</Link></li>
              <li><Link to="/insights" className="hover:text-[#825D2E] transition-colors">Insights</Link></li>
              <li><Link to="/faq" className="hover:text-[#825D2E] transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A5470]">
              Company
            </h2>
            <ul className="space-y-2 text-sm text-[#192153]">
              <li><Link to="/about" className="hover:text-[#825D2E] transition-colors">About ZelixAI</Link></li>
              <li><Link to="/contact" className="hover:text-[#825D2E] transition-colors">Contact</Link></li>
              <li><a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#825D2E] transition-colors">LinkedIn</a></li>
              <li><a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#825D2E] transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="border-t border-[#192153]/10 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#4A5470] relative z-10">
          <p>&copy; 2026 ZelixAI Nagpur. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#192153]">Privacy</Link>
            <Link to="/terms" className="hover:text-[#192153]">Terms</Link>
          </div>
        </div>

        {/* Subtle Oversized Ghosted Wordmark along bottom edge (Together.ai signature!) */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none text-center font-semibold tracking-[-0.045em] text-[#192153]/[0.045] leading-[0.78] mt-4 -mb-4 text-[clamp(4.5rem,17vw,14rem)]"
        >
          zelixai.in
        </div>
      </div>
    </footer>
  );
}
