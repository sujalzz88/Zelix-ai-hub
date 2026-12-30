import { useEffect, useState } from "react";
import { Link, useRouter } from "../router";
import { EcosystemMarquee } from "../components/EcosystemMarquee";
import { technologies } from "../data/ecosystem";
import { TechLogo } from "../components/TechLogos";

export function EcosystemPage() {
  const { setSeo } = useRouter();
  const [selectedId, setSelectedId] = useState("langgraph");

  useEffect(() => {
    setSeo(
      "AI Ecosystem & Flowing Tech Stack | ZelixAI",
      "Inspect ZelixAI's animated production AI pipeline: Python, Google Gemini, OpenAI API, LangGraph, LangChain, LlamaIndex, CrewAI, AutoGen, PyTorch, TensorFlow, FastAPI, AWS, and Google Cloud."
    );
  }, [setSeo]);

  const active = technologies.find((t) => t.id === selectedId) || technologies[0];

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-16 border-b border-[#192153]/10 space-y-12">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
            Ecosystem
          </span>
          <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153] max-w-4xl leading-[1.05]">
            Production stack{" "}
            <span className="text-[#192153]/40">in continuous flow</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5470] max-w-2xl leading-relaxed">
            Select any layer or flowing card below to inspect how ZelixAI wires models, orchestration graphs, APIs, and cloud scaling together.
          </p>
        </div>

        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
          <EcosystemMarquee showStages selectedToolId={selectedId} onSelectTool={setSelectedId} />
        </div>

        {/* Live Selected Tool Inspector */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="bg-[#192153] text-white rounded-[16px] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-[10px] bg-white flex items-center justify-center shrink-0">
                <TechLogo id={active.id} className="w-7 h-7" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#B1D2FA]">
                  {active.category}
                </p>
                <h2 className="text-2xl font-semibold">{active.name}</h2>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <p className="text-sm font-medium text-white">{active.oneLiner}</p>
              <p className="text-sm text-slate-300 leading-relaxed">{active.description}</p>
            </div>
            <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-6 space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#BA905E]">
                Production use case
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">{active.useCase}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#192153]">All 14 technologies</h2>
            <Link to="/contact?service=AI%20Strategy%20%26%20Business%20Advisory" className="btn-mono-primary h-[40px] text-[11px]">
              Book Architecture Call
            </Link>
          </div>

          <div className="divide-y divide-[#192153]/10 border-t border-b border-[#192153]/10">
            {technologies.map((tool) => (
              <div key={tool.id} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[6px] bg-[#F3F6FB] hairline flex items-center justify-center shrink-0">
                    <TechLogo id={tool.id} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#192153]">{tool.name}</h3>
                    <p className="font-mono text-[10px] uppercase text-[#4A5470]">{tool.category}</p>
                  </div>
                </div>
                <p className="md:col-span-5 text-sm text-[#4A5470]">{tool.oneLiner}</p>
                <p className="md:col-span-4 text-xs text-[#4A5470]">{tool.useCase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
