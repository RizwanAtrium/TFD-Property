"use client";

import { Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";

type LeadFormProps = {
  endpoint?: string;
  title?: string;
  submitLabel?: string;
  source: string;
};

export function LeadForm({
  endpoint = "/api/leads",
  title = "Request private access",
  submitLabel = "Send inquiry",
  source,
}: LeadFormProps) {
  const ref = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const form = ref.current;
      if (!form) {
        return;
      }

      gsap.fromTo(
        form,
        { autoAlpha: 0, y: 30, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: form,
            start: "top 84%",
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  async function submit(formData: FormData) {
    setLoading(true);
    setMessage("");
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, source }),
    });
    const data = (await response.json()) as { trackingId?: string };
    setLoading(false);
    setMessage(`Inquiry logged: ${data.trackingId ?? "mock-success"}`);
  }

  return (
    <form ref={ref} action={submit} className="border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
      <h3 className="font-serif text-3xl text-white">{title}</h3>
      <div className="mt-6 grid gap-3">
        <input required name="name" placeholder="Full name" className="form-input" />
        <input required name="email" type="email" placeholder="Email" className="form-input" />
        <input name="phone" placeholder="Phone or WhatsApp" className="form-input" />
        <textarea name="message" placeholder="Budget, market, timing" rows={4} className="form-input resize-none" />
      </div>
      <button type="submit" disabled={loading} className="btn-gold mt-5 w-full justify-center disabled:opacity-60">
        <Send size={17} />
        {loading ? "Sending..." : submitLabel}
      </button>
      {message ? <p className="mt-4 text-sm text-[#C9A84C]">{message}</p> : null}
      <p className="mt-4 text-xs leading-6 text-white/45">
        Routed to mocked HubSpot and Salesforce pipelines with SEO source tracking.
      </p>
    </form>
  );
}
