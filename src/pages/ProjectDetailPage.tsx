import { useEffect, useState } from "react";
import { Link, useRouter } from "../router";
import { projects } from "../data/portfolio";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const { setSeo } = useRouter();
  const [tab, setTab] = useState<"pipeline" | "code">("pipeline");
  const project = projects.find((p) => p.id === projectId);

  useEffect(() => {
    if (project) setSeo(`${project.title} | ZelixAI Portfolio`, project.summary);
    setTab("pipeline");
  }, [project, setSeo]);

  if (!project) return <NotFoundPage />;

  const more = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div>
      <section className="bg-[#192153] text-white -mt-[74px] pt-[124px] pb-16">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.06em] text-slate-300 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/portfolio" className="hover:text-white">Portfolio</Link>
            <span>/</span>
            <span className="text-[#B1D2FA]">{project.badge}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#BA905E]">
                {project.clientType}
              </p>
              <h1 className="font-semibold text-4xl sm:text-5xl tracking-[-0.03em] leading-[1.06]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                {project.summary}
              </p>
            </div>
            <div className="lg:col-span-4 rounded-[12px] bg-[#131A45] hairline-dark p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate-300">
                Reported impact
              </p>
              <p className="text-3xl font-semibold text-[#B1D2FA] mt-1 tabular-nums">
                {project.impactHeadline}
              </p>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{project.impactDetail}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-2.5">
              <h2 className="text-2xl font-semibold text-[#192153]">Problem</h2>
              <p className="text-base text-[#4A5470] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="space-y-2.5 pt-6 border-t border-[#192153]/10">
              <h2 className="text-2xl font-semibold text-[#192153]">Architecture &amp; solution</h2>
              <p className="text-base text-[#4A5470] leading-relaxed">{project.solution}</p>
            </div>

            <div className="pt-6 border-t border-[#192153]/10 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-2" role="tablist" aria-label="Inspect case study">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "pipeline"}
                    onClick={() => setTab("pipeline")}
                    className={`px-4 py-2 rounded-[6px] font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer ${
                      tab === "pipeline" ? "bg-[#192153] text-white" : "bg-[#F3F5F8] text-[#192153]"
                    }`}
                  >
                    Pipeline Flow
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "code"}
                    onClick={() => setTab("code")}
                    className={`px-4 py-2 rounded-[6px] font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer ${
                      tab === "code" ? "bg-[#192153] text-white" : "bg-[#F3F5F8] text-[#192153]"
                    }`}
                  >
                    Code Blueprint
                  </button>
                </div>
                {tab === "code" && (
                  <span className="font-mono text-[11px] text-[#4A5470]">{project.codeFilename}</span>
                )}
              </div>

              {tab === "pipeline" ? (
                <div className="space-y-3">
                  {project.pipelineSteps.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-4 p-4 rounded-[10px] bg-[#F8FAFD] hairline"
                    >
                      <span className="w-8 h-8 rounded-[6px] bg-[#192153] text-white font-mono text-xs flex items-center justify-center shrink-0 tabular-nums">
                        0{i + 1}
                      </span>
                      <span className="text-sm font-medium text-[#192153]">{step}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[12px] bg-[#10152B] text-slate-100 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-white/10 font-mono text-[11px] text-[#B1D2FA]">
                    {project.codeFilename}
                  </div>
                  <pre className="p-5 font-mono text-[12.5px] leading-relaxed overflow-x-auto">
                    <code>{project.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[14px] bg-[#F8FAFD] hairline p-7 space-y-6 sticky top-24">
              <div className="space-y-3">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#4A5470]">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-[4px] bg-white hairline font-mono text-[11px] text-[#192153]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                to={`/contact?service=${encodeURIComponent(project.title)}`}
                className="btn-mono-primary w-full"
              >
                Build Something Similar
              </Link>
              <Link to="/portfolio" className="btn-mono-secondary w-full">
                Back to Portfolio
              </Link>
            </div>
          </aside>
        </div>

        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-[#192153]/10 space-y-6">
          <h2 className="text-2xl font-semibold text-[#192153]">More case studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {more.map((item) => (
              <Link
                key={item.id}
                to={`/portfolio/${item.id}`}
                className="p-6 rounded-[12px] hairline bg-[#F8FAFD] hover:border-[#192153]/30 space-y-2 transition-colors"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#825D2E]">{item.badge}</p>
                <h3 className="text-lg font-semibold text-[#192153]">{item.title}</h3>
                <p className="text-xs text-[#4A5470]">{item.impactHeadline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
