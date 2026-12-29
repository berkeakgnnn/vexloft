"use client";

import { useEffect, useId, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// The values are what app/api/contact accepts.
const TOPICS = [
  { value: "web", label: "Web sitesi" },
  { value: "mobil", label: "Uygulama" },
  { value: "oyun", label: "Mobil oyun" },
  { value: "film", label: "Kısa film" },
  { value: "eticaret", label: "E-ticaret" },
  { value: "crm", label: "Yönetim paneli" },
  { value: "diger", label: "Başka bir şey" },
] as const;

interface ContactFormProps {
  onSent: () => void;
  onReset: () => void;
}

export function ContactForm({ onSent, onReset }: ContactFormProps): React.ReactElement {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [problem, setProblem] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);

  // The form is gone: tell screen readers, but let the scene do the scrolling.
  useEffect(() => {
    if (status === "sent") thanks.current?.focus({ preventScroll: true });
  }, [status]);

  async function send(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setProblem("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, phone: data.phone || undefined }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error);
      }
      trackEvent("generate_lead", { service_type: data.serviceType });
      form.reset();
      setStatus("sent");
      onSent();
    } catch (err) {
      setStatus("error");
      setProblem(
        (err instanceof Error && err.message !== "Failed to fetch" && err.message) ||
          "Notunuz gönderilemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.",
      );
    }
  }

  const field =
    "mt-1 block w-full rounded-[3px] border border-ink/45 bg-white px-3.5 py-3 text-[1.0625rem] text-ink placeholder:text-ink/55 focus:border-ink focus:outline-2 focus:outline-offset-0 focus:outline-lamp";
  const label = "block text-[1.0625rem] font-semibold";

  if (status === "sent") {
    return (
      <div className="rounded-[4px] bg-cream p-7 text-ink sm:p-9">
        <h2 ref={thanks} tabIndex={-1} className="font-heading text-[2.25rem] font-bold leading-none tracking-[-0.02em] outline-none">
          Notunuz ulaştı.
        </h2>
        <p className="mt-4 text-[1.1875rem] leading-[1.5]">Işığı yaktık. Size e-postayla döneceğiz.</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            onReset();
          }}
          className="line-link mt-3"
        >
          Yeni bir not yazın
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={send} className="relative rounded-[4px] bg-cream p-6 text-ink sm:p-9">
      {/* Spam trap: hidden from people and screen readers, bots fill it */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <label htmlFor={`${id}-message`} className={label}>
        Ne yapmak istiyorsunuz?
      </label>
      <textarea
        id={`${id}-message`}
        name="message"
        required
        maxLength={5000}
        rows={4}
        placeholder="Birkaç cümle yeter."
        className={`${field} resize-y`}
      />

      <fieldset className="mt-5">
        <legend className={label}>Konu</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label
              key={t.value}
              className="flex min-h-11 cursor-pointer items-center rounded-[3px] border border-ink/45 px-3.5 text-[1.0625rem] has-checked:border-ink has-checked:bg-ink has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-lamp"
            >
              <input type="radio" name="serviceType" value={t.value} required className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Adınız
          </label>
          <input id={`${id}-name`} name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Telefon <span className="font-normal">(isteğe bağlı)</span>
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor={`${id}-email`} className={label}>
          E-posta
        </label>
        <input id={`${id}-email`} name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </div>

      <p role="alert" className={problem ? "mt-5 font-semibold text-[#a3200d]" : "sr-only"}>
        {problem}
      </p>
      <button type="submit" disabled={status === "sending"} className="btn btn-ink mt-6 w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Gönderiliyor" : "Notu gönderin"}
      </button>
    </form>
  );
}
