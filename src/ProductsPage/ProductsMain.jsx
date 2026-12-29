// src/ProductsPage/ProductsMain.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigationType, useSearchParams } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Navbar from "../HomePage/Navbar";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";

import benchgrinders4bearings from "./productsImg/BENCH GRINDERS (FOUR BEARINGS) THREE PHASE.jpg";
import doublesidegrinder from "./productsImg/DOUBLESIDE ABRASIVE BELT GRINDER THREE PHASE.jpg";
import eclassthreee from "./productsImg/ACMOTORNew.jpeg";
import polishercum from "./productsImg/GRINDER CUM ABRASIVENew.jpeg";
import beltsandermachine from "./productsImg/AbrasiveBeltNew.jpeg";
import PipeGrinder2 from "./productsImg/Bench Grinders 2 phase .jpg";
import PipeGrinder4 from "./productsImg/PIPE GRINDERS (FOUR BEARINGS) THREE & SINGLE PHASE.jpg";
import PolishertwobearingsImg from "./productsImg/POLISHERS(TWO BEARINGS) THREE & SINGLE PHASE.jpg";
import PolisherfourbearingsImg from "./productsImg/POLISHERS(FOUR BEARINGS) THREE PHASE.jpg";
import BenchGrinder2BearingSingleImg from "./productsImg/BENCH GRINDER TWO BEARING SINGLE.jpg";
import GrindercumPolisher2Bearings from "./productsImg/GRINDERS CUM POLISHERS (TWO BEARINGS).jpg";
import FlexibleshaftGrinder from "./productsImg/FLEXIBLE SHAFT GRINDERS(WITHOUT SHAFT).jpg";
import HeavyDoubleSide from "./productsImg/HEAVY DOUBLE SIDE ABRASIVE BELT GRINDER.jpg";

const MotionLink = motion(Link);

const EASE = [0.22, 1, 0.36, 1];

const HEADLINE_LINES = [
  "Discover",
  "Everything You",
  "Need In One Place",
];

const CATEGORIES = [
  "All",
  "Electric Motors",
  "Bench & Pipe Grinders",
  "Belt Grinders",
  "Polishers",
];

const PRODUCTS = [
  { id: 1, code: "FM-BG04", tag: "Best Seller", name: "EXTRA HEAVY FOUR BEARING GRINDER", category: "Bench & Pipe Grinders", phase: "Three Phase", duty: "4 Bearings", image: benchgrinders4bearings, width: 800, height: 1200 },
  { id: 2, code: "FM-AB02", tag: "Heavy Duty", name: "DOUBLE SIDE BELT GRINDER", category: "Belt Grinders", phase: "Three Phase", duty: "Double Side", image: doublesidegrinder, width: 800, height: 1200 },
  { id: 3, code: "FM-EM01", tag: "E / A / Flange", name: "AC ELECTRIC MOTOR", category: "Electric Motors", phase: "415V • 50Hz", duty: "E / A / Flange", keywords: "three phase e-class a-class flange mount", image: eclassthreee, width: 1200, height: 800 },
  { id: 5, code: "FM-PL05", tag: "Dual Purpose", name: "GRINDER CUM ABRASIVE BELT GRINDER", category: "Polishers", phase: "Industrial", duty: "Dual Function", image: polishercum, width: 800, height: 1200 },
  { id: 6, code: "FM-BS06", tag: "Precision", name: "ABRASIVE BELT GRINDER MACHINE", category: "Belt Grinders", phase: "Industrial", duty: "Sanding", image: beltsandermachine, width: 1200, height: 800 },
  { id: 13, code: "FM-BG13", tag: "Three Phase", name: "HEAVY DUTY BENCH GRINDERS", category: "Bench & Pipe Grinders", phase: "Three Phase", duty: "2 Bearings", image: BenchGrinder2BearingSingleImg, width: 1200, height: 800 },
  { id: 8, code: "FM-BG08", tag: "Two Phase", name: "EXTRA HEAVY FOUR BEARING GRINDER", category: "Bench & Pipe Grinders", phase: "Two Phase", duty: "4 Bearings", image: PipeGrinder2, width: 1200, height: 800 },
  { id: 9, code: "FM-PG09", tag: "3 & 1 Phase", name: "PIPE TYPE BENCH GRINDER", category: "Bench & Pipe Grinders", phase: "3 & 1 Phase", duty: "4 Bearings", keywords: "single phase three phase", image: PipeGrinder4, width: 1200, height: 800 },
  { id: 10, code: "FM-PL10", tag: "3 & 1 Phase", name: "BENCH POLISHER", category: "Polishers", phase: "3 & 1 Phase", duty: "2 Bearings", keywords: "single phase three phase", image: PolishertwobearingsImg, width: 800, height: 1200 },
  { id: 11, code: "FM-PL11", tag: "Three Phase", name: "HEAVY FOUR BEARING POLISHER", category: "Polishers", phase: "Three Phase", duty: "4 Bearings", image: PolisherfourbearingsImg, width: 800, height: 1200 },
  { id: 12, code: "FM-BG12", tag: "Single Phase", name: "HEAVY DUTY BENCH GRINDERS", category: "Bench & Pipe Grinders", phase: "Single Phase", duty: "2 Bearings", image: BenchGrinder2BearingSingleImg, width: 1200, height: 800 },
  { id: 14, code: "FM-GP14", tag: "Dual Duty", name: "GRINDER CUM POLISHER", category: "Polishers", phase: "Dual Duty", duty: "2 Bearings", image: GrindercumPolisher2Bearings, width: 1200, height: 800 },
  { id: 15, code: "FM-FS15", tag: "Flexible Shaft", name: "FLEXIBLE GRINDER", category: "Bench & Pipe Grinders", phase: "Flexible", duty: "Without Shaft", image: FlexibleshaftGrinder, width: 1200, height: 800 },
  { id: 16, code: "FM-AB16", tag: "Heavy Duty", name: "HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER", category: "Belt Grinders", phase: "Heavy Duty", duty: "Double Side", image: HeavyDoubleSide, width: 1200, height: 800 },
];

