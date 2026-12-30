import { useEffect } from "react";
import { Link, useRouter } from "../router";
import { siteConfig } from "../data/site";

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const { setSeo } = useRouter();
  const isPrivacy = type === "privacy";

  useEffect(() => {
    setSeo(isPrivacy ? "Privacy Policy | ZelixAI" : "Terms of Service | ZelixAI");
  }, [isPrivacy, setSeo]);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-6">
        <h1 className="font-semibold text-4xl tracking-[-0.025em] text-[#192153]">
          {isPrivacy ? "Privacy policy" : "Terms of service"}
        </h1>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#4A5470]">
          Updated December 2026
        </p>

        {isPrivacy ? (
          <div className="space-y-4 text-base text-[#4A5470] leading-relaxed">
            <p>
              ZelixAI uses contact details you share voluntarily strictly to reply to consultation requests and coordinate engineering or career advisory conversations.
            </p>
            <p>
              We do not sell client or candidate contact information to third parties. To request updates or removal of your details, email{" "}
              <a href={siteConfig.emailHref} className="text-[#192153] underline underline-offset-4">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-base text-[#4A5470] leading-relaxed">
            <p>
              Initial discovery conversations carry zero obligation to purchase paid services. Custom AI software engineering, automation sprints, and advisory retainers are governed by written project scopes agreed upon beforehand.
            </p>
            <p>
              Career and IT job placement consultancy provides resume positioning, mock technical interviews, and hiring guidance without guaranteed third-party employment promises.
            </p>
          </div>
        )}

        <Link to="/" className="btn-mono-secondary inline-flex">
          Back Home
        </Link>
      </div>
    </section>
  );
}
