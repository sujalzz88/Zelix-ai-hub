import { useEffect } from "react";
import { Link, useRouter } from "../router";
import { articles } from "../data/insights";
import { NotFoundPage } from "./NotFoundPage";

export function InsightDetailPage({ slug }: { slug: string }) {
  const { setSeo } = useRouter();
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    if (article) setSeo(`${article.title} | ZelixAI`, article.excerpt);
  }, [article, setSeo]);

  if (!article) return <NotFoundPage />;

  const more = articles.filter((a) => a.slug !== article.slug);

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-5">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#4A5470] flex items-center gap-2">
            <Link to="/" className="hover:text-[#192153]">Home</Link>
            <span>/</span>
            <Link to="/insights" className="hover:text-[#192153]">Insights</Link>
            <span>/</span>
            <span className="text-[#192153]">{article.tag}</span>
          </nav>
          <h1 className="font-semibold text-3xl sm:text-5xl tracking-[-0.025em] text-[#192153] leading-[1.08]">
            {article.title}
          </h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#4A5470]">
            {article.date} · {article.readTime}
          </p>
        </div>
      </section>

      <article className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-10">
          <p className="text-lg text-[#192153] font-medium leading-relaxed">{article.excerpt}</p>

          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-2xl font-semibold text-[#192153]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-base text-[#4A5470] leading-relaxed">{p}</p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 text-base text-[#4A5470]">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="pl-5 relative before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#BA905E] before:absolute before:left-0 before:top-2.5 leading-relaxed"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-8 border-t border-[#192153]/10 flex flex-wrap items-center justify-between gap-4">
            <Link to="/insights" className="btn-mono-secondary">All Articles</Link>
            <Link to="/contact" className="btn-mono-primary">Book Free Consultation</Link>
          </div>
        </div>
      </article>

      <section className="bg-[#F8FAFD] py-14 border-t border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-xl font-semibold text-[#192153]">More guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {more.map((m) => (
              <Link
                key={m.slug}
                to={`/insights/${m.slug}`}
                className="bg-white hairline rounded-[12px] p-6 hover:border-[#192153]/30 space-y-2 transition-colors"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#825D2E]">{m.tag}</span>
                <h3 className="text-base font-semibold text-[#192153]">{m.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
