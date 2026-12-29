// FILE: src/HomePage/ReviewsSection.jsx
import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const TRUST_POINTERS = [
  { num: "01", label: "ISO 9001:2015 Processes" },
  { num: "02", label: "100% Copper Winding" },
  { num: "03", label: "In-House Tested • Rajkot" },
  { num: "04", label: "Direct Pan-India Dispatch" },
];

// TODO: Replace sample reviews below with verified Google / IndiaMART customer reviews before launch.
const DEFAULT_REVIEWS = [
  {
    id: "rev-1",
    name: "Rajesh Patel",
    role: "Production Head",
    company: "Shreeji Bathware Industries",
    location: "Morbi, Gujarat",
    category: "Polishers",
    machine: "Heavy Four Bearing Polisher",
    productPath: "/product/11",
    rating: 5,
    highlight: "Minimal shaft vibration across two shifts",
    quote:
      "We run four FastMake buff polishers across two shifts for brass and chrome bathware finishing. Minimal shaft vibration even after years of continuous use.",
  },
  {
    id: "rev-2",
    name: "Maheshbhai Solanki",
    role: "Proprietor",
    company: "Apex Metal Fabrication",
    location: "Rajkot, Gujarat",
    category: "Belt Grinders",
    machine: "Double Side Belt Grinder",
    productPath: "/product/2",
    rating: 5,
    highlight: "Twin 50 × 2000 mm belt stations",
    quote:
      "Having two 50 × 2000 mm belt stations on one machine saves us constant belt changes between rough weld removal and fine finishing.",
  },
  {
    id: "rev-3",
    name: "Kiran Desai",
    role: "Plant Engineer",
    company: "Saurashtra Castings Pvt. Ltd.",
    location: "Jamnagar, Gujarat",
    category: "Grinders",
    machine: "Extra Heavy Four Bearing Grinder",
    productPath: "/product/1",
    rating: 5,
    highlight: "Steady RPM under heavy castings load",
    quote:
      "Castings fettling puts serious load on bench grinders. The four-bearing spindle and copper-wound motor hold steady RPM without overheating.",
  },
  {
    id: "rev-4",
    name: "Nitin Shah",
    role: "Managing Partner",
    company: "Narmada Agro & Pumps",
    location: "Ahmedabad, Gujarat",
    category: "Electric Motors",
    machine: "AC Electric Motor (3-Phase)",
    productPath: "/product/3",
    rating: 5,
    highlight: "Consistent winding & reliable dispatch",
    quote:
      "Consistent winding quality and reliable dispatch timelines from Kotharia. We have standardized on FastMake induction motors for our workshop drives.",
  },
  {
    id: "rev-5",
    name: "Harshad Parmar",
    role: "Workshop Owner",
    company: "Vraj Hardware Fittings",
    location: "Rajkot, Gujarat",
    category: "Polishers",
    machine: "Grinder Cum Abrasive Belt Grinder",
    productPath: "/product/5",
    rating: 5,
    highlight: "Grinding & polishing on one footprint",
    quote:
      "Compact footprint with both grinding and polishing on a single unit. Ideal for stainless steel door handles and architectural hardware batches.",
  },
  {
    id: "rev-6",
    name: "Sandeep Kulkarni",
    role: "Operations Lead",
    company: "Deccan Precision Works",
    location: "Pune, Maharashtra",
    category: "Grinders",
    machine: "Pipe Type Bench Grinder",
    productPath: "/product/9",
    rating: 5,
    highlight: "Extended pipe-arm clearance, zero chatter",
    quote:
      "The extended pipe-type arms give clear working space around the wheels for bulky fabricated frames. Solid cast base with zero chatter.",
  },
];

const HEADER_VARIANTS = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const MASK_LINE_VARIANTS = {
  hidden: { y: "112%" },
  show: {
    y: "0%",
    transition: { duration: 0.95, ease: EASE },
  },
};

const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE },
  },
};

const POINTERS_VARIANTS = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

const POINTER_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

