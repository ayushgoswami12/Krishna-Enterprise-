// src/ProductsPage/abc.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import FlexibleshaftGrinderImg from "./productsImg/FLEXIBLE SHAFT GRINDERS(WITHOUT SHAFT).jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  {
    model: "KFG-01",
    hp: "1",
    hpNum: 1,
    kw: "0.75",
    kwNum: 0.75,
    phase: "3 & 1",
    shaft: "2 Mts.",
    shaftNum: 2,
    shaftKey: "2",
    shortTag: "1 HP • 2m",
  },
  {
    model: "KFG-02",
    hp: "1.5",
    hpNum: 1.5,
    kw: "1.10",
    kwNum: 1.1,
    phase: "3 & 1",
    shaft: "2 Mts.",
    shaftNum: 2,
    shaftKey: "2",
    shortTag: "1.5 HP • 2m",
  },
  {
    model: "KFG-03",
    hp: "2",
    hpNum: 2,
    kw: "1.50",
    kwNum: 1.5,
    phase: "3 & 1",
    shaft: "3 Mts.",
    shaftNum: 3,
    shaftKey: "3",
    shortTag: "2 HP • 3m",
  },
];

const MAX_HP = 2;
const MAX_KW = 1.5;
const MAX_SHAFT = 3;

const FILTERS = [
  { id: "all", label: "All Models (3)" },
  { id: "2", label: "2 Mts. Shaft (2)" },
  { id: "3", label: "3 Mts. Shaft (1)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Supplied Without Flexible Shaft",
    detail:
      "Motor drive unit rated for 2 Mts. (1 HP & 1.5 HP) and 3 Mts. (2 HP) flexible shafts—ideal as a direct replacement drive or paired with your existing shaft assembly.",
  },
  {
    num: "02",
    title: "Three & Single Phase Options",
    detail:
      "Available across three models from 1 HP to 2 HP (0.75 kW to 1.50 kW) in both three-phase and single-phase configurations for workshop flexibility.",
  },
  {
    num: "03",
    title: "100% Copper Winding • Rajkot",
    detail:
      "Manufactured under ISO 9001:2015 processes at Kotharia Industrial Area with direct dispatch support across India.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for FLEXIBLE GRINDER (Without Shaft, 3 & 1 Phase) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, ${row.phase} Phase, Shaft Length ${row.shaft}).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | FLEXIBLE GRINDER (Without Shaft) | ${row.hp} HP (${row.kw} kW) | ${row.phase} Phase | Rated Shaft Length ${row.shaft}`;
}

/* Interactive schematic showing motor drive unit + optional flexible shaft interface */
function FlexibleGrinderSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-fg__schematic-svg"
      role="img"
      aria-label={`Flexible grinder drive unit schematic for ${row.model}, ${row.hp} HP, rated for ${row.shaft} shaft length, supplied without shaft`}
    >
      <defs>
        <pattern id="fm-fg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-fg-grid)" />

      {/* Ground datum line under motor drive unit */}
      <line x1="44" y1="178" x2="256" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Centerline axis */}
      <line
        x1="46"
        y1="116"
        x2="250"
        y2="116"
        stroke="rgba(225,6,0,0.45)"
        strokeWidth="1"
        strokeDasharray="6 4"
      />

      {/* Top Rated Shaft Length Dimension */}
      <line x1="248" y1="24" x2="248" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="370" y1="24" x2="370" y2="104" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="248" y1="24" x2="370" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="248,24 255,20.5 255,27.5" fill="#0b0b0b" />
      <polygon points="370,24 363,20.5 363,27.5" fill="#0b0b0b" />
      <rect x="251" y="12" width="116" height="23" rx="11.5" fill="#0b0b0b" />
      <text
        x="309"
        y="27"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        RATED: {row.shaft.toUpperCase()}
      </text>

      {/* Terminal Box */}
      <rect
        x="123"
        y="52"
        width="44"
        height="16"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <line x1="123" y1="58" x2="167" y2="58" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />

      {/* Rear Fan Cowl */}
      <path
        d="M80 73 H65 Q56 73 56 83 V149 Q56 159 65 159 H80 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[84, 96, 108, 120, 132, 144].map((y) => (
        <line
          key={y}
          x1="62"
          y1={y}
          x2="73"
          y2={y}
          stroke="rgba(11,11,11,0.28)"
          strokeWidth="1.2"
        />
      ))}

      {/* Main Finned Motor Body */}
      <rect
        x="80"
        y="68"
        width="130"
        height="96"
        rx="3"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.6"
      />
      {[80, 91, 102, 130, 141, 152].map((y) => (
        <line
          key={y}
          x1="90"
          y1={y}
          x2="200"
          y2={y}
          stroke="rgba(11,11,11,0.18)"
          strokeWidth="1.3"
        />
      ))}

      {/* Mounting Feet */}
      <rect x="94" y="164" width="30" height="14" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
      <rect x="166" y="164" width="30" height="14" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />

      {/* Drive-End Shield */}
      <path
        d="M210 76 H221 L228 86 V146 L221 156 H210 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Flexible Shaft Drive Coupling Collar */}
      <rect
        x="228"
        y="102"
        width="20"
        height="28"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="236"
        y="110"
        width="12"
        height="12"
        rx="1"
        fill="rgba(225,6,0,0.22)"
        stroke="#e10600"
        strokeWidth="1"
      />

      {/* Dashed Reference Flexible Shaft (Not Included) */}
      <path
        d="M 252 116 C 276 116, 286 134, 310 134 C 334 134, 342 116, 362 116"
        fill="none"
        stroke="#e10600"
        strokeWidth="2"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <rect
        x="362"
        y="110"
        width="16"
        height="12"
        rx="2"
        fill="none"
        stroke="rgba(11,11,11,0.45)"
        strokeWidth="1.2"
        strokeDasharray="3 2"
      />

      {/* Coupling & Not-Included Labels */}
      <text
        x="238"
        y="156"
        textAnchor="middle"
        fill="rgba(11,11,11,0.52)"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="0.06em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        COUPLING
      </text>
      <text
        x="312"
        y="156"
        textAnchor="middle"
        fill="#e10600"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="0.06em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        SHAFT NOT INCLUDED
      </text>

      {/* Right-Side Supply Callout */}
      <text
        x="388"
        y="107"
        fill="rgba(11,11,11,0.52)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        SUPPLY
      </text>
      <text
        x="388"
        y="120"
        fill="#0b0b0b"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        No Shaft
      </text>
      <text
        x="388"
        y="132"
        fill="rgba(11,11,11,0.56)"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Drive Only
      </text>

      {/* Bottom Annotated Model Strip */}
      <text
        x="24"
        y="202"
        fill="#0b0b0b"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="0.04em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.model} • {row.hp} HP / {row.kw} kW
      </text>
      <text
        x="436"
        y="202"
        textAnchor="end"
        fill="rgba(11,11,11,0.55)"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.04em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.phase} Phase • {row.shaft} Rated
      </text>
    </svg>
  );
}

