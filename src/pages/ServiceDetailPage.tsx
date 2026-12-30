import { useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useRouter } from "../router";
import { services } from "../data/services";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const { setSeo } = useRouter();
  const service = services.find((s) => s.id === serviceId);

  useEffect(() => {
    if (service) setSeo(`${service.title} | ZelixAI Nagpur`, service.summary);
  }, [service, setSeo]);

  if (!service) return <NotFoundPage />;

  const related = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[120px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#4A5470] flex items-center gap-2">
            <Link to="/" className="hover:text-[#192153]">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#192153]">Services</Link>
            <span>/</span>
            <span className="text-[#192153]">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <h1 className="font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[#192153] leading-[1.06]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#4A5470] leading-relaxed max-w-2xl">
                {service.summary}
              </p>
            </div>
            <div className="lg:col-span-4 bg-white hairline rounded-[12px] p-5 space-y-1 text-sm">
              <p className="text-[#4A5470]"><strong className="text-[#192153]">Timeline:</strong> {service.timeline}</p>
              <p className="text-[#4A5470]"><strong className="text-[#192153]">Model:</strong> {service.delivery}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#192153]">Overview</h2>
              <p className="text-base text-[#4A5470] leading-relaxed">{service.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#192153]/10">
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-[#192153]">Deliverables</h2>
                <ul className="space-y-2.5 text-sm text-[#4A5470]">
                  {service.deliverables.map((d) => (
                    <li key={d} className="pb-2 border-b border-[#192153]/8">{d}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-[#192153]">Target outcomes</h2>
                <ul className="space-y-2.5 text-sm text-[#4A5470]">
                  {service.outcomes.map((o) => (
                    <li key={o} className="pb-2 border-b border-[#192153]/8">{o}</li>
                  ))}
                </ul>
              </div>
            </div>

            {service.faqs.length > 0 && (
              <div className="pt-6 border-t border-[#192153]/10 space-y-4">
                <h2 className="text-lg font-semibold text-[#192153]">Service FAQs</h2>
                <div className="divide-y divide-[#192153]/10 border-t border-b border-[#192153]/10">
                  {service.faqs.map((faq) => (
                    <details key={faq.q} className="group py-4">
                      <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-medium text-[#192153]">
                        <span>{faq.q}</span>
                        <ChevronDown className="w-4 h-4 shrink-0 group-open:rotate-180 transition-transform" />
                      </summary>
                      <p className="mt-2.5 text-sm text-[#4A5470] leading-relaxed">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="platform-frame rounded-[16px] p-5 sm:p-6 space-y-4 sticky top-24">
              <div className="rounded-[10px] bg-[#10152B] text-slate-100 overflow-hidden">
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#B1D2FA]">{service.codeFile}</span>
                  <span className="text-slate-400 uppercase">{service.codeLang}</span>
                </div>
                <pre className="p-4 font-mono text-[12px] leading-relaxed overflow-x-auto">
                  <code>{service.codeSnippet}</code>
                </pre>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-[4px] bg-white/85 font-mono text-[10px] uppercase tracking-[0.05em] text-[#192153]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="btn-mono-primary w-full"
              >
                Request Free Consultation
              </Link>
            </div>
          </aside>
        </div>

        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-[#192153]/10 space-y-6">
          <h2 className="text-2xl font-semibold text-[#192153]">Related services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className="p-6 rounded-[12px] hairline bg-[#F8FAFD] hover:border-[#192153]/30 space-y-2 transition-colors"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#825D2E]">{item.category}</p>
                <h3 className="text-lg font-semibold text-[#192153]">{item.shortTitle}</h3>
                <p className="text-sm text-[#4A5470]">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
