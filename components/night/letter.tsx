"use client";

import { useEffect, useId, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { SITE_EMAIL } from "@/lib/site";

// 08.15. The form is a letter with gaps. Once it is sent, the sheet folds,
// goes into the basket, and the stage pulls the basket up and lights the studio.

// The values are what app/api/contact accepts.
const TOPICS = [
  { value: "web", label: "bir web sitesi" },
  { value: "mobil", label: "bir uygulama" },
  { value: "oyun", label: "bir mobil oyun" },
  { value: "film", label: "bir kısa film" },
  { value: "eticaret", label: "bir e-ticaret sitesi" },
  { value: "crm", label: "bir yönetim paneli" },
  { value: "diger", label: "başka bir iş" },
] as const;

const STILL = "(prefers-reduced-motion: reduce)";
const tell = (sent: boolean): boolean => window.dispatchEvent(new CustomEvent("vexloft:sent", { detail: sent }));

/** Folds the sheet in three and drops it into the basket. */
async function post(sheet: HTMLElement): Promise<void> {
  const basket = document.getElementById("sepet")?.getBoundingClientRect();
  const s = sheet.getBoundingClientRect();
  if (!basket?.width || window.matchMedia(STILL).matches) return;
  const x = basket.left + basket.width / 2 - (s.left + s.width / 2);
  const y = basket.top + basket.height * 0.62 - (s.top + s.height / 2);
  const small = (basket.width * 0.5) / s.width;
  await sheet.animate(
    [
      { transform: "none", clipPath: "inset(0 0 0 0)", offset: 0, easing: "cubic-bezier(.4,0,.6,1)" },
      { transform: "none", clipPath: "inset(33% 0 33% 0)", offset: 0.3, easing: "cubic-bezier(.5,0,.2,1)" },
      { transform: `translate(${x * 0.72}px, ${y - 90}px) scale(${mix(1, small, 0.8)}) rotate(5deg)`, clipPath: "inset(33% 0 33% 0)", offset: 0.75, easing: "ease-in" },
      { transform: `translate(${x}px, ${y}px) scale(${small}) rotate(-3deg)`, clipPath: "inset(33% 0 33% 0)", offset: 1 },
    ],
    { duration: 1500, fill: "forwards" },
  ).finished;
}
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

export function Letter(): React.ReactElement {
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [problem, setProblem] = useState("");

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
    } catch (err) {
      setStatus("error");
      setProblem(
        (err instanceof Error && err.message !== "Failed to fetch" && err.message) ||
          "Notunuz gönderilemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.",
      );
      return;
    }
    trackEvent("generate_lead", { service_type: data.serviceType });
    section.current?.scrollIntoView({ behavior: window.matchMedia(STILL).matches ? "auto" : "smooth" });
    await new Promise((r) => setTimeout(r, window.matchMedia(STILL).matches ? 0 : 450));
    await post(form).catch(() => undefined);
    tell(true);
    setStatus("sent");
  }

  const gap =
    "border-0 border-b border-ink/45 bg-transparent px-1 py-0.5 text-[1em] font-semibold text-ink placeholder:font-normal placeholder:text-ink/60 hover:border-ink focus:border-ink focus:bg-lamp/15 focus:outline-none focus-visible:shadow-[0_2px_0_0_var(--color-ink)] rounded-none min-h-[2em]";

  return (
    <section ref={section} id="iletisim" data-scene="letter" data-steps="1" aria-labelledby="iletisim-baslik" className="relative flex min-h-(--stage) flex-col justify-center px-4 pb-32 pt-[54svh] sm:px-10 land:pb-24 land:pt-8 lg:px-16">
      <div data-panel>
        {status === "sent" ? (
          <div className="max-w-[30rem] bg-cream p-7 text-ink sm:p-10">
            <h2 id="iletisim-baslik" ref={thanks} tabIndex={-1} className="font-heading text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-none tracking-[-0.025em] outline-none">
              Notunuz bize ulaştı.
            </h2>
            <p className="mt-4 text-[1.25rem] leading-[1.5]">Işığı yaktık. Size e-postayla yanıt vereceğiz.</p>
            <button
              type="button"
              onClick={() => {
                tell(false);
                setStatus("idle");
              }}
              className="line-link mt-3"
            >
              Yeni bir not yazın
            </button>
          </div>
        ) : (
          <form ref={sheet} onSubmit={send} aria-labelledby="iletisim-baslik" className="letter relative max-w-[39rem] bg-cream p-6 text-ink sm:p-10 land:w-[40vw] land:min-w-[25rem] land:p-[min(2.75rem,2.6vw)]">
            {/* Spam trap: hidden from people and screen readers, bots fill it */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <h2 id="iletisim-baslik" className="font-heading text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-none tracking-[-0.025em]">
              Bize yazın
            </h2>
            <div className="mt-5 text-[clamp(1.1875rem,1.55vw,1.4375rem)] leading-[2]">
              <p>
                Merhaba, ben{" "}
                <input name="name" type="text" required maxLength={100} autoComplete="name" aria-label="Adınız" placeholder="adınız" className={`${gap} w-[9em] max-w-full sm:w-[11em]`} />
              </p>
              <p>
                Size{" "}
                <select name="serviceType" required defaultValue="" aria-label="Ne yaptırmak istiyorsunuz?" className={`${gap} letter-select w-[10.5em] max-w-full cursor-pointer invalid:font-normal invalid:text-ink/70`}>
                  <option value="" disabled>
                    seçin
                  </option>
                  {TOPICS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>{" "}
                yaptırmak istiyorum.
              </p>
              <label htmlFor={`${id}-message`} className="block">
                Aklımdaki şu:
              </label>
              <textarea
                id={`${id}-message`}
                name="message"
                required
                maxLength={5000}
                rows={3}
                placeholder="birkaç cümle yeter"
                className="letter-lines block w-full resize-y rounded-none border-0 bg-transparent px-1 font-semibold leading-[2] text-ink placeholder:font-normal placeholder:text-ink/60 focus:bg-lamp/15 focus:outline-none focus-visible:shadow-[0_2px_0_0_var(--color-ink)]"
              />
              <p>
                E-posta adresim{" "}
                <input name="email" type="email" required maxLength={200} autoComplete="email" aria-label="E-posta adresiniz" placeholder="siz@ornek.com" className={`${gap} w-[12em] max-w-full`} />
              </p>
              <p>
                Telefon numaram{" "}
                <input name="phone" type="tel" maxLength={30} autoComplete="tel" aria-label="Telefon numaranız, isteğe bağlı" placeholder="isterseniz yazın" className={`${gap} w-[10em] max-w-full`} />
              </p>
            </div>
            <p role="alert" className={problem ? "mt-4 font-semibold text-[#a3200d]" : "sr-only"}>
              {problem}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <button type="submit" disabled={status === "sending"} className="btn btn-ink disabled:opacity-60">
                {status === "sending" ? "Gönderiliyor" : "Notu gönderin"}
              </button>
              <a href={`mailto:${SITE_EMAIL}`} className="line-link text-[1.0625rem]">
                {SITE_EMAIL}
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
