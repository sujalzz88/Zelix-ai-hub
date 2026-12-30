import { useEffect } from "react";
import studioOfficeImg from "../assets/studio-office.jpg";
import { Link, useRouter } from "../router";
import { siteConfig } from "../data/site";

export function AboutPage() {
  const { setSeo } = useRouter();

  useEffect(() => {
    setSeo(
      "About ZelixAI | AI & IT Consultancy in Nagpur",
      "Founded by Arpit Dhote in Somalwada, Nagpur, ZelixAI delivers applied AI consulting, automation engineering, and honest IT career consultancy."
    );
  }, [setSeo]);

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-16 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
              About ZelixAI
            </span>
            <h1 className="font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[#192153] leading-[1.06]">
              Engineering-first consultancy{" "}
              <span className="text-[#192153]/40">headquartered in Nagpur</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5470] leading-relaxed">
              Founded in 2024 in Somalwada, Nagpur by {siteConfig.founder}, ZelixAI focuses strictly on practical delivery: shipping AI agents, grounded RAG pipelines, and workflow automations for companies, while giving freshers and IT professionals direct, transparent hiring guidance.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src={studioOfficeImg}
              alt="Sunlit ZelixAI consultancy office meeting room"
              className="w-full h-72 sm:h-96 object-cover rounded-[16px] hairline"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 rounded-[16px] bg-[#F8FAFD] hairline p-8 space-y-5">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-[10px] bg-[#192153] text-white font-semibold text-lg flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                AD
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#192153]">{siteConfig.founder}</h2>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#825D2E]">
                  Founder &amp; Chief AI Architect
                </p>
              </div>
            </div>
            <p className="text-sm text-[#4A5470] leading-relaxed">
              Leads architecture reviews, enterprise automation builds, and senior technical consultations out of Somalwada, Nagpur.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-[#192153]">How we operate</h2>
              <p className="text-sm sm:text-base text-[#4A5470] leading-relaxed">
                Three non-negotiable standards across every advisory and software engagement.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { title: "Free intro call", body: "No pressure fees or upfront registration traps before scoping." },
                { title: "Client ownership", body: "All code, workflows, and cloud accounts live under your control." },
                { title: "Honest outcomes", body: "Clear metrics and grounded engineering—never inflated guarantees." },
              ].map((p) => (
                <div key={p.title} className="p-5 rounded-[12px] hairline bg-white space-y-2">
                  <h3 className="text-base font-semibold text-[#192153]">{p.title}</h3>
                  <p className="text-sm text-[#4A5470] leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link to="/contact" className="btn-mono-primary">
                Visit or Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
