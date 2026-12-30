import React, { useEffect, useState } from "react";
import { Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useQueryParam, useRouter } from "../router";
import { siteConfig } from "../data/site";
import { services } from "../data/services";

export function ContactPage() {
  const { setSeo } = useRouter();
  const initialService = useQueryParam("service");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService || "Free Initial Consultation",
    message: "",
    website: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSeo(
      "Contact ZelixAI Nagpur | Free Initial Consultation",
      "Call +91 9168432121, WhatsApp +91 7522915151, or email info@zelixai.in to schedule a free consultation with ZelixAI in Somalwada, Nagpur."
    );
  }, [setSeo]);

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const serviceOptions = ["Free Initial Consultation", ...services.map((s) => s.title)];

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ZelixAI, my name is ${form.name || "(name)"}. I'm reaching out regarding ${form.service}. ${form.message}`.trim()
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.website) return; // Honeypot trap

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div>
      <section className="hero-atmosphere -mt-[74px] pt-[124px] pb-14 border-b border-[#192153]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#825D2E]">
            Contact
          </span>
          <h1 className="font-semibold text-4xl sm:text-6xl tracking-[-0.03em] text-[#192153]">
            Book a free consultation
          </h1>
          <p className="text-base sm:text-lg text-[#4A5470] max-w-2xl leading-relaxed">
            Reach our Somalwada, Nagpur office directly for AI consulting, automation projects, or IT job placement guidance.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact & Real Map */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#192153] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">Call</p>
                  <a href={siteConfig.phoneHref} className="text-base font-semibold text-[#192153] hover:text-[#825D2E]">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-[#192153] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">WhatsApp</p>
                  <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-base font-semibold text-[#192153] hover:text-[#825D2E]">
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#192153] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">Email</p>
                  <a href={siteConfig.emailHref} className="text-base font-semibold text-[#192153] hover:text-[#825D2E]">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#192153] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4A5470]">Office</p>
                  <p className="text-sm sm:text-base font-medium text-[#192153] leading-snug">
                    {siteConfig.addressLine1}, {siteConfig.addressLine2}
                  </p>
                  <p className="text-xs text-[#4A5470] mt-1">{siteConfig.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] hairline overflow-hidden bg-[#F8FAFD]">
              <iframe
                title="ZelixAI office location in Somalwada, Nagpur"
                src={siteConfig.mapsEmbedUrl}
                className="w-full h-60 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-4 flex items-center justify-between border-t border-[#192153]/10">
                <span className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#4A5470]">
                  Somalwada, Nagpur
                </span>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.06em] font-medium text-[#192153] underline underline-offset-4 hover:text-[#825D2E]"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Accessible Form */}
          <div className="lg:col-span-7 bg-[#F8FAFD] hairline rounded-[16px] p-7 sm:p-9">
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-12 h-12 rounded-[10px] bg-[#192153] text-white mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-[#192153]">
                    Ready to send your request
                  </h2>
                  <p className="text-sm text-[#4A5470] max-w-md mx-auto leading-relaxed">
                    Connect your preferred backend endpoint to store leads automatically, or send the prefilled summary right now via WhatsApp or email.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-mono-primary">
                    Send via WhatsApp
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(form.service)}&body=${encodeURIComponent(
                      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\n${form.message}`
                    )}`}
                    className="btn-mono-secondary"
                  >
                    Open in Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-mono uppercase tracking-[0.06em] text-[#4A5470] hover:text-[#192153] underline underline-offset-4 cursor-pointer px-2"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="text-2xl font-semibold text-[#192153]">Tell us about your goal</h2>

                {error && (
                  <div role="alert" className="p-3.5 rounded-[6px] bg-rose-50 border border-rose-200 text-sm text-rose-800">
                    {error}
                  </div>
                )}

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="c-name" className="block text-sm font-medium text-[#192153]">
                      Full name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-[6px] bg-white hairline text-sm text-[#192153] focus:outline-none focus:border-[#192153]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="c-email" className="block text-sm font-medium text-[#192153]">
                      Email address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-[6px] bg-white hairline text-sm text-[#192153] focus:outline-none focus:border-[#192153]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="c-phone" className="block text-sm font-medium text-[#192153]">
                      Phone or WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 9168432121"
                      className="w-full px-3.5 py-2.5 rounded-[6px] bg-white hairline text-sm text-[#192153] focus:outline-none focus:border-[#192153]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="c-service" className="block text-sm font-medium text-[#192153]">
                      Service or topic
                    </label>
                    <select
                      id="c-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[6px] bg-white hairline text-sm text-[#192153] focus:outline-none focus:border-[#192153]"
                    >
                      {!serviceOptions.includes(form.service) && (
                        <option value={form.service}>{form.service}</option>
                      )}
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-message" className="block text-sm font-medium text-[#192153]">
                    Details
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your workflow, project timeline, or career goal..."
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white hairline text-sm text-[#192153] focus:outline-none focus:border-[#192153]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button type="submit" className="btn-mono-primary cursor-pointer">
                    Prepare Request
                  </button>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-mono-secondary">
                    WhatsApp Direct
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
