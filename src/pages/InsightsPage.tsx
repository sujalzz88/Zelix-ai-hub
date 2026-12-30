import { useEffect, useState } from "react";
import { Link, useRouter } from "../router";
import { articles, glossary } from "../data/insights";

export function InsightsPage() {
  const { setSeo } = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    setSeo(
      "Insights, Guides & AI Glossary | ZelixAI Nagpur",
      "Readable articles on AI systems, workflow automation, Nagpur IT job consultancy, and a plain-language AI glossary."
    );
  }, [setSeo]);

  const terms = glossary.filter(
    (g) =>
      g.term.toLowerCase().includes(query.toLowerCase()) ||
      g.definition.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
            Insights
          </span>
          <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153] max-w-3xl leading-[1.05]">
            Notes on AI engineering{" "}
            <span className="text-[#192153]/40">&amp; Nagpur consulting</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4A5470] max-w-2xl leading-relaxed">
            Every card opens a full readable article—plus a searchable reference glossary for common AI terms.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="divide-y divide-[#192153]/10 border-t border-b border-[#192153]/10">
            {articles.map((art) => (
              <Link
                key={art.slug}
                to={`/insights/${art.slug}`}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center group"
              >
                <div className="lg:col-span-3 font-mono text-[11px] uppercase tracking-[0.07em] text-[#4A5470] space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#EAF2FD] text-[#192153]">
                    {art.tag}
                  </span>
                  <p>{art.date} · {art.readTime}</p>
                </div>
                <div className="lg:col-span-7 space-y-1.5">
                  <h2 className="text-2xl font-semibold text-[#192153] group-hover:text-[#825D2E] transition-colors">
                    {art.title}
                  </h2>
                  <p className="text-sm text-[#4A5470] leading-relaxed">{art.excerpt}</p>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <span className="btn-mono-secondary h-[36px] text-[11px]">Read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFD] py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold text-[#192153]">AI Glossary</h2>
            <div className="w-full sm:w-72">
              <label htmlFor="insights-glossary-search" className="sr-only">
                Filter glossary terms
              </label>
              <input
                id="insights-glossary-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search terms..."
                className="w-full px-3.5 py-2.5 rounded-[6px] bg-white hairline text-sm text-[#192153] placeholder:text-[#4A5470] focus:outline-none focus:border-[#192153]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {terms.map((item) => (
              <div key={item.term} className="bg-white hairline rounded-[12px] p-6 space-y-2">
                <h3 className="text-lg font-semibold text-[#192153]">{item.term}</h3>
                <p className="text-sm text-[#4A5470] leading-relaxed">{item.definition}</p>
              </div>
            ))}
          </div>
          {terms.length === 0 && (
            <p className="text-sm text-[#4A5470]">No glossary entries matched &ldquo;{query}&rdquo;.</p>
          )}
        </div>
      </section>
    </div>
  );
}
