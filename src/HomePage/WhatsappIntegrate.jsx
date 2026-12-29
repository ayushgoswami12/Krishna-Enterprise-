import { useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WhatsAppModal from "./WhatsAppModal";
import Wp from "./whatsapp.png";

const KEY = "fm_wa_modal_dismissed";
const EASE = [0.22, 1, 0.36, 1];

/*
  Opens once per visit, but only after the visitor has shown interest:
  either they scrolled ~30% of the page, or `delayMs` passed.
  After dismissing, a small launcher stays in the corner.
*/
function WhatsappIntegrate({ delayMs = 9000, scrollTrigger = 0.3, showFloatingButton = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const reduce = useReducedMotion();

  const dismissed = () => {
    try {
      return sessionStorage.getItem(KEY) === "true";
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (dismissed()) return undefined;

    const open = () => setIsOpen(true);
    const timer = setTimeout(open, delayMs);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= scrollTrigger) {
        open();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [delayMs, scrollTrigger]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(KEY, "true");
    } catch {
      /* storage blocked: ignore */
    }
  }, []);

  return (
    <>
      <WhatsAppModal isOpen={isOpen} onClose={handleClose} />

      <AnimatePresence>
        {showFloatingButton && !isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Chat with Krishna Enterprise on WhatsApp"
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.4, ease: EASE }}
            whileHover={reduce ? undefined : { y: -2 }}
            className="fixed bottom-4 right-4 z-[80] inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-black/[0.09] bg-[#f4f3f0]/90 py-2 pl-2.5 pr-4 text-[13px] font-semibold text-[#0b0b0b] shadow-[0_14px_34px_-8px_rgba(11,11,11,0.28)] backdrop-blur-md transition-colors duration-200 hover:bg-white sm:bottom-5 sm:right-5"
            style={{ fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif' }}
          >
            <img src={Wp} alt="" width={26} height={26} className="h-[26px] w-[26px]" decoding="async" />
            <span>Chat with us</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

WhatsappIntegrate.propTypes = {
  delayMs: PropTypes.number,
  scrollTrigger: PropTypes.number,
  showFloatingButton: PropTypes.bool,
};

export default WhatsappIntegrate;