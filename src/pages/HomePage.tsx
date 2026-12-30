import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import heroSculptImg from "../assets/hero-sculpt.jpg";
import ogImageImg from "../assets/og-image.jpg";
import studioOfficeImg from "../assets/studio-office.jpg";
import { Link, useRouter } from "../router";
import { EcosystemMarquee } from "../components/EcosystemMarquee";
import { CapabilitySwitcher } from "../components/CapabilitySwitcher";
import { HingedPortfolioBand } from "../components/HingedPortfolioBand";
import { customerStories } from "../data/company";
import { articles } from "../data/insights";
import { nagpurSearchKeywords } from "../data/site";

const heroStripItems = [
  "Python",
  "Google Gemini",
  "OpenAI",
  "LangGraph",
  "LangChain",
  "LlamaIndex",
  "CrewAI",
  "PyTorch",
  "FastAPI",
  "AWS",
  "Google Cloud",
];

export function HomePage() {
  const { setSeo } = useRouter();

  useEffect(() => {
    setSeo(
      "ZelixAI | AI Consulting, Engineering & IT Consultancy Nagpur",
      "ZelixAI is an AI consulting, software engineering, workflow automation, and IT job placement consultancy in Nagpur. Start with a free initial consultation."
    );
  }, [setSeo]);

  const leadStory = customerStories[0];
  const sideStories = customerStories.slice(1);
  const featuredArticle = articles[0];
  const secondaryArticles = articles.slice(1);

  return (
    <div>
      {/* 1. Hero — Together-inspired airy atmospheric split + 3D sculpture */}
      <section className="hero-atmosphere -mt-[74px] pt-[108px] pb-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[540px]">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-7">
              <Link
                to="/consultancy"
                className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-[7px] bg-[#EAF2FD] hairline text-[13px] font-medium text-[#192153] hover:bg-[#DFECFC] transition-colors"
              >
                <span className="px-2 py-0.5 rounded-[4px] bg-white font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#192153]">
                  Free
                </span>
                <span>Initial 30-min consultation in Nagpur</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#192153]" aria-hidden="true" />
              </Link>

              <h1 className="font-semibold text-[40px] sm:text-[52px] lg:text-[54px] xl:text-[60px] leading-[1.04] tracking-[-0.035em] text-[#192153]">
                <span className="block">Build practical AI</span>
                <span className="block text-[#192153]/40">with Nagpur&rsquo;s team</span>
              </h1>

              <p className="text-[17px] sm:text-[18px] text-[#4A5470] leading-relaxed max-w-[46ch]">
                Production AI agents, document RAG pipelines, workflow automation, and transparent IT job placement consultancy for businesses and freshers.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/portfolio" className="btn-mono-primary">
                  View Portfolio
                </Link>
                <Link to="/contact" className="btn-mono-secondary">
                  Book Consultation
                </Link>
              </div>
            </div>

            {/* Right 3D Sculptural Visual with Crisp Hairline Callout Leaders */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-[590px]">
                <img
                  src={heroSculptImg}
                  alt="Modular architectural sculpture representing AI agents, RAG pipelines, and consultancy systems"
                  className="w-full h-auto mix-blend-multiply brightness-[1.03] contrast-[1.04] select-none [mask-image:radial-gradient(ellipse_78%_76%_at_50%_50%,black_58%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_78%_76%_at_50%_50%,black_58%,transparent_100%)]"
                />

                {/* Top-left callout */}
                <div className="hidden sm:flex flex-col items-start absolute top-[10%] left-[4%] pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#192153]" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#192153]">
                      Production Agents
                    </span>
                  </div>
                  <div className="w-[1px] h-10 bg-[#192153]/25 ml-[2.5px] mt-1" aria-hidden="true" />
                </div>

                {/* Top-right callout */}
                <div className="hidden sm:flex flex-col items-end absolute top-[6%] right-[4%] pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#192153]">
                      RAG &amp; Automation
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BA905E]" aria-hidden="true" />
                  </div>
                  <div className="w-[1px] h-12 bg-[#192153]/25 mr-[2.5px] mt-1" aria-hidden="true" />
                </div>

                {/* Bottom-right callout */}
                <div className="hidden sm:flex flex-col items-end absolute bottom-[10%] right-[6%] pointer-events-none">
                  <div className="w-[1px] h-10 bg-[#192153]/25 mr-[2.5px] mb-1" aria-hidden="true" />
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#192153]">
                      IT &amp; Career Advisory
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#192153]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monochrome Stack Strip anchoring the hero */}
          <div className="mt-10 pt-7 border-t border-[#192153]/10 flex flex-wrap items-center gap-x-7 gap-y-3">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#4A5470] shrink-0">
              Built with
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#192153]/45">
              {heroStripItems.map((name) => (
                <span key={name} className="whitespace-nowrap">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ecosystem & Tech Stack Flow (2-Row Continuous Marquee — PDF Req #6) */}
      <section className="bg-white py-20 lg:py-24 space-y-12">
        <div className="max-w-3xl mx-auto px-5 text-center space-y-4">
          <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.025em] text-[#192153] leading-[1.1]">
            Ecosystem and tech stack in continuous flow
          </h2>
          <p className="text-base text-[#4A5470] leading-relaxed">
            Foundation models, agent frameworks, inference APIs, and cloud infrastructure connected into maintainable production systems.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/ecosystem" className="btn-mono-primary">
              Explore Ecosystem
            </Link>
            <Link to="/services" className="btn-mono-secondary">
              Browse Services
            </Link>
          </div>
        </div>

        <EcosystemMarquee />
      </section>

      {/* 3. Interactive 3-Tab Capability Switcher (Together.ai stack-tabs pattern!) */}
      <section className="bg-gradient-to-b from-white via-[#F9FBFE] to-white py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.025em] text-[#192153] leading-[1.1]">
              One consultancy for AI systems and IT careers
            </h2>
            <p className="text-base text-[#4A5470] leading-relaxed">
              Practical advisory and engineering delivery across autonomous agents, data pipelines, cloud MLOps, and Nagpur job placement support.
            </p>
          </div>

          <CapabilitySwitcher />
        </div>
      </section>

      {/* 4. Deep Navy Hinged Portfolio Band (PDF Req #1) */}
      <HingedPortfolioBand />

      {/* 5. Trusted by Customers Asymmetric Bento (PDF Req #7) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.025em] text-[#192153] leading-[1.1]">
              Trusted by customers
            </h2>
            <p className="text-base text-[#4A5470] leading-relaxed">
              Outcomes reported by business operations leaders and IT professionals working directly with ZelixAI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Wide Left Photo-Backed Feature Story */}
            <article className="lg:col-span-6 relative rounded-[16px] overflow-hidden min-h-[410px] flex flex-col justify-end group">
              <img
                src={studioOfficeImg}
                alt="Contemporary sunlit consultancy meeting room in Nagpur"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#10163B]/92 via-[#10163B]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-7 sm:p-9 space-y-4 text-white">
                <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#10163B]/80 backdrop-blur-sm border border-white/15 font-mono text-[10px] uppercase tracking-[0.08em] text-[#B1D2FA]">
                  {leadStory.company}
                </span>
                <p className="text-xl sm:text-2xl font-medium leading-snug">
                  &ldquo;{leadStory.quote}&rdquo;
                </p>
                <div className="pt-2 flex flex-wrap items-end justify-between gap-4 border-t border-white/15">
                  <div>
                    <p className="font-semibold text-sm">{leadStory.name}</p>
                    <p className="text-xs text-slate-200">{leadStory.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-[#B1D2FA] tabular-nums">{leadStory.metric}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-slate-200">
                      {leadStory.metricLabel}
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Right 2 Portrait Metric Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {sideStories.map((story, idx) => (
                <article
                  key={story.id}
                  className={`rounded-[16px] p-7 flex flex-col justify-between gap-8 hairline ${
                    idx === 0 ? "bg-[#F3F7FD]" : "bg-[#FFFAEE]"
                  }`}
                >
                  <div className="space-y-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">
                      {story.company}
                    </p>
                    <p className="text-5xl font-semibold tracking-[-0.03em] text-[#192153] tabular-nums">
                      {story.metric}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#825D2E]">
                      {story.metricLabel}
                    </p>
                    <p className="text-sm text-[#192153]/85 leading-relaxed">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#192153]/10">
                    <p className="font-semibold text-sm text-[#192153]">{story.name}</p>
                    <p className="text-xs text-[#4A5470]">{story.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="text-center pt-2">
            <Link to="/testimonials" className="btn-mono-secondary">
              View All Customer Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Segmented Hairline Divider */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="segmented-divider" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
      </div>

      {/* 6. Consultancy Nagpur Hub (PDF Req #5 Keywords cleanly framed!) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
              Consultancy Nagpur
            </span>
            <h2 className="font-semibold text-3xl sm:text-4xl tracking-[-0.025em] text-[#192153] leading-[1.1]">
              Straight answers on AI and IT job consultancy in Nagpur
            </h2>
            <p className="text-base text-[#4A5470] leading-relaxed">
              Directory pages listing the “top 10 consultancy business in nagpur” or “top 5 free Job Consultancy in Nagpur” rarely reflect real engineering quality. ZelixAI offers a free initial consultation at our Somalwada office—helping companies deploy automation and helping freshers and IT job seekers prepare honestly.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/consultancy" className="btn-mono-primary">
                Nagpur Consultancy Guide
              </Link>
              <Link to="/contact?service=IT%20Job%20Placement%20%26%20Career%20Consultancy" className="btn-mono-secondary">
                Free Career Call
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F8FAFD] hairline rounded-[14px] p-6 sm:p-8 space-y-4">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#4A5470]">
              Common Nagpur searches addressed in our guide
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#192153]">
              {nagpurSearchKeywords.map((kw) => (
                <li key={kw} className="px-3.5 py-2.5 rounded-[6px] bg-white hairline leading-snug">
                  {kw}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Segmented Hairline Divider */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="segmented-divider" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
      </div>

      {/* 7. Editorial Insights Grid (Together.ai Blog pattern — all cards clickable!) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-semibold text-3xl sm:text-4xl tracking-[-0.025em] text-[#192153]">
              Insights &amp; guides
            </h2>
            <Link to="/insights" className="btn-mono-secondary self-start sm:self-auto">
              All Articles
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Featured Left Article Card */}
            <Link
              to={`/insights/${featuredArticle.slug}`}
              className="lg:col-span-6 rounded-[14px] hairline overflow-hidden bg-white hover:border-[#192153]/30 transition-colors group"
            >
              <img
                src={ogImageImg}
                alt="Layered geometric glass planes graphic representing structured AI architecture"
                className="w-full h-64 sm:h-72 object-cover"
                loading="lazy"
              />
              <div className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#EAF2FD] text-[#192153]">
                    {featuredArticle.tag}
                  </span>
                  <span>{featuredArticle.date}</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-[-0.015em] text-[#192153] group-hover:text-[#825D2E] transition-colors">
                  {featuredArticle.title}
                </h3>
                <p className="text-sm text-[#4A5470] leading-relaxed">{featuredArticle.excerpt}</p>
              </div>
            </Link>

            {/* Stacked Right Horizontal Rows */}
            <div className="lg:col-span-6 divide-y divide-[#192153]/10 border-t border-b border-[#192153]/10">
              {secondaryArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/insights/${art.slug}`}
                  className="py-6 flex flex-col gap-2.5 group"
                >
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">
                    <span className="px-2 py-0.5 rounded-[4px] bg-[#F3F5F8] text-[#192153]">
                      {art.tag}
                    </span>
                    <span>{art.date}</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#192153] group-hover:text-[#825D2E] transition-colors">
                    {art.title}
                  </h3>
                  <p className="text-sm text-[#4A5470] leading-relaxed">{art.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