const SPOTLIGHT_IDS = [1, 3, 5];

/* In-memory cache so each product image is trimmed & normalized once per session */
const NORMALIZED_CACHE = new Map();
const CANVAS_W = 800;
const CANVAS_H = 600;
const FIT_W = 680; // 85% of 800
const FIT_H = 480; // 80% of 600
const WHITE_CUTOFF = 240; // threshold ~15 from pure white (255)

function normalizeImageInBrowser(src) {
  if (NORMALIZED_CACHE.has(src)) {
    return Promise.resolve(NORMALIZED_CACHE.get(src));
  }

  return new Promise((resolve) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) {
          resolve(src);
          return;
        }

        const scanCanvas = document.createElement("canvas");
        scanCanvas.width = w;
        scanCanvas.height = h;
        const scanCtx = scanCanvas.getContext("2d", { willReadFrequently: true });
        scanCtx.fillStyle = "#ffffff";
        scanCtx.fillRect(0, 0, w, h);
        scanCtx.drawImage(img, 0, 0);

        const { data } = scanCtx.getImageData(0, 0, w, h);
        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < h; y++) {
          const rowOffset = y * w * 4;
          for (let x = 0; x < w; x++) {
            const idx = rowOffset + x * 4;
            if (
              data[idx] < WHITE_CUTOFF ||
              data[idx + 1] < WHITE_CUTOFF ||
              data[idx + 2] < WHITE_CUTOFF
            ) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        const trimW = maxX >= minX ? maxX - minX + 1 : w;
        const trimH = maxY >= minY ? maxY - minY + 1 : h;
        const cropX = maxX >= minX ? minX : 0;
        const cropY = maxY >= minY ? minY : 0;

        const scale = Math.min(FIT_W / trimW, FIT_H / trimH);
        const drawW = Math.round(trimW * scale);
        const drawH = Math.round(trimH * scale);
        const drawX = Math.round((CANVAS_W - drawW) / 2);
        const drawY = Math.round((CANVAS_H - drawH) / 2);

        const outCanvas = document.createElement("canvas");
        outCanvas.width = CANVAS_W;
        outCanvas.height = CANVAS_H;
        const outCtx = outCanvas.getContext("2d");
        outCtx.fillStyle = "#ffffff";
        outCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        outCtx.imageSmoothingEnabled = true;
        outCtx.imageSmoothingQuality = "high";
        outCtx.drawImage(scanCanvas, cropX, cropY, trimW, trimH, drawX, drawY, drawW, drawH);

        const dataUrl = outCanvas.toDataURL("image/jpeg", 0.9);
        NORMALIZED_CACHE.set(src, dataUrl);
        resolve(dataUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

function NormalizedProductImage({ src, alt, priority, className }) {
  const [normalizedSrc, setNormalizedSrc] = useState(
    () => NORMALIZED_CACHE.get(src) || src
  );

  useEffect(() => {
    if (NORMALIZED_CACHE.has(src)) {
      setNormalizedSrc(NORMALIZED_CACHE.get(src));
      return undefined;
    }

    let active = true;
    normalizeImageInBrowser(src).then((result) => {
      if (active) setNormalizedSrc(result);
    });
    return () => {
      active = false;
    };
  }, [src]);

  return (
    <OptimizedImage
      src={normalizedSrc}
      alt={alt}
      width={CANVAS_W}
      height={CANVAS_H}
      priority={priority}
      className={className}
    />
  );
}

function tokenize(str) {
  return str
    .toLowerCase()
    .replace(/[-•&/,()]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function getSearchVariants(word) {
  const variants = [word];
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) {
    variants.push(word.slice(0, -1));
  }
  return variants;
}

function ProductsMain() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigationType = useNavigationType();
  const reduce = useReducedMotion();

  const rawCategory = (searchParams.get("category") || "All").trim().toLowerCase();
  const activeCategory =
    CATEGORIES.find((c) => c.toLowerCase() === rawCategory) || "All";
  const query = searchParams.get("q") || "";

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [navigationType]);

  const handleCategoryChange = (cat) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (cat === "All") {
          next.delete("category");
        } else {
          next.set("category", cat);
        }
        return next;
      },
      { replace: true }
    );
  };

  const handleQueryChange = (val) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (val) {
          next.set("q", val);
        } else {
          next.delete("q");
        }
        return next;
      },
      { replace: true }
    );
  };

  const handleClearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const spotlightProducts = useMemo(
    () => SPOTLIGHT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean),
    []
  );

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const isFiltering = activeCategory !== "All" || isSearching;

  const { filteredProducts, otherCategoryProducts } = useMemo(() => {
    const queryWords = tokenize(trimmedQuery);

    const matchesSearch = (p) => {
      if (queryWords.length === 0) return true;
      const productWords = tokenize(
        [p.name, p.code, p.tag, p.category, p.phase, p.duty, p.keywords]
          .filter(Boolean)
          .join(" ")
      );
      return queryWords.every((qw) => {
        const variants = getSearchVariants(qw);
        return variants.some((v) =>
          v.length === 1
            ? productWords.some((pw) => pw === v)
            : productWords.some((pw) => pw.startsWith(v))
        );
      });
    };

    const primary = PRODUCTS.filter(
      (p) => (activeCategory === "All" || p.category === activeCategory) && matchesSearch(p)
    );

    const others =
      activeCategory !== "All" && queryWords.length > 0
        ? PRODUCTS.filter((p) => p.category !== activeCategory && matchesSearch(p))
        : [];

    return { filteredProducts: primary, otherCategoryProducts: others };
  }, [activeCategory, trimmedQuery]);

  const totalMatches = filteredProducts.length + otherCategoryProducts.length;

  const renderProductCard = (product, index) => (
    <MotionLink
      key={product.id}
      to={`/product/${product.id}`}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              duration: 0.35,
              delay: Math.min(index, 7) * 0.03,
              ease: EASE,
            }
      }
      whileHover={
        reduce
          ? undefined
          : { y: -4, transition: { duration: 0.2, delay: 0, ease: EASE } }
      }
      className="group box-border flex cursor-pointer flex-col overflow-hidden rounded-xl border border-black/8 bg-white no-underline shadow-[0_4px_16px_rgba(11,11,11,0.03)] transition-shadow duration-300 hover:border-black/20 hover:shadow-[0_18px_36px_rgba(11,11,11,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e10600]"
    >
      <div className="flex items-center justify-between px-4 pt-4">
        <span className="rounded-md bg-[#f3f2ef] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#55555a]">
          {product.duty}
        </span>
        <span className="font-mono text-[10px] font-medium text-black/35">
          {product.code}
        </span>
      </div>

      <div className="flex aspect-[4/3] w-full items-center justify-center p-4">
        <NormalizedProductImage
          src={product.image}
          alt={`${product.name} - FastMake by Krishna Enterprise`}
          priority={index < 4}
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="px-4 pb-4">
        <h3 className="m-0 text-xs font-semibold uppercase leading-snug tracking-[0.02em] text-[#111111]">
          {product.name}
        </h3>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-black/6 bg-[#f7f7f5] px-4 py-2.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-[#55555a]">
          <span className="text-[#e10600]">★</span> {product.phase}
        </span>
        <span className="font-semibold text-[#111111] transition-colors group-hover:text-[#e10600]">
          Specs ↗
        </span>
      </div>
    </MotionLink>
  );

  return (
    <>
      <SEO
        title="Industrial Products | Electric Motors, Polishers & Grinders | Krishna Enterprise"
        description="Browse FastMake industrial machinery by Krishna Enterprise Rajkot: Three & Single Phase Electric Motors, Bench Grinders, Buff Polishers, Belt Sanders, and Abrasive Belt Grinders."
        keywords="FastMake Products, Electric Motors Rajkot, Bench Grinders, Buff Polishers, Abrasive Belt Grinders, Belt Sander Machine, Pipe Grinder"
        path="/Products"
      />

      {/* Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-[#e10600]"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Layered Background (Alabaster + Subtle Dot Grid + Soft Ambient Glows) */}
      <div
        className="relative min-h-screen overflow-x-clip bg-[#fafaf8] text-[#111111] antialiased selection:bg-[#e10600] selection:text-white"
        style={{
          backgroundImage:
            "radial-gradient(rgba(11, 11, 11, 0.07) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      >
        {/* Ambient Studio Glows */}
        <div
          className="pointer-events-none fixed -top-32 right-[-8%] z-0 h-[520px] w-[520px] rounded-full bg-[#e10600]/[0.07] blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none fixed top-[35%] left-[-12%] z-0 h-[480px] w-[480px] rounded-full bg-[#111111]/[0.05] blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Navbar />

          {/* ================= HEADER + SEARCH & SELECT BARS ================= */}
          <section className="pt-10 pb-8 md:pt-14 md:pb-12">
            <div className="mx-auto box-border w-full max-w-[1360px] px-5 md:px-12">
              <div className="pb-8 md:pb-10">
                <motion.div
                  className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e10600]"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <span className="h-[6px] w-[6px] rounded-full bg-[#e10600]" aria-hidden="true" />
                  <span>FastMake Industrial Catalog</span>
                </motion.div>

                <h1 className="m-0 max-w-2xl text-3xl font-normal uppercase leading-[1.05] tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-[3.6rem]">
                  {HEADLINE_LINES.map((line, idx) => (
                    <span key={line} className="block overflow-hidden pb-1 -mb-1">
                      <motion.span
                        className="block"
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.8,
                          delay: 0.08 + idx * 0.1,
                          ease: EASE,
                        }}
                      >
                        {line}
                        {idx === HEADLINE_LINES.length - 1 && (
                          <span className="font-semibold text-[#e10600]">.</span>
                        )}
                      </motion.span>
                    </span>
                  ))}
                </h1>
              </div>

              {/* Animated Divider */}
              <motion.div
                className="mb-7 h-px w-full origin-left bg-black/15"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
              />

              {/* Pill Category Tabs + Rounded Search Bar */}
              <motion.div
                className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
              >
                <div className="flex flex-wrap gap-2" role="group" aria-label="Product categories">
                  {CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleCategoryChange(cat)}
                        className={`relative cursor-pointer rounded-full border px-4 py-2 text-[0.84rem] font-medium transition-colors duration-200 ${
                          isActive
                            ? "border-transparent text-white"
                            : "border-[#dfdeda] bg-white text-[#626266] hover:border-[#bdbcb8] hover:text-[#0b0b0b]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="pm-active-tab"
                            className="absolute inset-0 z-0 rounded-full bg-[#0b0b0b]"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative box-border w-full shrink-0 md:w-[280px]">
                  <svg
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#626266]"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M20 20L16.2 16.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  <input
                    type="search"
                    placeholder="Search machines..."
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    aria-label="Search products"
                    className="box-border h-[42px] w-full rounded-full border border-[#dfdeda] bg-white pl-10 pr-4 text-[0.86rem] text-[#0b0b0b] outline-none transition-colors duration-200 focus:border-[#0b0b0b]"
                  />
                </div>
              </motion.div>
            </div>
          </section>

          {/* ================= 3-COLUMN SPOTLIGHT (Hidden while actively searching/filtering) ================= */}
          <AnimatePresence initial={false}>
            {!isFiltering && (
              <motion.section
                key="spotlight-section"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mx-auto box-border w-full max-w-[1360px] px-5 pb-14 md:px-12 md:pb-20">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {spotlightProducts.map((product, idx) => (
                      <MotionLink
                        key={product.id}
                        to={`/product/${product.id}`}
                        initial={reduce ? false : { opacity: 0, y: 28 }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.65, delay: idx * 0.1, ease: EASE },
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        whileHover={
                          reduce
                            ? undefined
                            : { y: -5, transition: { duration: 0.2, delay: 0, ease: EASE } }
                        }
                        transition={{ duration: 0.2, ease: EASE }}
                        className="group relative box-border flex aspect-[4/4.2] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-black/8 bg-gradient-to-b from-[#f1f0ec] to-[#e7e6e2] p-5 no-underline shadow-[0_8px_24px_rgba(11,11,11,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_44px_rgba(11,11,11,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e10600]"
                      >
                        <div className="flex justify-end">
                          <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#111111] shadow-xs">
                            {product.tag}
                          </span>
                        </div>

                        <div className="my-auto flex aspect-[4/3] w-full items-center justify-center p-2">
                          <NormalizedProductImage
                            src={product.image}
                            alt={`${product.name} - FastMake`}
                            priority
                            className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-end justify-between gap-4 pt-2">
                          <h2 className="m-0 text-xs font-semibold uppercase tracking-[0.04em] text-[#111111]">
                            {product.name}
                          </h2>
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-[#111111] transition-all duration-300 group-hover:bg-[#e10600] group-hover:text-white">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M7 17L17 7M17 7H8M17 7V16"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                      </MotionLink>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* ================= FULL FILTERABLE CATALOG ================= */}
          <section className="pb-20">
            <div className="mx-auto box-border w-full max-w-[1360px] px-5 md:px-12">
              <motion.div
                className="mb-8 flex flex-col justify-between gap-2 border-t border-black/10 pt-10 sm:flex-row sm:items-end"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div>
                  <h2 className="m-0 text-2xl font-normal uppercase tracking-[-0.02em] text-[#111111] sm:text-3xl">
                    {isSearching
                      ? `Results for “${trimmedQuery}”`
                      : activeCategory !== "All"
                      ? activeCategory
                      : "All Machines"}
                  </h2>
                  <p className="mt-1 text-xs text-[#626266]">
                    Showing <strong className="text-[#111111]">{totalMatches}</strong> of{" "}
                    {PRODUCTS.length} FastMake industrial products
                  </p>
                </div>

                {isFiltering && (
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="self-start cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#e10600] hover:underline sm:self-auto"
                  >
                    Clear Filters ✕
                  </button>
                )}
              </motion.div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCategory}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.16, ease: EASE }}
                >
                  {totalMatches === 0 ? (
                    <div className="rounded-xl border border-black/10 bg-white/90 px-4 py-16 text-center text-sm text-[#626266] backdrop-blur-sm">
                      <p>No machines found matching “{trimmedQuery}”.</p>
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="mt-4 cursor-pointer rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#e10600]"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <>
                      {filteredProducts.length > 0 && (
                        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                          {filteredProducts.map((product, index) =>
                            renderProductCard(product, index)
                          )}
                        </div>
                      )}

                      {otherCategoryProducts.length > 0 && (
                        <div
                          className={
                            filteredProducts.length > 0
                              ? "mt-14 border-t border-black/10 pt-10"
                              : ""
                          }
                        >
                          <div className="mb-6 flex items-baseline justify-between gap-2">
                            <h3 className="m-0 text-lg font-medium uppercase tracking-[-0.01em] text-[#111111] sm:text-xl">
                              Also found in other categories
                            </h3>
                            <span className="text-xs text-[#626266]">
                              {otherCategoryProducts.length}{" "}
                              {otherCategoryProducts.length === 1 ? "machine" : "machines"}
                            </span>
                          </div>

                          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {otherCategoryProducts.map((product, index) =>
                              renderProductCard(product, index)
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default ProductsMain;
