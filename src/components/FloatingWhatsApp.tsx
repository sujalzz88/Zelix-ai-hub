import { MessageCircle } from "lucide-react";
import { siteConfig } from "../data/site";
import { useRouter } from "../router";

export function FloatingWhatsApp() {
  const { pathname } = useRouter();
  if (pathname === "/contact") return null;

  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZelixAI on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 rounded-[8px] bg-[#192153] hover:bg-[#243070] text-white px-3.5 py-2.5 border border-white/35 shadow-[0_8px_24px_-4px_rgba(16,22,59,0.45)] transition-colors"
    >
      <MessageCircle className="w-4 h-4 text-[#BA905E] shrink-0" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
