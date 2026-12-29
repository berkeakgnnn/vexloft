"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GA_ID, saveConsent } from "@/lib/analytics";
import { useConsent } from "./use-consent";

// KVKK: analytics cookies need explicit opt-in, so the banner asks first and
// GA stays off until "Kabul et". Shown once; the choice is kept in localStorage.
export function CookieConsent(): React.ReactElement | null {
  const consent = useConsent();
  const reduceMotion = useReducedMotion();

  if (!GA_ID) return null;
  const open = consent === null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Çerez tercihi"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed left-4 right-4 top-20 z-[70] rounded-[4px] bg-cream p-5 text-ink shadow-[0_18px_40px_rgb(4_8_30/0.35)] md:bottom-24 md:left-auto md:right-5 md:top-auto md:max-w-[25rem]"
        >
          <p className="text-[1rem] leading-normal">
            Ziyaretleri Google Analytics ile ölçmek istiyoruz. Bunun için çerez
            kullanmamıza izin veriyor musunuz?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => saveConsent("granted")}
              className="min-h-11 rounded-[4px] bg-ink px-5 font-semibold text-cream hover:bg-night"
            >
              Kabul et
            </button>
            <button
              type="button"
              onClick={() => saveConsent("denied")}
              className="min-h-11 rounded-[4px] border border-ink/50 px-5 font-semibold hover:border-ink"
            >
              Reddet
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
