import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "../data/services";
import { ServiceGroup } from "../types";
import { Link } from "../router";

const groups: ServiceGroup[] = ["AI & Agents", "Data & Cloud", "Consultancy Nagpur"];

export function CapabilitySwitcher() {
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>("AI & Agents");
  const groupItems = services.filter((s) => s.group === activeGroup);
  const [activeId, setActiveId] = useState<string>(groupItems[0]?.id || "");

  const currentService =
    groupItems.find((s) => s.id === activeId) || groupItems[0] || services[0];

  const handleGroupSwitch = (grp: ServiceGroup) => {
    setActiveGroup(grp);
    const first = services.find((s) => s.group === grp);
    if (first) setActiveId(first.id);
  };

  return (
    <div className="space-y-4">
      {/* 3 Equal-Width Top Tabs with Active Sky Wash + Progress Rule (Together.ai signature!) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Capability tracks">
        {groups.map((grp) => {
          const active = grp === activeGroup;
          return (
            <button
              key={grp}
              id={`cap-tab-${grp.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="capability-panel"
              onClick={() => handleGroupSwitch(grp)}
              className={`relative px-5 py-4 rounded-[10px] text-center font-medium text-[15px] transition-colors cursor-pointer overflow-hidden hairline ${
                active
                  ? "bg-[#EAF2FD] text-[#192153] font-semibold"
                  : "bg-[#F6F8FB] text-[#4A5470] hover:text-[#192153] hover:bg-[#EFF3F9]"
              }`}
            >
              {grp}
              {active && (
                <motion.span
                  layoutId="capability-tab-rule"
                  className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#192153]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Single Large Rounded 50/50 Card */}
      <div
        id="capability-panel"
        role="tabpanel"
        aria-labelledby={`cap-tab-${activeGroup.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
        className="bg-white rounded-[20px] hairline p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
      >
        {/* Left Accordion */}
        <div className="lg:col-span-5 divide-y divide-[#192153]/10 flex flex-col justify-center">
          {groupItems.map((svc) => {
            const expanded = svc.id === currentService.id;
            return (
              <div key={svc.id} className="py-5 first:pt-2 last:pb-2">
                <button
                  type="button"
                  onClick={() => setActiveId(svc.id)}
                  aria-expanded={expanded}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span
                    className={`text-[18px] font-semibold tracking-[-0.01em] transition-colors ${
                      expanded ? "text-[#192153]" : "text-[#4A5470] group-hover:text-[#192153]"
                    }`}
                  >
                    {svc.shortTitle}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#192153] shrink-0 transition-transform duration-200 ${
                      expanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3.5 space-y-4">
                        <p className="text-sm text-[#4A5470] leading-relaxed">{svc.summary}</p>
                        <div className="flex flex-wrap items-center gap-3">
                          <Link to={`/services/${svc.id}`} className="btn-mono-secondary h-[38px] text-[11px]">
                            Learn More
                          </Link>
                          <span className="font-mono text-[11px] text-[#4A5470]">{svc.timeline}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Right Frosted Frame + Layered Dark Code Window */}
        <div className="lg:col-span-7 platform-frame rounded-[16px] p-5 sm:p-8 flex flex-col justify-between gap-5 min-h-[340px]">
          <div className="flex items-center justify-between gap-3">
            <span className="px-2.5 py-1 rounded-[4px] bg-white/85 hairline font-mono text-[10px] uppercase tracking-[0.08em] text-[#192153]">
              {currentService.category}
            </span>
            <span className="font-mono text-[11px] text-[#192153]/80">{currentService.delivery}</span>
          </div>

          <div className="rounded-[12px] bg-[#10152B] text-slate-100 shadow-[0_18px_45px_-12px_rgba(16,22,59,0.45)] overflow-hidden">
            <div className="px-4 py-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              </div>
              <span className="font-mono text-[11px] text-[#B1D2FA]">{currentService.codeFile}</span>
              <span className="font-mono text-[10px] uppercase text-slate-400">{currentService.codeLang}</span>
            </div>
            <pre className="p-4 sm:p-5 font-mono text-[12px] sm:text-[12.5px] leading-relaxed overflow-x-auto text-slate-100">
              <code>{currentService.codeSnippet}</code>
            </pre>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentService.stack.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-[4px] bg-white/80 font-mono text-[10px] uppercase tracking-[0.05em] text-[#192153]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
