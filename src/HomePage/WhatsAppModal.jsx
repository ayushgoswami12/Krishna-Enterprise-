import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Wp from "./whatsapp.png";

const EASE = [0.22, 1, 0.36, 1];

const PHONE = "919106243213";
const PHONE_DISPLAY = "+91 91062 43213";

const TOPICS = [
  { label: "Electric motors", text: "electric motors" },
  { label: "Grinders", text: "bench and pipe grinders" },
  { label: "Polishers", text: "buff polishers" },
  { label: "Belt machines", text: "belt grinders and sanders" },
  { label: "Bulk order", text: "a bulk order" },
];

const buildUrl = (topic) => {
  const about = topic ? topic.text : "your industrial machines";
  const msg = `Hello Krishna Enterprise (FastMake), I would like to inquire about ${about}.`;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
};

/* Non-blocking contact card that sits in the corner (not a full-screen modal). */
function WhatsAppModal({ isOpen, onClose }) {
  const reduce = useReducedMotion();
  const [topic, setTopic] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="fm-wa-title"
          initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            transformOrigin: "bottom right",
            fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
          }}
          className="fixed bottom-3 left-3 right-3 z-[90] overflow-hidden rounded-[22px] border border-black/[0.09] bg-[#f4f3f0] p-5 text-[#0b0b0b] shadow-[0_1px_0_rgba(255,255,255,0.7)_inset,0_30px_70px_-12px_rgba(11,11,11,0.28)] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[23.5rem] sm:p-6"
        >
          {/* top row */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0b0b0b]/60">
              <img src={Wp} alt="" width={18} height={18} className="h-[18px] w-[18px]" decoding="async" />
              WhatsApp
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[#0b0b0b]/55 transition-colors duration-200 hover:bg-black/[0.07] hover:text-[#0b0b0b]"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* headline */}
          <h2
            id="fm-wa-title"
            className="m-0 mt-5 text-[1.7rem] font-medium leading-[1.04] tracking-[-0.045em]"
          >
            Ask the people
            <br />
            who build them<span className="text-[#e10600]">.</span>
          </h2>
          <p className="m-0 mt-3 max-w-[19rem] text-[13px] leading-[1.55] text-[#0b0b0b]/65">
            Prices, motor specs, bulk quotes. Straight to our team in Rajkot.
          </p>

          {/* topic chips -> change the pre-filled message */}
          <p className="m-0 mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]/45">
            I'm asking about
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Topic">
            {TOPICS.map((t, i) => {
              const active = topic?.label === t.label;
              return (
                <motion.button
                  key={t.label}
                  type="button"
                  onClick={() => setTopic(active ? null : t)}
                  aria-pressed={active}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 + i * 0.05, ease: EASE }}
                  className={`relative cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 ${
                    active
                      ? "border-transparent text-white"
                      : "border-black/[0.14] bg-transparent text-[#0b0b0b]/70 hover:border-black/40 hover:text-[#0b0b0b]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fm-wa-chip"
                      className="absolute inset-0 z-0 rounded-full bg-[#0b0b0b]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href={buildUrl(topic)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 flex items-center justify-between rounded-full bg-[#0b0b0b] py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-white no-underline transition-colors duration-300 hover:bg-[#e10600]"
          >
            <span>Message us on WhatsApp</span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#0b0b0b] transition-transform duration-300 group-hover:translate-x-0.5">
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>

          {/* footer */}
          <div className="mt-4 flex items-center justify-between border-t border-black/[0.09] pt-3.5 text-[12px] text-[#0b0b0b]/55">
            <span className="font-medium tabular-nums text-[#0b0b0b]/80">{PHONE_DISPLAY}</span>
            <span>Rajkot, Gujarat</span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

WhatsAppModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default WhatsAppModal;