const GRID_VARIANTS = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06 },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: EASE },
  },
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const STYLES = `
.fm-rev {
  --fm-rev-bg: #ededeb;
  --fm-rev-surface: #ffffff;
  --fm-rev-subtle: #f4f3ef;
  --fm-rev-ink: #0b0b0b;
  --fm-rev-muted: rgba(11, 11, 11, 0.66);
  --fm-rev-soft: rgba(11, 11, 11, 0.48);
  --fm-rev-hairline: rgba(11, 11, 11, 0.11);
  --fm-rev-border-strong: rgba(11, 11, 11, 0.24);
  --fm-rev-red: #e10600;
  --fm-rev-white: #ffffff;
  --fm-rev-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --fm-rev-pad: 1.25rem;

  width: 100%;
  background-color: var(--fm-rev-bg);
  background-image: radial-gradient(rgba(11, 11, 11, 0.06) 1px, transparent 1px);
  background-size: 24px 24px;
  color: var(--fm-rev-ink);
  padding: 5rem 0;
  overflow-x: clip;
  border-top: 1px solid var(--fm-rev-hairline);
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.fm-rev *,
.fm-rev *::before,
.fm-rev *::after {
  box-sizing: border-box;
}

.fm-rev ::selection {
  background: var(--fm-rev-red);
  color: var(--fm-rev-white);
}

:where(.fm-rev a) {
  color: inherit;
  text-decoration: none;
}

:where(.fm-rev button) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
}

:where(.fm-rev h2, .fm-rev p, .fm-rev blockquote, .fm-rev ul) {
  margin: 0;
  padding: 0;
}

.fm-rev__container {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 var(--fm-rev-pad);
}

/* ============ TOP ARCHITECTURAL POINTER STRIP ============ */
.fm-rev__pointers {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1.25rem;
  list-style: none;
  padding-bottom: 1.35rem;
  margin-bottom: 2.5rem;
}

.fm-rev__pointers-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--fm-rev-hairline);
  transform-origin: left;
}

.fm-rev__pointer-item {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
}

.fm-rev__pointer-num {
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--fm-rev-red);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.fm-rev__pointer-label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--fm-rev-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ============ HEADER ============ */
.fm-rev__header {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  margin-bottom: 2.5rem;
}

.fm-rev__header-left {
  min-width: 0;
}

.fm-rev__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.17em;
  color: var(--fm-rev-red);
}

.fm-rev__eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--fm-rev-red);
  flex-shrink: 0;
}

.fm-rev__title {
  font-size: clamp(2.25rem, 5vw, 4.25rem);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 0.98;
  color: var(--fm-rev-ink);
}

.fm-rev__mask {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
}

.fm-rev__mask-inner {
  display: block;
}

.fm-rev__dot {
  color: var(--fm-rev-red);
}

.fm-rev__intro {
  margin-top: 1.25rem;
  max-width: 30rem;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--fm-rev-muted);
}

.fm-rev__header-right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.fm-rev__count {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fm-rev-soft);
  font-variant-numeric: tabular-nums;
}

/* ============ FILTER BAR ============ */
.fm-rev__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.32rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--fm-rev-hairline);
}

.fm-rev__filter-btn {
  position: relative;
  cursor: pointer;
  padding: 0.48rem 0.95rem;
  border-radius: 999px;
  color: var(--fm-rev-muted);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  transition: color 0.2s var(--fm-rev-ease);
}

.fm-rev__filter-btn:hover {
  color: var(--fm-rev-ink);
}

.fm-rev__filter-btn.is-active,
.fm-rev__filter-btn.is-active:hover {
  color: var(--fm-rev-white);
}

.fm-rev__filter-btn:focus-visible {
  outline: 2px solid var(--fm-rev-red);
  outline-offset: 2px;
}

.fm-rev__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--fm-rev-ink);
}

.fm-rev__filter-txt {
  position: relative;
  z-index: 1;
}

/* ============ GRID & PREMIUM POINTER-AWARE CARDS ============ */
.fm-rev__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

.fm-rev__card {
  --mx: 50%;
  --my: 0%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.35rem;
  padding: 1.75rem;
  border-radius: 24px;
  background: var(--fm-rev-surface);
  border: 1px solid var(--fm-rev-hairline);
  box-shadow: 0 24px 44px -32px rgba(11, 11, 11, 0.22);
  overflow: hidden;
  transition:
    transform 0.45s var(--fm-rev-ease),
    border-color 0.35s var(--fm-rev-ease),
    box-shadow 0.45s var(--fm-rev-ease);
}

/* Mouse-tracking pointer sheen */
.fm-rev__card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  background: radial-gradient(
    340px circle at var(--mx) var(--my),
    rgba(225, 6, 0, 0.065),
    rgba(11, 11, 11, 0.025) 45%,
    transparent 72%
  );
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s var(--fm-rev-ease);
}

/* Animated top precision accent bar */
.fm-rev__card::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  z-index: 2;
  background: var(--fm-rev-red);
  transform: scaleX(0);
  transform-origin: left;
  pointer-events: none;
  transition: transform 0.5s var(--fm-rev-ease);
}

.fm-rev__card > * {
  position: relative;
  z-index: 1;
}

/* Subtle decorative quotation mark */
.fm-rev__watermark {
  position: absolute;
  top: 0.35rem;
  right: 1.25rem;
  z-index: 0;
  font-size: 6.25rem;
  font-weight: 700;
  line-height: 1;
  color: rgba(11, 11, 11, 0.035);
  user-select: none;
  pointer-events: none;
  transition: transform 0.55s var(--fm-rev-ease), color 0.35s var(--fm-rev-ease);
}

.fm-rev__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.fm-rev__index-stars {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
}

.fm-rev__index {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--fm-rev-soft);
  font-variant-numeric: tabular-nums;
}

.fm-rev__stars {
  display: inline-flex;
  align-items: center;
  gap: 0.18rem;
  color: var(--fm-rev-red);
}

.fm-rev__star-empty {
  color: rgba(11, 11, 11, 0.16);
}

.fm-rev__cat-pill {
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  background: var(--fm-rev-subtle);
  border: 1px solid var(--fm-rev-hairline);
  font-size: 0.62rem;
  font-weight: 700;
  line-height: 1.1;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--fm-rev-muted);
}

/* Key takeaway pointer row */
.fm-rev__takeaway {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--fm-rev-ink);
}

.fm-rev__takeaway-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.2rem;
  height: 1.2rem;
  border-radius: 999px;
  background: rgba(225, 6, 0, 0.09);
  color: var(--fm-rev-red);
  font-size: 0.7rem;
  flex-shrink: 0;
  transition: transform 0.35s var(--fm-rev-ease), background-color 0.3s var(--fm-rev-ease), color 0.3s var(--fm-rev-ease);
}

.fm-rev__quote {
  font-size: 0.96rem;
  line-height: 1.68;
  color: var(--fm-rev-muted);
  font-weight: 400;
}

/* Interactive machine link row */
.fm-rev__machine-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  padding: 0.62rem 0.72rem 0.62rem 0.9rem;
  border-radius: 14px;
  background: var(--fm-rev-subtle);
  border: 1px solid var(--fm-rev-hairline);
  transition: background-color 0.25s var(--fm-rev-ease), border-color 0.25s var(--fm-rev-ease);
}

.fm-rev__machine-link:focus-visible {
  outline: 2px solid var(--fm-rev-red);
  outline-offset: 2px;
}

.fm-rev__machine-meta {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.fm-rev__machine-kicker {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fm-rev-soft);
}

.fm-rev__machine-name {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--fm-rev-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fm-rev__machine-ico {
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 999px;
  background: var(--fm-rev-white);
  border: 1px solid var(--fm-rev-hairline);
  color: var(--fm-rev-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.3s var(--fm-rev-ease), border-color 0.3s var(--fm-rev-ease), color 0.3s var(--fm-rev-ease);
}

.fm-rev__machine-ico svg {
  display: block;
  transition: transform 0.3s var(--fm-rev-ease);
}

/* Author footer */
.fm-rev__author {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-top: 1.15rem;
  border-top: 1px solid var(--fm-rev-hairline);
}

.fm-rev__avatar {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 999px;
  background: var(--fm-rev-ink);
  color: var(--fm-rev-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}

.fm-rev__author-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
}

.fm-rev__name {
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fm-rev-ink);
}

.fm-rev__company {
  font-size: 0.76rem;
  line-height: 1.38;
  color: var(--fm-rev-muted);
}

.fm-rev__location {
  font-size: 0.66rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--fm-rev-soft);
}

/* ============ FOOTER CTA BAR ============ */
.fm-rev__foot {
  margin-top: 2.5rem;
  padding: 1.4rem 1.65rem;
  border-radius: 22px;
  background: var(--fm-rev-surface);
  border: 1px solid var(--fm-rev-hairline);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.15rem;
}

.fm-rev__foot-left {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.fm-rev__foot-dot {
  width: 8px;
  height: 8px;
  margin-top: 0.45rem;
  border-radius: 999px;
  background: var(--fm-rev-red);
  flex-shrink: 0;
}

.fm-rev__foot-text {
  font-size: 0.94rem;
  line-height: 1.58;
  color: var(--fm-rev-muted);
}

.fm-rev__foot-text strong {
  color: var(--fm-rev-ink);
  font-weight: 600;
}

.fm-rev__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.42rem 0.42rem 0.42rem 1.35rem;
  border-radius: 999px;
  background: var(--fm-rev-ink);
  color: var(--fm-rev-white);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
  transition: background-color 0.25s var(--fm-rev-ease), transform 0.25s var(--fm-rev-ease);
}

.fm-rev__cta-ico {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 999px;
  background: var(--fm-rev-red);
  color: var(--fm-rev-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s var(--fm-rev-ease);
}

.fm-rev__cta:focus-visible {
  outline: 2px solid var(--fm-rev-red);
  outline-offset: 3px;
}

/* ============ HOVER (MOUSE ONLY) ============ */
@media (hover: hover) and (pointer: fine) {
  .fm-rev:not(.fm-rev--reduced) .fm-rev__card:hover {
    transform: translateY(-6px);
    border-color: var(--fm-rev-border-strong);
    box-shadow: 0 32px 58px -32px rgba(11, 11, 11, 0.28);
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__card:hover::before {
    opacity: 1;
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__card:hover::after {
    transform: scaleX(1);
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__card:hover .fm-rev__watermark {
    transform: translateY(-4px);
    color: rgba(225, 6, 0, 0.075);
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__card:hover .fm-rev__takeaway-arrow {
    background: var(--fm-rev-red);
    color: var(--fm-rev-white);
    transform: translateX(3px);
  }

  .fm-rev__machine-link:hover {
    background: var(--fm-rev-white);
    border-color: var(--fm-rev-border-strong);
  }

  .fm-rev__machine-link:hover .fm-rev__machine-ico {
    background: var(--fm-rev-red);
    border-color: var(--fm-rev-red);
    color: var(--fm-rev-white);
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__machine-link:hover .fm-rev__machine-ico svg {
    transform: rotate(45deg);
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__cta:hover {
    transform: translateY(-2px);
  }

  .fm-rev:not(.fm-rev--reduced) .fm-rev__cta:hover .fm-rev__cta-ico {
    transform: translate(2px, -2px);
  }
}

/* ============ RESPONSIVE ============ */
@media (min-width: 680px) {
  .fm-rev__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fm-rev__foot {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 960px) {
  .fm-rev {
    --fm-rev-pad: 3rem;
    padding: 7rem 0;
  }

  .fm-rev__pointers {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin-bottom: 3rem;
  }

  .fm-rev__header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2.5rem;
    margin-bottom: 3rem;
  }

  .fm-rev__header-right {
    align-items: flex-end;
  }

  .fm-rev__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.45rem;
  }

  .fm-rev__card {
    padding: 1.9rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-rev__filter-btn,
  .fm-rev__card,
  .fm-rev__card::before,
  .fm-rev__card::after,
  .fm-rev__watermark,
  .fm-rev__takeaway-arrow,
  .fm-rev__machine-link,
  .fm-rev__machine-ico,
  .fm-rev__machine-ico svg,
  .fm-rev__cta,
  .fm-rev__cta-ico {
    transition: none;
  }

  .fm-rev__card:hover,
  .fm-rev__card:hover .fm-rev__watermark,
  .fm-rev__card:hover .fm-rev__takeaway-arrow,
  .fm-rev__machine-link:hover .fm-rev__machine-ico svg,
  .fm-rev__cta:hover,
  .fm-rev__cta:hover .fm-rev__cta-ico {
    transform: none;
  }
}
`;

