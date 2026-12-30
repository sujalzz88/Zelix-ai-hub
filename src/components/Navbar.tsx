import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouter } from "../router";
import { primaryNavLinks, siteConfig } from "../data/site";
import { LogoMark } from "./LogoMark";

export function Navbar() {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (target: string) =>
    target === "/" ? pathname === "/" : pathname === target || pathname.startsWith(`${target}/`);

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1440px] mx-auto flex items-center pointer-events-auto">
        {/* Left Main Split Pill */}
        <div className="flex-1 bg-white/95 backdrop-blur-md hairline nav-pill-shadow rounded-[10px] h-[58px] px-4 sm:px-5 flex items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2.5 shrink-0" aria-label="ZelixAI home">
            <LogoMark className="w-7 h-7" />
            <span className="font-semibold text-[16px] tracking-[-0.02em] text-[#192153]">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {primaryNavLinks.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`text-[14px] transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#192153] font-semibold"
                      : "text-[#4A5470] hover:text-[#192153] font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Spacer on desktop so nav sits centered visually */}
          <span className="hidden lg:block w-16" aria-hidden="true" />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] hairline text-[#192153] hover:bg-[#F1F4F8] cursor-pointer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Together-inspired connector hinge bridging the two pills */}
        <div
          className="hidden lg:block w-4 h-[2px] bg-[#B1D2FA] -mx-[1px] relative z-10 shrink-0"
          aria-hidden="true"
        />

        {/* Right Utility Split Pill */}
        <div className="hidden lg:flex items-center gap-4 bg-white/95 backdrop-blur-md hairline nav-pill-shadow rounded-[10px] h-[58px] pl-5 pr-2 shrink-0">
          <Link
            to="/contact"
            className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#192153] hover:text-[#825D2E] transition-colors whitespace-nowrap"
          >
            Contact
          </Link>
          <Link
            to="/contact?service=Free%20Initial%20Consultation"
            className="btn-mono-primary h-[40px] px-4 text-[11px]"
          >
            Free Consult
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mt-2 max-w-[1440px] mx-auto bg-white rounded-[12px] hairline nav-pill-shadow p-4 space-y-1 pointer-events-auto"
          >
            <Link
              to="/"
              aria-current={isActive("/") ? "page" : undefined}
              className={`block px-3 py-2.5 rounded-[6px] text-[15px] font-medium ${
                isActive("/") ? "bg-[#EAF2FD] text-[#192153] font-semibold" : "text-[#4A5470] hover:bg-[#F1F4F8]"
              }`}
            >
              Home
            </Link>
            {primaryNavLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item.to) ? "page" : undefined}
                className={`block px-3 py-2.5 rounded-[6px] text-[15px] font-medium ${
                  isActive(item.to)
                    ? "bg-[#EAF2FD] text-[#192153] font-semibold"
                    : "text-[#4A5470] hover:bg-[#F1F4F8]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-[#192153]/10 flex flex-col gap-2">
              <Link to="/contact" className="btn-mono-primary w-full">
                Book Free Consultation
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
