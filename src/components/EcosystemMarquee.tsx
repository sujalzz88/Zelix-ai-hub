import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { technologies, marqueeRowOne, marqueeRowTwo, pipelineStages } from "../data/ecosystem";
import { TechLogo } from "./TechLogos";

interface EcosystemMarqueeProps {
  showStages?: boolean;
  selectedToolId?: string;
  onSelectTool?: (id: string) => void;
}

export function EcosystemMarquee({
  showStages = false,
  selectedToolId,
  onSelectTool,
}: EcosystemMarqueeProps) {
  const [paused, setPaused] = useState(false);
  const [activeStageId, setActiveStageId] = useState("foundation");

  const map = new Map(technologies.map((t) => [t.id, t]));
  const row1 = marqueeRowOne.map((id) => map.get(id)!).filter(Boolean);
  const row2 = marqueeRowTwo.map((id) => map.get(id)!).filter(Boolean);
  const activeStage = pipelineStages.find((s) => s.id === activeStageId) || pipelineStages[0];

  const renderCard = (tool: (typeof technologies)[number], key: string) => {
    const isSelected = selectedToolId === tool.id;
    const isStageHit = showStages && activeStage.toolIds.includes(tool.id);

    const cardBody = (
      <>
        <div className="flex items-start justify-between gap-2">
          <div className="w-10 h-10 rounded-[8px] bg-[#F3F6FB] hairline flex items-center justify-center shrink-0">
            <TechLogo id={tool.id} className="w-5 h-5" />
          </div>
          <span
            className={`px-2 py-0.5 rounded-[4px] font-mono text-[10px] font-medium uppercase tracking-[0.06em] ${
              tool.tag === "NEW"
                ? "bg-[#EAF2FD] text-[#192153]"
                : "bg-[#F3F5F8] text-[#4A5470]"
            }`}
          >
            {tool.tag}
          </span>
        </div>
        <div className="text-left pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">
            {tool.category}
          </p>
          <p className="text-[15px] font-semibold text-[#192153] mt-0.5 leading-snug">
            {tool.name}
          </p>
        </div>
      </>
    );

    const cls = `w-[238px] mx-2.5 p-4 rounded-[10px] bg-white hairline flex flex-col justify-between shrink-0 transition-colors ${
      isSelected
        ? "border-[#192153] ring-1 ring-[#192153]"
        : isStageHit
          ? "border-[#BA905E] bg-[#FFFAEE]"
          : "hover:border-[#192153]/30"
    }`;

    if (onSelectTool) {
      return (
        <button key={key} type="button" onClick={() => onSelectTool(tool.id)} className={`${cls} cursor-pointer`}>
          {cardBody}
        </button>
      );
    }

    return (
      <div key={key} className={cls}>
        {cardBody}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {showStages && (
        <div className="relative">
          {/* Flowing horizontal connector trace behind stage cards */}
          <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 1000 4" preserveAspectRatio="none" className="w-full h-full">
              <line x1="0" y1="2" x2="1000" y2="2" stroke="rgba(25,33,83,0.14)" strokeWidth="2" />
              <line
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="#BA905E"
                strokeWidth="2"
                className={paused ? "" : "trace-animated"}
              />
            </svg>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {pipelineStages.map((stage) => {
              const active = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  aria-pressed={active}
                  className={`text-left p-5 rounded-[10px] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#192153] text-white border-[#192153]"
                      : "bg-white text-[#192153] hairline hover:border-[#192153]/30"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-[11px] px-2 py-0.5 rounded-[4px] tabular-nums ${
                        active ? "bg-[#BA905E] text-white" : "bg-[#EAF2FD] text-[#192153]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className={`font-mono text-[10px] uppercase tracking-[0.06em] ${active ? "text-[#B1D2FA]" : "text-[#4A5470]"}`}>
                      {stage.toolIds.length} tools
                    </span>
                  </div>
                  <h3 className="text-[16px] font-semibold">{stage.title}</h3>
                  <p className={`text-xs mt-1 leading-relaxed ${active ? "text-slate-200" : "text-[#4A5470]"}`}>
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className={paused ? "flow-paused space-y-4" : "space-y-4"}>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#4A5470]">
            {showStages ? `Active layer: ${activeStage.title}` : "Live continuous stack flow — hover to pause"}
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] hairline bg-white text-[11px] font-mono uppercase tracking-[0.06em] text-[#192153] hover:bg-[#F1F4F8] cursor-pointer shrink-0"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            {paused ? "Play" : "Pause"}
          </button>
        </div>

        <div className="flow-viewport py-1" aria-label="Foundation and orchestration stack row">
          <div className="flow-track-left">
            {[...row1, ...row1].map((t, i) => renderCard(t, `r1-${t.id}-${i}`))}
          </div>
        </div>

        <div className="flow-viewport py-1" aria-label="Multi-agent, modeling, and cloud stack row">
          <div className="flow-track-right">
            {[...row2, ...row2].map((t, i) => renderCard(t, `r2-${t.id}-${i}`))}
          </div>
        </div>
      </div>
    </div>
  );
}
