import { useState } from "react";
import emailjs from "emailjs-com";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import SEO from "../components/SEO";

const EASE = [0.22, 1, 0.36, 1];

/* EmailJS (public keys are meant to live in the client) */
const SERVICE_ID = "service_905g9ks";
const TEMPLATE_ID = "template_5kekbwd";
const PUBLIC_KEY = "Jb4FfYuJQW1UbD-tq";

const PHONE = "+919106243213";
const PHONE_DISPLAY = "+91 91062 43213";
const EMAIL = "info@krishnafastmake.com";
const ADDRESS =
  "Plot No. 87, Bhagyalaxmi Seat Metal, Hari Om Ind. Area, Kotharia, Rajkot, Gujarat 360022";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Krishna Enterprise, " + ADDRESS
)}`;
const WHATSAPP_URL =
  "https://wa.me/919106243213?text=" +
  encodeURIComponent("Hello Krishna Enterprise (FastMake), I would like to inquire about your industrial machines.");

const TOPICS = ["Electric motors", "Grinders", "Polishers", "Belt machines", "Bulk order", "Something else"];

const DETAILS = [
  { label: "Phone", value: PHONE_DISPLAY, href: `tel:${PHONE}` },
  { label: "WhatsApp", value: "Chat with our team", href: WHATSAPP_URL, external: true },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Visit", value: ADDRESS, href: MAPS_URL, external: true },
];

const FONT = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif';

const fieldClass =
  "peer box-border block w-full border-0 border-b border-black/[0.18] bg-transparent px-0 py-2.5 text-[15px] text-[#0b0b0b] outline-none transition-colors duration-200 placeholder:text-[#0b0b0b]/30 focus:border-[#0b0b0b]";
const labelClass =
  "block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]/50 transition-colors peer-focus:text-[#0b0b0b]";

const Contact = () => {
  const reduce = useReducedMotion();
  const [values, setValues] = useState({ name: "", email: "", number: "", message: "", company: "" });
  const [topic, setTopic] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    // honeypot: real people never fill this hidden field
    if (values.company) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: values.name,
          email: values.email,
          number: values.number,
          message: topic ? `[Topic: ${topic}]\n\n${values.message}` : values.message,
        },
        PUBLIC_KEY
      );
      setStatus("sent");
    } catch (err) {
      console.error("EmailJS failed:", err);
      setStatus("error");
    }
  };

  const reset = () => {
    setValues({ name: "", email: "", number: "", message: "", company: "" });
    setTopic(null);
    setStatus("idle");
  };

  const rise = (i = 0, base = 0.15) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay: base + i * 0.08, ease: EASE },
        };

  return (
    <>
      <SEO
        title="Contact Us | Krishna Enterprise Rajkot (FastMake)"
        description="Contact Krishna Enterprise in Kotharia, Rajkot, Gujarat for Electric Motors, Buff Polishers, Belt Grinders & Bench Grinders. Call +91-9106243213 or email info@krishnafastmake.com."
        keywords="Contact Krishna Enterprise Rajkot, FastMake Phone Number, Industrial Machinery Rajkot Address"
        path="/Contact"
      />

      <div className="min-h-screen bg-[#ededeb] text-[#0b0b0b] antialiased selection:bg-[#e10600] selection:text-white" style={{ fontFamily: FONT }}>
        <Navbar />

        <main className="mx-auto box-border w-full max-w-[1360px] px-5 pb-20 pt-12 md:px-12 md:pb-28 md:pt-16">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-20">
          <div>
          {/* ---------- Header ---------- */}
          <motion.p
            className="m-0 mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e10600]"
            {...rise(0, 0.05)}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" aria-hidden="true" />
            Contact
          </motion.p>

          <h1 className="m-0 text-[clamp(2.6rem,6.4vw,5.4rem)] font-medium leading-[1.02] tracking-[-0.045em]">
            {["Powering Industries with Reliable Motors"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: EASE }}
                >
                  {line}
                  {i === 1 && <span className="text-[#e10600]">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="mt-6 max-w-md text-[15px] leading-[1.6] text-[#0b0b0b]/65" {...rise(0, 0.4)}>
            Tell us what you need, motor sizes, grinder specs or a bulk quote, and our team in Rajkot will get back to you.
          </motion.p>

          {/* ---------- Details ---------- */}
            <div className="mt-12 md:mt-14">
              <ul className="m-0 list-none p-0">
                {DETAILS.map((d, i) => (
                  <motion.li key={d.label} className="border-t border-black/[0.12] last:border-b" {...rise(i, 0.5)}>
                    <a
                      href={d.href}
                      {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1.5 py-5 text-inherit no-underline md:grid-cols-[8rem_minmax(0,1fr)_auto] md:py-6"
                    >
                      <span className="col-span-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]/50 md:col-span-1">
                        {d.label}
                      </span>
                      <span className="min-w-0 break-words text-[1.05rem] font-medium leading-[1.35] tracking-[-0.02em] transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-[#e10600] md:text-[1.25rem]">
                        {d.value}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-lg text-[#0b0b0b]/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#e10600]"
                      >
                        ↗
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

          </div>

            {/* Form card */}
            <motion.div
              className="relative box-border min-w-0 rounded-[26px] border border-black/[0.08] bg-[#f7f6f3] p-6 shadow-[0_30px_70px_-30px_rgba(11,11,11,0.25)] sm:p-9"
              {...rise(0, 0.45)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex min-h-[26rem] flex-col items-start justify-center"
                  >
                    <span className="mb-6 grid h-14 w-14 place-items-center rounded-full bg-[#0b0b0b]">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <motion.path
                          d="M5 12.5l4.5 4.5L19 7.5"
                          stroke="#fff"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={reduce ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                        />
                      </svg>
                    </span>
                    <h2 className="m-0 text-[2rem] font-medium leading-[1.05] tracking-[-0.045em]">
                      Message received<span className="text-[#e10600]">.</span>
                    </h2>
                    <p className="mb-0 mt-3 max-w-sm text-[15px] leading-[1.6] text-[#0b0b0b]/65">
                      Thanks{values.name ? `, ${values.name.split(" ")[0]}` : ""}. We’ll reply to {values.email || "you"} as soon as we can. For anything urgent, call {PHONE_DISPLAY}.
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-8 cursor-pointer rounded-full border border-black/[0.18] bg-transparent px-5 py-2.5 text-[13px] font-semibold text-[#0b0b0b] transition-colors duration-200 hover:border-[#0b0b0b] hover:bg-[#0b0b0b] hover:text-white"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={sendEmail}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-7"
                    noValidate={false}
                  >
                    <div>
                      <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]/50">
                        I’m asking about
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Topic">
                        {TOPICS.map((t) => {
                          const active = topic === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setTopic(active ? null : t)}
                              className={`relative cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 ${
                                active
                                  ? "border-transparent text-white"
                                  : "border-black/[0.16] text-[#0b0b0b]/70 hover:border-black/40 hover:text-[#0b0b0b]"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="fm-contact-chip"
                                  className="absolute inset-0 z-0 rounded-full bg-[#0b0b0b]"
                                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                />
                              )}
                              <span className="relative z-10">{t}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2">
                      <div className="flex flex-col-reverse">
                        <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" value={values.name} onChange={onChange} className={fieldClass} />
                        <label htmlFor="name" className={labelClass}>Name</label>
                      </div>
                      <div className="flex flex-col-reverse">
                        <input id="number" name="number" type="tel" inputMode="tel" required autoComplete="tel" pattern="[0-9+\-\s()]{7,18}" title="Enter a valid phone number" placeholder="+91" value={values.number} onChange={onChange} className={fieldClass} />
                        <label htmlFor="number" className={labelClass}>Phone</label>
                      </div>
                    </div>

                    <div className="flex flex-col-reverse">
                      <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" value={values.email} onChange={onChange} className={fieldClass} />
                      <label htmlFor="email" className={labelClass}>Email</label>
                    </div>

                    <div className="flex flex-col-reverse">
                      <textarea id="message" name="message" required rows={4} placeholder="Which machine, what size, how many?" value={values.message} onChange={onChange} className={`${fieldClass} resize-none`} />
                      <label htmlFor="message" className={labelClass}>Message</label>
                    </div>

                    {/* honeypot (hidden from people) */}
                    <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group box-border flex w-full cursor-pointer items-center justify-between rounded-full bg-[#0b0b0b] py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#e10600] disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:min-w-[17rem]"
                      >
                        <span>{status === "sending" ? "Sending…" : "Send message"}</span>
                        <span className="ml-6 grid h-10 w-10 place-items-center rounded-full bg-white text-[#0b0b0b]">
                          {status === "sending" ? (
                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
                              <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                          ) : (
                            <svg className="transition-transform duration-300 group-hover:translate-x-0.5" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </span>
                      </button>

                      <div aria-live="polite" className="min-h-[1.5rem]">
                        {status === "error" && (
                          <p className="mb-0 mt-4 text-[13px] leading-[1.5] text-[#b42318]">
                            Sorry, that didn’t go through. Please try again, or{" "}
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                              message us on WhatsApp
                            </a>
                            .
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Contact;