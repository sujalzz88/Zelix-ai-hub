import { useEffect, useState } from "react";
import { Link, useRouter } from "../router";
import { customerStories } from "../data/company";

export function TestimonialsPage() {
  const { setSeo } = useRouter();
  const [segment, setSegment] = useState<"all" | "enterprise" | "career">("all");

  useEffect(() => {
    setSeo(
      "Trusted by Customers | ZelixAI Stories & Outcomes",
      "Customer outcomes from Deshmukh Logistics Nagpur, TCS AI engineering transitions, and Cognizant placements guided by ZelixAI."
    );
  }, [setSeo]);

  const list =
    segment === "all" ? customerStories : customerStories.filter((s) => s.segment === segment);

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
            Customer Stories
          </span>
          <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153]">
            Trusted by customers
          </h1>
          <p className="text-base sm:text-lg text-[#4A5470] max-w-2xl leading-relaxed">
            Verified perspectives from operations leaders and IT professionals advised by ZelixAI.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter customer stories">
            {(
              [
                { id: "all", label: "All" },
                { id: "enterprise", label: "Business & Ops" },
                { id: "career", label: "Career & Placement" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={segment === t.id}
                onClick={() => setSegment(t.id)}
                className={`px-4 py-2 rounded-[6px] font-mono text-[11px] uppercase tracking-[0.06em] cursor-pointer ${
                  segment === t.id ? "bg-[#192153] text-white" : "bg-[#F3F5F8] text-[#192153]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((story) => (
              <article
                key={story.id}
                className="rounded-[16px] hairline bg-[#F8FAFD] p-7 flex flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <span className="inline-block px-2.5 py-1 rounded-[4px] bg-white hairline font-mono text-[10px] uppercase tracking-[0.07em] text-[#192153]">
                    {story.company}
                  </span>
                  <div className="flex items-baseline gap-2.5">
                    <p className="text-4xl font-semibold text-[#192153] tabular-nums">{story.metric}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#825D2E]">
                      {story.metricLabel}
                    </p>
                  </div>
                  <p className="text-sm text-[#4A5470] leading-relaxed">&ldquo;{story.quote}&rdquo;</p>
                </div>
                <div className="pt-4 border-t border-[#192153]/10">
                  <p className="font-semibold text-sm text-[#192153]">{story.name}</p>
                  <p className="text-xs text-[#4A5470]">{story.role}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <Link to="/contact" className="btn-mono-primary">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
