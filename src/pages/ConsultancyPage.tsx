import { useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useRouter } from "../router";
import { nagpurSearchKeywords } from "../data/site";
import { faqs } from "../data/company";

const tracks = [
  {
    tag: "IT JOBS",
    title: "Consultancy in Nagpur for IT jobs",
    desc: "Structured technical positioning, deployed-project reviews, mock engineering interviews, and direct hiring guidance for Nagpur and remote roles.",
  },
  {
    tag: "FRESHERS",
    title: "Consultancy business in Nagpur for freshers",
    desc: "Free initial discovery review, ATS resume rework, honest gap analysis, and zero upfront registration traps.",
  },
  {
    tag: "BUSINESS AI",
    title: "AI & workflow consultancy in Nagpur",
    desc: "Audits and fixed-scope engineering sprints for RAG assistants, support agents, OCR pipelines, and n8n/Zapier automation.",
  },
];

export function ConsultancyPage() {
  const { setSeo } = useRouter();

  useEffect(() => {
    setSeo(
      "Consultancy Nagpur — Best AI, IT Jobs & Free Consultation | ZelixAI",
      "Searching for the best consultancy business in Nagpur, top 10 consultancy business in nagpur, free consultancy business in nagpur, consultancy business in nagpur for freshers, or top job placement consultancy in Nagpur? Book a free consultation with ZelixAI."
    );
  }, [setSeo]);

  const nagpurFaqs = faqs.filter((f) => f.group === "Nagpur Consultancy & IT Jobs");

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-16 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
              Consultancy Nagpur
            </span>
            <h1 className="font-semibold text-4xl sm:text-5xl lg:text-[54px] tracking-[-0.03em] text-[#192153] leading-[1.06]">
              Practical AI &amp; IT job placement consultancy{" "}
              <span className="text-[#192153]/40">in Nagpur</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5470] leading-relaxed max-w-2xl">
              Instead of chasing unverified lists of the “top 10 consultancy business in nagpur” or “top 5 free Job Consultancy in Nagpur”, start with a free 30-minute consultation directly with our Somalwada team—honest scope for companies, transparent guidance for freshers and IT job seekers.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact?service=IT%20Job%20Placement%20%26%20Career%20Consultancy"
                className="btn-mono-primary"
              >
                Book Free Consultation
              </Link>
              <Link to="/portfolio" className="btn-mono-secondary">
                See Case Studies
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white hairline rounded-[14px] p-6 sm:p-7 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#4A5470]">
              Queries covered on this page
            </h2>
            <ul className="space-y-2.5 text-sm text-[#192153]">
              {nagpurSearchKeywords.map((kw) => (
                <li key={kw} className="pb-2 border-b border-[#192153]/8 last:border-b-0 last:pb-0">
                  {kw}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tracks.map((track) => (
            <div key={track.title} className="rounded-[14px] bg-[#F8FAFD] hairline p-7 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#EAF2FD] font-mono text-[10px] uppercase tracking-[0.08em] text-[#192153]">
                  {track.tag}
                </span>
                <h2 className="text-xl font-semibold text-[#192153]">{track.title}</h2>
                <p className="text-sm text-[#4A5470] leading-relaxed">{track.desc}</p>
              </div>
              <Link to="/contact" className="btn-mono-secondary h-[38px] text-[11px] self-start">
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FFFAEE]/60 py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold text-[#192153]">
              How to choose the best consultancy business in Nagpur
            </h2>
            <p className="text-base text-[#4A5470] leading-relaxed">
              Before paying any fee or signing with a firm listed under “top job placement consultancy in Nagpur” or “free consultancy business in nagpur”, confirm a free initial conversation, written deliverables, verifiable case studies, and realistic placement honesty.
            </p>
          </div>
          <div className="divide-y divide-[#192153]/12 border-t border-b border-[#192153]/12">
            {nagpurFaqs.map((faq) => (
              <details key={faq.id} className="group py-5">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer text-base font-semibold text-[#192153]">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-3 text-sm sm:text-base text-[#4A5470] leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
