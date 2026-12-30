import { useEffect, useState } from "react";
import ogImageImg from "../assets/og-image.jpg";
import { Link, useRouter } from "../router";
import { projects } from "../data/portfolio";
import { ProjectCategory } from "../types";

const cats: Array<"All" | ProjectCategory> = [
  "All",
  "AI Agents",
  "RAG Systems",
  "Computer Vision",
  "Predictive Analytics",
  "Legal AI",
  "Healthcare AI",
  "Finance AI",
];

export function PortfolioPage() {
  const { setSeo } = useRouter();
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  useEffect(() => {
    setSeo(
      "Portfolio & AI Case Studies | ZelixAI Nagpur",
      "Explore ZelixAI's portfolio of autonomous AI agents, RAG pipelines, computer vision QA, churn prediction, legal review, healthcare OCR, and fraud detection systems."
    );
  }, [setSeo]);

  const list = selected === "All" ? projects : projects.filter((p) => p.category === selected);

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
              Portfolio
            </span>
            <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153] leading-[1.05]">
              Case studies &amp;{" "}
              <span className="text-[#192153]/40">shipped systems</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5470] max-w-xl leading-relaxed">
              Seven reference AI architectures with pipeline flows, source code blueprints, and reported operational outcomes.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={ogImageImg}
              alt="Frosted geometric glass planes graphic representing ZelixAI portfolio"
              className="w-full h-56 object-cover rounded-[14px] hairline"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio">
            {cats.map((c) => {
              const active = c === selected;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(c)}
                  className={`px-3.5 py-2 rounded-[6px] font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                    active ? "bg-[#192153] text-white" : "bg-[#F3F5F8] text-[#192153] hover:bg-[#E4E9F2]"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {list.map((proj, idx) => (
              <article
                key={proj.id}
                className={`rounded-[14px] bg-white hairline hover:border-[#192153]/30 p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors ${
                  idx === 0 && list.length % 2 === 1 ? "md:col-span-2 bg-[#F8FAFD]" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#EAF2FD] font-mono text-[10px] uppercase tracking-[0.07em] text-[#192153]">
                      {proj.badge}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#825D2E] tabular-nums">
                      {proj.impactHeadline}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold tracking-[-0.015em] text-[#192153]">
                    <Link to={`/portfolio/${proj.id}`} className="hover:text-[#825D2E] transition-colors">
                      {proj.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5470] leading-relaxed">{proj.summary}</p>
                </div>

                <div className="pt-5 border-t border-[#192153]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-[4px] bg-[#F3F5F8] font-mono text-[10px] uppercase tracking-[0.05em] text-[#192153]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link to={`/portfolio/${proj.id}`} className="btn-mono-secondary h-[36px] text-[11px]">
                    Inspect
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