const STYLES = `
.fm-fg,
.fm-fg__lightbox {
  --bg: #ededeb;
  --surface: #ffffff;
  --stage: #f6f6f4;
  --subtle: #f4f3ef;
  --ink: #0b0b0b;
  --muted: rgba(11, 11, 11, 0.65);
  --soft: rgba(11, 11, 11, 0.48);
  --border: rgba(11, 11, 11, 0.1);
  --border-strong: rgba(11, 11, 11, 0.22);
  --red: #e10600;
  --red-dark: #b80500;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

.fm-fg {
  width: 100%;
  min-width: 0;
  overflow-x: clip;
  background-color: var(--bg);
  background-image: radial-gradient(rgba(11, 11, 11, 0.065) 1px, transparent 1px);
  background-size: 24px 24px;
  color: var(--ink);
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.fm-fg *, .fm-fg *::before, .fm-fg *::after { box-sizing: border-box; }
.fm-fg ::selection { background: var(--red); color: #ffffff; }
:where(.fm-fg a) { color: inherit; text-decoration: none; }
:where(.fm-fg button) { font: inherit; color: inherit; }
.fm-fg a:focus-visible,
.fm-fg button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-fg__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-fg__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-fg__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-fg__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-fg__back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink);
  transition: color 0.2s var(--ease);
}
.fm-fg__back:hover { color: var(--red); }
.fm-fg__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-fg__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-fg__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.85rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: var(--red);
}
.fm-fg__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-fg__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-fg__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-fg__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-fg__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-fg__chip {
  padding: 0.36rem 0.78rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid var(--border);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

/* ============ STAGE + NAMEPLATE SPLIT ============ */
.fm-fg__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-fg__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-fg__stage-btn {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 7%;
  border: 0;
  cursor: zoom-in;
  background-color: var(--stage);
  background-image: radial-gradient(rgba(11, 11, 11, 0.08) 1px, transparent 1px);
  background-size: 18px 18px;
  overflow: hidden;
}
.fm-fg__stage-img,
.fm-fg__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-fg__stage-btn:hover .fm-fg__stage-img,
.fm-fg__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-fg__stage-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 2;
  padding: 0.38rem 0.8rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid var(--border);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-fg__zoom-pill {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.82);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.fm-fg__media-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 1.35rem;
  background: var(--surface);
  border-top: 1px solid var(--border);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--soft);
}
.fm-fg__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-fg__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-fg__plate {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.4rem;
  padding: 1.6rem;
  border-radius: 26px;
  background: #ffffff;
  color: #0b0b0b;
  border: 1px solid rgba(11, 11, 11, 0.12);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.22);
  overflow: hidden;
}
.fm-fg__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-fg__plate > * {
  position: relative;
  z-index: 1;
}

.fm-fg__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-fg__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-fg__copy-btn {
  cursor: pointer;
  padding: 0.36rem 0.82rem;
  border-radius: 999px;
  border: 1px solid rgba(11, 11, 11, 0.15);
  background: #f4f3ef;
  color: #0b0b0b;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: background 0.2s var(--ease), border-color 0.2s var(--ease);
}
.fm-fg__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-fg__copy-btn.is-copied,
.fm-fg__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed Model Selector Switch Bay */
.fm-fg__hp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-fg__hp-pill {
  position: relative;
  cursor: pointer;
  padding: 0.52rem 0.3rem;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-variant-numeric: tabular-nums;
  transition: color 0.2s var(--ease);
}
.fm-fg__hp-pill:hover,
.fm-fg__hp-pill.is-active,
.fm-fg__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-fg__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-fg__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  line-height: 1.15;
}
.fm-fg__hp-code {
  font-size: 0.76rem;
  font-weight: 700;
}
.fm-fg__hp-sub {
  font-size: 0.62rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-fg__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-fg__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-fg__kw-big {
  padding: 0.34rem 0.72rem;
  border-radius: 8px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
  font-size: 0.86rem;
  font-weight: 700;
  color: #0b0b0b;
  font-variant-numeric: tabular-nums;
}

/* 4-Tile Nameplate Specs */
.fm-fg__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
}
.fm-fg__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-fg__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-fg__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-fg__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-fg__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.1rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-fg__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-fg__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-fg__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-fg__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-fg__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-fg a.fm-fg__btn-primary {
  flex: 1 1 13rem;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.42rem 0.42rem 0.42rem 1.35rem;
  border-radius: 999px;
  border: 1.5px solid var(--red);
  background: #ffffff;
  color: #0b0b0b;
  font-size: 0.84rem;
  font-weight: 700;
  box-shadow: 0 10px 24px -16px rgba(225, 6, 0, 0.35);
  transition: background 0.25s var(--ease), border-color 0.25s var(--ease), transform 0.25s var(--ease);
}
.fm-fg__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-fg a.fm-fg__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-fg a.fm-fg__btn-primary:hover .fm-fg__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-fg a.fm-fg__btn-secondary {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.82rem 1.2rem;
  border-radius: 999px;
  border: 1px solid rgba(11, 11, 11, 0.16);
  background: #f4f3ef;
  color: #0b0b0b;
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
  transition: border-color 0.25s var(--ease), background 0.25s var(--ease);
}
.fm-fg a.fm-fg__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-fg__matrix {
  margin-top: 3.5rem;
}
.fm-fg__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-fg__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-fg__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-fg__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-fg__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-fg__filter-btn {
  position: relative;
  cursor: pointer;
  padding: 0.48rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--subtle);
  color: var(--muted);
  font-size: 0.76rem;
  font-weight: 600;
  transition: color 0.2s, border-color 0.2s;
}
.fm-fg__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-fg__filter-btn.is-active,
.fm-fg__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-fg__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-fg__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-fg__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-fg__table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-fg__table thead th {
  padding: 0.95rem 1.25rem;
  background: var(--subtle);
  border-bottom: 1px solid var(--border);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--soft);
  white-space: nowrap;
}
.fm-fg__table thead th:last-child {
  text-align: right;
}
.fm-fg__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-fg__table tbody tr:last-child { border-bottom: 0; }
.fm-fg__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-fg__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-fg__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-fg__table tbody td:last-child {
  text-align: right;
}

.fm-fg__row-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--ink);
}
.fm-fg__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-fg__table tbody tr.is-selected .fm-fg__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-fg__spec-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-fg__supply {
  display: inline-block;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: var(--subtle);
  color: var(--muted);
  border: 1px solid var(--border);
}
.fm-fg a.fm-fg__row-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.38rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #ffffff;
  color: var(--ink);
  font-size: 0.74rem;
  font-weight: 700;
  transition: background 0.2s var(--ease), border-color 0.2s var(--ease), color 0.2s var(--ease);
}
.fm-fg a.fm-fg__row-cta:hover,
.fm-fg__table tbody tr.is-selected a.fm-fg__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-fg__table tbody tr.is-selected a.fm-fg__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-fg__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-fg__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-fg__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-fg__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-fg__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-fg__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-fg__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-fg__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-fg__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-fg__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-fg__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-fg__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-fg__lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(11, 11, 11, 0.86);
  backdrop-filter: blur(10px);
}
.fm-fg__lightbox-box {
  position: relative;
  max-width: 960px;
  width: 100%;
  max-height: 88vh;
  padding: 2rem;
  border-radius: 24px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fm-fg__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-fg__lightbox-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--ink);
  color: #ffffff;
  font-size: 1rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.2s var(--ease);
}
.fm-fg__lightbox-close:hover { background: var(--red); }
.fm-fg__lightbox-close:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-fg__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-fg__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-fg__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-fg__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-fg__plate { padding: 2rem; }
  .fm-fg__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-fg__stage-img,
  .fm-fg__stage-btn img,
  .fm-fg a.fm-fg__btn-primary,
  .fm-fg__btn-ico {
    transition: none;
  }
  .fm-fg a.fm-fg__btn-primary:hover,
  .fm-fg__stage-btn:hover .fm-fg__stage-img,
  .fm-fg__stage-btn:hover img {
    transform: none;
  }
}
`;