function formatIndex(num) {
  return String(num).padStart(2, "0");
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function StarRating({ rating }) {
  const safeRating = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="fm-rev__stars" aria-label={`${safeRating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={star <= safeRating ? undefined : "fm-rev__star-empty"}
        >
          <path d="M12 2.5l2.93 5.94 6.56.95-4.75 4.63 1.12 6.53L12 17.46 6.14 20.55l1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewsSection({
  eyebrow = "Client Reviews",
  title = "Built for Indian industry: FastMake reviews.",
  intro = "Feedback from workshops, foundries, and manufacturers running FastMake grinders, polishers, and electric motors across India.",
  reviews = DEFAULT_REVIEWS,
  googleReviewUrl = "",
}) {
  const titleId = useId();
  const reduce = Boolean(useReducedMotion());
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(reviews.map((r) => r.category).filter(Boolean)));
    return ["All", ...unique];
  }, [reviews]);

  const visibleReviews = useMemo(() => {
    if (activeCategory === "All") return reviews;
    return reviews.filter((r) => r.category === activeCategory);
  }, [activeCategory, reviews]);

  const cleanTitle = typeof title === "string" ? title.replace(/\.+$/, "") : title;

  const handleCardPointerMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  if (reviews.length === 0) return null;

  return (
    <section
      className={`fm-rev${reduce ? " fm-rev--reduced" : ""}`}
      aria-labelledby={titleId}
    >
      <style>{STYLES}</style>

      <div className="fm-rev__container">
        {/* ================= TOP ARCHITECTURAL POINTERS ================= */}
        <motion.ul
          className="fm-rev__pointers"
          aria-label="FastMake engineering standards"
          variants={reduce ? undefined : POINTERS_VARIANTS}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.25 }}
        >
          {TRUST_POINTERS.map((pt) => (
            <motion.li
              key={pt.num}
              className="fm-rev__pointer-item"
              variants={reduce ? undefined : POINTER_ITEM_VARIANTS}
            >
              <span className="fm-rev__pointer-num">{pt.num}</span>
              <span className="fm-rev__pointer-label">{pt.label}</span>
            </motion.li>
          ))}
          <motion.span
            className="fm-rev__pointers-rule"
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={reduce ? undefined : { scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE }}
          />
        </motion.ul>

        {/* ================= EDITORIAL HEADER + FILTER BAR ================= */}
        <motion.div
          className="fm-rev__header"
          variants={reduce ? undefined : HEADER_VARIANTS}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="fm-rev__header-left">
            <motion.p
              className="fm-rev__eyebrow"
              variants={reduce ? undefined : FADE_UP_VARIANTS}
            >
              <span className="fm-rev__eyebrow-dot" aria-hidden="true" />
              <span>{eyebrow}</span>
            </motion.p>

            <h2 id={titleId} className="fm-rev__title">
              <span className="fm-rev__mask">
                <motion.span
                  className="fm-rev__mask-inner"
                  variants={reduce ? undefined : MASK_LINE_VARIANTS}
                >
                  {cleanTitle}
                  <span className="fm-rev__dot">.</span>
                </motion.span>
              </span>
            </h2>

            <motion.p
              className="fm-rev__intro"
              variants={reduce ? undefined : FADE_UP_VARIANTS}
            >
              {intro}
            </motion.p>
          </div>

          <motion.div
            className="fm-rev__header-right"
            variants={reduce ? undefined : FADE_UP_VARIANTS}
          >
            <span className="fm-rev__count">
              Showing {formatIndex(visibleReviews.length)} / {formatIndex(reviews.length)}
            </span>

            <div
              className="fm-rev__filters"
              role="group"
              aria-label="Filter reviews by machine category"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`fm-rev__filter-btn${isActive ? " is-active" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="fm-rev-filter-pill"
                        className="fm-rev__filter-bg"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 32 }
                        }
                      />
                    )}
                    <span className="fm-rev__filter-txt">{cat}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* ================= REVIEWS GRID ================= */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory}
            className="fm-rev__grid"
            variants={reduce ? undefined : GRID_VARIANTS}
            initial={reduce ? false : "hidden"}
            animate="show"
            exit={reduce ? undefined : "exit"}
          >
            {visibleReviews.map((review, idx) => (
              <motion.article
                key={review.id}
                className="fm-rev__card"
                variants={reduce ? undefined : CARD_VARIANTS}
                onPointerMove={handleCardPointerMove}
              >
                <span className="fm-rev__watermark" aria-hidden="true">
                  “
                </span>

                <div className="fm-rev__card-top">
                  <div className="fm-rev__index-stars">
                    <span className="fm-rev__index">{formatIndex(idx + 1)}</span>
                    <StarRating rating={review.rating} />
                  </div>
                  {review.category && (
                    <span className="fm-rev__cat-pill">{review.category}</span>
                  )}
                </div>

                {review.highlight && (
                  <p className="fm-rev__takeaway">
                    <span className="fm-rev__takeaway-arrow" aria-hidden="true">
                      →
                    </span>
                    <span>{review.highlight}</span>
                  </p>
                )}

                <blockquote className="fm-rev__quote">
                  “{review.quote}”
                </blockquote>

                {review.machine && (
                  <Link
                    to={review.productPath || "/Products"}
                    className="fm-rev__machine-link"
                    aria-label={`View ${review.machine} specifications`}
                  >
                    <span className="fm-rev__machine-meta">
                      <span className="fm-rev__machine-kicker">Machine in use</span>
                      <span className="fm-rev__machine-name">{review.machine}</span>
                    </span>
                    <span className="fm-rev__machine-ico" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </Link>
                )}

                <footer className="fm-rev__author">
                  <span className="fm-rev__avatar" aria-hidden="true">
                    {getInitials(review.name)}
                  </span>
                  <div className="fm-rev__author-meta">
                    <span className="fm-rev__name">{review.name}</span>
                    <span className="fm-rev__company">
                      {review.role}, {review.company}
                    </span>
                    {review.location && (
                      <span className="fm-rev__location">{review.location}</span>
                    )}
                  </div>
                </footer>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ================= FOOTER CTA BAR ================= */}
        <motion.div
          className="fm-rev__foot"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div className="fm-rev__foot-left">
            <span className="fm-rev__foot-dot" aria-hidden="true" />
            <p className="fm-rev__foot-text">
              <strong>Running FastMake machines in your workshop?</strong> Share
              your experience or speak directly with our Rajkot team.
            </p>
          </div>

          {googleReviewUrl ? (
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fm-rev__cta"
            >
              <span>Leave a Google Review</span>
              <span className="fm-rev__cta-ico" aria-hidden="true">
                ↗
              </span>
            </a>
          ) : (
            <Link to="/Contact" className="fm-rev__cta">
              <span>Request a Quote</span>
              <span className="fm-rev__cta-ico" aria-hidden="true">
                ↗
              </span>
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}
// new review

export default ReviewsSection;
