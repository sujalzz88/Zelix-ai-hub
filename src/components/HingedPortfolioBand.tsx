import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/portfolio";
import { Link } from "../router";

export function HingedPortfolioBand() {
  const [offset, setOffset] = useState(0);
  const maxOffset = Math.max(0, projects.length - 4);
  const visible = projects.slice(offset, offset + 4);

  return (
    <section className="bg-[#192153] text-white py-20 lg:py-26">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.025em] leading-[1.1]">
              Portfolio built for production
            </h2>
            <p className="text-base text-slate-200/85 leading-relaxed">
              Seven reference AI systems engineered across customer ops, compliance search, manufacturing QA, retail retention, legal review, healthcare OCR, and fraud alerts.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setOffset((o) => Math.max(0, o - 1))}
              disabled={offset === 0}
              aria-label="Previous portfolio projects"
              className="w-10 h-10 rounded-[6px] hairline-dark bg-[#1E275E] hover:bg-[#2A357A] disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setOffset((o) => Math.min(maxOffset, o + 1))}
              disabled={offset >= maxOffset}
              aria-label="Next portfolio projects"
              className="w-10 h-10 rounded-[6px] hairline-dark bg-[#1E275E] hover:bg-[#2A357A] disabled:opacity-40 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Together-inspired Hinged Dark Cards connected by crisp horizontal bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 items-stretch">
          {visible.map((proj, idx) => (
            <div key={proj.id} className="flex items-center">
              <Link
                to={`/portfolio/${proj.id}`}
                className="flex-1 h-full min-h-[290px] rounded-[12px] bg-[#131A45] hairline-dark hover:border-[#B1D2FA]/60 p-6 flex flex-col justify-between gap-6 transition-colors group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-[4px] bg-white/[0.08] font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#B1D2FA]">
                    {proj.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#BA905E] font-medium tabular-nums">
                    {proj.impactHeadline}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-[19px] font-semibold leading-snug text-white group-hover:text-[#B1D2FA] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {proj.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.07em] text-slate-300">
                  <span>{proj.clientType}</span>
                  <span className="text-[#BA905E]">Inspect</span>
                </div>
              </Link>

              {idx < visible.length - 1 && (
                <div
                  className="hidden lg:block w-5 h-[3px] bg-[#B1D2FA]/55 -mx-[1px] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#B1D2FA]">
            Stack spans — CrewAI · LangGraph · LlamaIndex · PyTorch · FastAPI
          </p>
          <Link to="/portfolio" className="btn-mono-light self-start sm:self-auto">
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
