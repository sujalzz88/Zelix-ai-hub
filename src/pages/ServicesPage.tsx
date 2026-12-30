import { useEffect, useState } from "react";
import { Link, useRouter } from "../router";
import { services } from "../data/services";
import { ServiceGroup } from "../types";

const groups: Array<"All" | ServiceGroup> = ["All", "AI & Agents", "Data & Cloud", "Consultancy Nagpur"];

export function ServicesPage() {
  const { setSeo } = useRouter();
  const [group, setGroup] = useState<"All" | ServiceGroup>("All");

  useEffect(() => {
    setSeo(
      "AI Consulting & IT Consultancy Services | ZelixAI Nagpur",
      "Explore ZelixAI services: autonomous AI agents, RAG pipelines, ML & computer vision, workflow automation, cloud MLOps, AI strategy, and IT job placement consultancy in Nagpur."
    );
  }, [setSeo]);

  const visible = group === "All" ? services : services.filter((s) => s.group === group);

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
            Services
          </span>
          <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153] max-w-4xl leading-[1.05]">
            AI delivery and IT consultancy{" "}
            <span className="text-[#192153]/40">built for real outcomes</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5470] max-w-2xl leading-relaxed">
            Every engagement starts with a free initial discovery call and written milestones—clear scoping, direct practitioner delivery, and full client ownership of delivered software.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter services">
            {groups.map((g) => {
              const active = g === group;
              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroup(g)}
                  className={`px-4 py-2 rounded-[6px] font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                    active
                      ? "bg-[#192153] text-white"
                      : "bg-[#F3F5F8] text-[#192153] hover:bg-[#E5EAF2]"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visible.map((svc) => (
              <article
                key={svc.id}
                className="bg-white hairline rounded-[14px] p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#192153]/30 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-[4px] bg-[#EAF2FD] font-mono text-[10px] uppercase tracking-[0.07em] text-[#192153]">
                      {svc.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#4A5470] tabular-nums">
                      {svc.timeline}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold tracking-[-0.015em] text-[#192153]">
                    <Link to={`/services/${svc.id}`} className="hover:text-[#825D2E] transition-colors">
                      {svc.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5470] leading-relaxed">{svc.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {svc.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-[4px] bg-[#F3F5F8] font-mono text-[10px] uppercase tracking-[0.05em] text-[#192153]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#192153]/10 flex flex-wrap items-center gap-3">
                  <Link to={`/services/${svc.id}`} className="btn-mono-primary h-[38px] text-[11px]">
                    View Scope
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(svc.title)}`}
                    className="btn-mono-secondary h-[38px] text-[11px]"
                  >
                    Request Proposal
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
