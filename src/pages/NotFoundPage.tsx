import { useEffect } from "react";
import { Link, useRouter } from "../router";

export function NotFoundPage() {
  const { setSeo } = useRouter();

  useEffect(() => {
    setSeo("Page Not Found | ZelixAI");
  }, [setSeo]);

  return (
    <section className="hero-atmosphere py-28">
      <div className="max-w-2xl mx-auto px-5 text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#825D2E]">404</p>
        <h1 className="font-semibold text-4xl sm:text-5xl tracking-[-0.03em] text-[#192153]">
          Page not found
        </h1>
        <p className="text-base text-[#4A5470]">
          That URL does not exist or may have moved. Head back to one of our main sections.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/" className="btn-mono-primary">Home</Link>
          <Link to="/portfolio" className="btn-mono-secondary">Portfolio</Link>
          <Link to="/services" className="btn-mono-secondary">Services</Link>
        </div>
      </div>
    </section>
  );
}