function FlexibleshaftGrinder() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[1].model); // KFG-02 (1.5 HP) mid-series default
  const [activeFilter, setActiveFilter] = useState("all");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("idle");

  const copyTimerRef = useRef(null);
  const stageBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const wasZoomOpenRef = useRef(false);

  const selectedRow = useMemo(
    () => TABLE_DATA.find((r) => r.model === selectedCode) ?? TABLE_DATA[0],
    [selectedCode]
  );

  const visibleRows = useMemo(() => {
    if (activeFilter === "all") return TABLE_DATA;
    return TABLE_DATA.filter((r) => r.shaftKey === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setCopyStatus("idle");
  }, [selectedRow.model]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!zoomOpen) {
      if (wasZoomOpenRef.current) {
        wasZoomOpenRef.current = false;
        stageBtnRef.current?.focus();
      }
      return undefined;
    }

    wasZoomOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusRaf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setZoomOpen(false);
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusRaf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen]);

  const handleNameplateSelect = (row) => {
    setSelectedCode(row.model);
    if (activeFilter !== "all" && row.shaftKey !== activeFilter) {
      setActiveFilter(row.shaftKey);
    }
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextVisible =
      filterId === "all"
        ? TABLE_DATA
        : TABLE_DATA.filter((r) => r.shaftKey === filterId);

    if (nextVisible.length > 0 && !nextVisible.some((r) => r.model === selectedRow.model)) {
      setSelectedCode(nextVisible[0].model);
    }
  };

  const handleCopySpec = async () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(buildSpecLine(selectedRow));
      setCopyStatus("copied");
      copyTimerRef.current = setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("failed");
      copyTimerRef.current = setTimeout(() => setCopyStatus("idle"), 2000);
    }
  };

  const copyLabel =
    copyStatus === "copied"
      ? "Copied Spec ✓"
      : copyStatus === "failed"
      ? "Copy failed"
      : "Copy Spec";

  return (
    <>
      <SEO
        title="FLEXIBLE GRINDER (Without Shaft, 3 & 1 Phase) | Krishna Enterprise Rajkot"
        description="FastMake FLEXIBLE GRINDER (Flexible Shaft Grinders Without Shaft, 1 HP to 2 HP, Three & Single Phase, 2 to 3 Mts. shaft length) manufactured by Krishna Enterprise, Rajkot."
        keywords="Flexible Grinder, Flexible Shaft Grinder, Without Shaft Grinder, FastMake Flexible Shaft Grinder, Krishna Enterprise Rajkot"
        path="/product/15"
        productSchema={{ name: "FLEXIBLE GRINDER" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-fg">
        <div className="fm-fg__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-fg__topbar">
            <Link to="/Products" className="fm-fg__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-fg__series-code">FM-FS15 • KFG-01 – KFG-03 • ISO 9001:2015</span>
            <motion.span
              className="fm-fg__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-fg__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-fg__eyebrow">Bench &amp; Pipe Grinders • Without Shaft • 3 &amp; 1 Phase</p>
              <h1 className="fm-fg__title">
                FLEXIBLE
                <br />
                GRINDER<span className="fm-fg__red">.</span>
              </h1>
            </div>

            <div className="fm-fg__header-side">
              <p className="fm-fg__lead">
                Three flexible shaft grinder drive units from 1 HP to 2 HP
                (supplied without shaft), rated for 2 Mts. and 3 Mts. shaft
                lengths in three &amp; single phase builds. Select a model below
                to request a direct quote from Rajkot.
              </p>
              <div className="fm-fg__chips">
                <span className="fm-fg__chip">1 – 2 HP</span>
                <span className="fm-fg__chip">3 &amp; 1 Phase</span>
                <span className="fm-fg__chip">2 – 3 Mts. Shaft</span>
                <span className="fm-fg__chip">Without Shaft</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-fg__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-fg__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                ref={stageBtnRef}
                type="button"
                className="fm-fg__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom FLEXIBLE GRINDER image"
              >
                <span className="fm-fg__stage-badge">Without Shaft • 3 &amp; 1 Phase</span>
                <OptimizedImage
                  src={FlexibleshaftGrinderImg}
                  width={1200}
                  height={800}
                  priority
                  className="fm-fg__stage-img"
                  alt="FLEXIBLE GRINDER — Flexible Shaft Grinder Without Shaft"
                />
                <span className="fm-fg__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-fg__media-foot">
                <span className="fm-fg__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-fg__plate"
              aria-label="Selected flexible grinder nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-fg__plate-top">
                <span className="fm-fg__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-fg__copy-btn ${copyStatus !== "idle" ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copyLabel}
                </button>
              </div>

              <div className="fm-fg__hp-grid" role="group" aria-label="Select flexible grinder model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleNameplateSelect(row)}
                      className={`fm-fg__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-fg-model-pill"
                          className="fm-fg__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-fg__hp-txt">
                        <span className="fm-fg__hp-code">{row.model}</span>
                        <span className="fm-fg__hp-sub">{row.shortTag}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedRow.model}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="fm-fg__readout">
                    <p className="fm-fg__model-big">
                      {selectedRow.model}
                      <span className="fm-fg__red">.</span>
                    </p>
                    <span className="fm-fg__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-fg__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-fg__np-lbl">Shaft Length</span>
                      <span className="fm-fg__np-val">{selectedRow.shaft}</span>
                    </div>
                    <div>
                      <span className="fm-fg__np-lbl">Supply Unit</span>
                      <span className="fm-fg__np-val">Without Shaft</span>
                    </div>
                    <div>
                      <span className="fm-fg__np-lbl">Rated Power</span>
                      <span className="fm-fg__np-val">{selectedRow.kw} kW</span>
                    </div>
                    <div>
                      <span className="fm-fg__np-lbl">Electrical Phase</span>
                      <span className="fm-fg__np-val">{selectedRow.phase} Phase</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-fg__gauges" aria-label="Scale within KFG series">
                <div className="fm-fg__gauge-row">
                  <span className="fm-fg__gauge-lbl">Output</span>
                  <div className="fm-fg__gauge-track">
                    <motion.div
                      className="fm-fg__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-fg__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-fg__gauge-row">
                  <span className="fm-fg__gauge-lbl">Power</span>
                  <div className="fm-fg__gauge-track">
                    <motion.div
                      className="fm-fg__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-fg__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-fg__gauge-row">
                  <span className="fm-fg__gauge-lbl">Shaft</span>
                  <div className="fm-fg__gauge-track">
                    <motion.div
                      className="fm-fg__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.shaftNum / MAX_SHAFT) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-fg__gauge-val">{selectedRow.shaft}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-fg__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-fg__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-fg__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-fg__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-fg__matrix"
            aria-labelledby="fm-fg-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-fg__matrix-card">
              <div className="fm-fg__matrix-head">
                <div>
                  <h2 id="fm-fg-matrix-title" className="fm-fg__h2">
                    Technical Specification Schedule<span className="fm-fg__red">.</span>
                  </h2>
                  <p className="fm-fg__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-fg__filters" role="group" aria-label="Filter by shaft length">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFilterChange(f.id)}
                        className={`fm-fg__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-fg-filter-pill"
                            className="fm-fg__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-fg__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-fg__table-scroll">
                <table className="fm-fg__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>Horse Power (HP)</th>
                      <th>kW</th>
                      <th>Phase</th>
                      <th>Shaft Length</th>
                      <th>Supply</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row) => {
                      const isSelected = row.model === selectedRow.model;
                      return (
                        <tr
                          key={row.model}
                          className={isSelected ? "is-selected" : ""}
                          onClick={() => setSelectedCode(row.model)}
                        >
                          <td>
                            <button
                              type="button"
                              className="fm-fg__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-fg__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>
                            <span className="fm-fg__spec-tag">{row.shaft}</span>
                          </td>
                          <td>
                            <span className="fm-fg__supply">Without Shaft</span>
                          </td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-fg__row-cta"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`Get WhatsApp quote for model ${row.model}`}
                            >
                              Quote ↗
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.section>

          {/* ================= SCHEMATIC + ENGINEERING BAND ================= */}
          <div className="fm-fg__details">
            <motion.div
              className="fm-fg__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-fg__schematic-head">
                <h2 className="fm-fg__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-fg__schematic-note">Not to scale</span>
              </div>
              <FlexibleGrinderSchematic row={selectedRow} />
              <div className="fm-fg__schematic-foot">
                Need coupling compatibility details or single- vs three-phase
                supply options for <strong>{selectedRow.model}</strong>? Contact
                our Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-fg__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-fg__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-fg__note-num">{item.num}</span>
                  <h3 className="fm-fg__note-title">{item.title}</h3>
                  <p className="fm-fg__note-desc">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* ================= ZOOM LIGHTBOX ================= */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            className="fm-fg__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="FLEXIBLE GRINDER enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-fg__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="fm-fg__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={FlexibleshaftGrinderImg}
                width={1200}
                height={800}
                alt="FLEXIBLE GRINDER — Flexible Shaft Grinder Without Shaft"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default FlexibleshaftGrinder;
