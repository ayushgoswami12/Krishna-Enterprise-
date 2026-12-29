import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import SEO from "../components/SEO";
import Footer from "../HomePage/Footer";

const EASE = [0.22, 1, 0.36, 1];

const BROCHURE_VIEW_URL =
  "https://drive.google.com/file/d/1eGDbiu_0t8LZ_ulVDFoHzyuCp-Xa8s3a/view?usp=sharing";
const BROCHURE_EMBED_URL =
  "https://drive.google.com/file/d/1eGDbiu_0t8LZ_ulVDFoHzyuCp-Xa8s3a/preview";

const CHAPTERS = [
  {
    code: "01",
    title: "Induction Motors",
    scope: "E-Class, A-Class & Flange Mount • 415V, 50Hz",
  },
  {
    code: "02",
    title: "Bench & Pipe Grinders",
    scope: "Two & Four Bearing Assemblies • Single & Three Phase",
  },
  {
    code: "03",
    title: "Abrasive Belt Grinders",
    scope: "Single-Side, Double-Side & Belt Sander Lineup",
  },
  {
    code: "04",
    title: "Buff Polishers & Combos",
    scope: "Heavy Workshop Polishers & Dual-Purpose Units",
  },
];

function BrochurePage() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Product Brochure | Krishna Enterprise (FastMake)"
        description="Download or preview the FastMake industrial machinery brochure by Krishna Enterprise Rajkot—specifications for induction motors, bench grinders, belt grinders, and polishers."
        keywords="FastMake Brochure, Krishna Enterprise Catalogue, Electric Motors Rajkot, Bench Grinders"
        path="/Brochure"
      />

      <div
        className="min-h-screen bg-[#ededeb] text-[#0b0b0b] antialiased selection:bg-[#e10600] selection:text-white"
        style={{
          fontFamily:
            '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif',
        }}
      >
        {/* ================= EDITORIAL PUBLICATION HEADER ================= */}
        <section className="pt-12 pb-10 md:pt-20 md:pb-14">
          <div className="mx-auto box-border w-full max-w-[1360px] px-4 sm:px-6 md:px-12">
            {/* Top Metadata Bar */}
            <motion.div
              className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0b0b0b]/55"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <span>Krishna Enterprise • Rajkot</span>
              <span>ISO 9001:2015 • Technical Catalogue</span>
            </motion.div>

            {/* Main Asymmetric Spread */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <h1 className="m-0 text-4xl font-medium leading-[1.03] tracking-[-0.045em] text-[#0b0b0b] sm:text-6xl lg:text-[4.25rem]">
                  <span className="block overflow-hidden pb-1 -mb-1">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.75, delay: 0.06, ease: EASE }}
                    >
                      FastMake
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-1 -mb-1">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
                    >
                      Product Brochure
                      <span className="font-bold text-[#e10600]">.</span>
                    </motion.span>
                  </span>
                </h1>
              </div>

              <motion.div
                className="flex flex-col justify-end lg:col-span-5"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
              >
                <p className="m-0 text-sm leading-relaxed text-[#0b0b0b]/70 sm:text-base">
                  Model charts, motor ratings, bearing configurations, and
                  workshop specifications compiled in a single PDF from our
                  Kotharia Industrial Area facility.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.a
                    href={BROCHURE_VIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={reduce ? undefined : { y: -2 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#0b0b0b] px-7 py-3.5 text-sm font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#e10600]"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 3V15M12 15L7 10M12 15L17 10M4 19H20"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Download Brochure</span>
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={() => setPreviewOpen((prev) => !prev)}
                    whileHover={reduce ? undefined : { y: -2 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#0b0b0b] transition-colors duration-200 hover:border-[#0b0b0b] hover:bg-white"
                  >
                    <span>{previewOpen ? "Close preview" : "Preview PDF"}</span>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= EXPANDABLE PDF VIEWER ================= */}
        <AnimatePresence initial={false}>
          {previewOpen && (
            <motion.section
              key="pdf-viewer"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mx-auto box-border w-full max-w-[1360px] px-4 pb-12 sm:px-6 md:px-12">
                <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_18px_40px_rgba(11,11,11,0.06)]">
                  <div className="flex items-center justify-between border-b border-black/10 bg-[#f6f6f4] px-5 py-3 text-xs">
                    <span className="font-semibold text-[#0b0b0b]">
                      FastMake_Brochure.pdf
                    </span>
                    <a
                      href={BROCHURE_VIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#e10600] no-underline hover:underline"
                    >
                      Open in Google Drive ↗
                    </a>
                  </div>
                  <iframe
                    src={BROCHURE_EMBED_URL}
                    title="FastMake Brochure Preview"
                    className="block h-[72vh] w-full border-0 bg-white"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ================= CATALOGUE INDEX ================= */}
        <section className="pb-16 md:pb-24">
          <div className="mx-auto box-border w-full max-w-[1360px] px-4 sm:px-6 md:px-12">
            <div className="border-t border-black/10">
              {CHAPTERS.map((ch, idx) => (
                <motion.div
                  key={ch.code}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  className="grid grid-cols-1 items-baseline gap-2 border-b border-black/10 py-5 transition-colors duration-200 hover:bg-white/50 sm:grid-cols-12 sm:gap-4 sm:px-3"
                >
                  <span className="text-xs font-bold tracking-wider text-[#e10600] sm:col-span-1">
                    {ch.code}
                  </span>
                  <h2 className="m-0 text-base font-semibold tracking-[-0.02em] text-[#0b0b0b] sm:col-span-5 sm:text-lg">
                    {ch.title}
                  </h2>
                  <p className="m-0 text-xs text-[#0b0b0b]/65 sm:col-span-6 sm:text-right sm:text-sm">
                    {ch.scope}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quiet Footer Link Row */}
            <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#0b0b0b]/65 sm:flex-row sm:items-center">
              <span>Want to inspect individual models directly?</span>
              <div className="flex items-center gap-6">
                <Link
                  to="/Products"
                  className="font-semibold text-[#0b0b0b] no-underline transition-colors hover:text-[#e10600]"
                >
                  Browse catalogue →
                </Link>
                <Link
                  to="/Contact"
                  className="font-semibold text-[#0b0b0b] no-underline transition-colors hover:text-[#e10600]"
                >
                  Request a quote →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default BrochurePage;
