import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useRouter } from "../router";
import { faqs } from "../data/company";

const groups = [
  "All",
  "Nagpur Consultancy & IT Jobs",
  "AI Services & Delivery",
  "Process & Ownership",
] as const;

export function FaqPage() {
  const { setSeo } = useRouter();
  const [activeGroup, setActiveGroup] = useState("All");
  const [q, setQ] = useState("");

  useEffect(() => {
    setSeo(
      "FAQs | ZelixAI Consultancy Nagpur",
      "Direct answers on ZelixAI AI services, code ownership, and free initial IT job consultancy in Nagpur."
    );
  }, [setSeo]);

  const filtered = faqs.filter((item) => {
    const matchGroup = activeGroup === "All" || item.group === activeGroup;
    const term = q.trim().toLowerCase();
    const matchTerm =
      !term || item.question.toLowerCase().includes(term) || item.answer.toLowerCase().includes(term);
    return matchGroup && matchTerm;
  });

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
            FAQs
          </span>
          <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153]">
            Frequently asked questions
          </h1>
          <p className="text-base sm:text-lg text-[#4A5470] max-w-2xl leading-relaxed">
            Clear answers about AI builds, ownership, timelines, and our Nagpur consultancy process.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter FAQs">
              {groups.map((g) => (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={g === activeGroup}
                  onClick={() => setActiveGroup(g)}
                  className={`px-3 py-1.5 rounded-[6px] font-mono text-[10px] uppercase tracking-[0.06em] cursor-pointer ${
                    g === activeGroup ? "bg-[#192153] text-white" : "bg-[#F3F5F8] text-[#192153]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            <div>
              <label htmlFor="faq-page-search" className="sr-only">
                Search FAQs
              </label>
              <input
                id="faq-page-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search..."
                className="w-full sm:w-56 px-3.5 py-2 rounded-[6px] hairline text-sm text-[#192153] focus:outline-none focus:border-[#192153]"
              />
            </div>
          </div>

          <div className="divide-y divide-[#192153]/10 border-t border-b border-[#192153]/10">
            {filtered.map((faq) => (
              <details key={faq.id} className="group py-5">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer text-base font-semibold text-[#192153]">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-3 text-sm sm:text-base text-[#4A5470] leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-sm text-[#4A5470]">No questions matched your search.</p>
          )}

          <div className="pt-2">
            <Link to="/contact" className="btn-mono-primary">
              Ask Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
