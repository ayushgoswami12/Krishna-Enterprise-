// src/ProductsPage/PipeGrinder4.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import PipeGrinder4Img from "./productsImg/PIPE GRINDERS (FOUR BEARINGS) THREE & SINGLE PHASE.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  {
    model: "KPG-01",
    hp: "0.5",
    hpNum: 0.5,
    kw: "0.37",
    kwNum: 0.37,
    phase: "3",
    rpm: "2800",
    wheelSize: '6" × 3/4"',
    wheelDia: 6,
    remarks: "Heavy",
    shortTag: '0.5 HP • 6"',
  },
  {
    model: "KPG-02",
    hp: "0.7",
    hpNum: 0.7,
    kw: "0.55",
    kwNum: 0.55,
    phase: "3",
    rpm: "2800",
    wheelSize: '8" × 1"',
    wheelDia: 8,
    remarks: "Heavy",
    shortTag: '0.7 HP • 8"',
  },
  {
    model: "KPG-03",
    hp: "1",
    hpNum: 1,
    kw: "0.75",
    kwNum: 0.75,
    phase: "3",
    rpm: "2800",
    wheelSize: '10" × 1"',
    wheelDia: 10,
    remarks: "Heavy",
    shortTag: '1 HP • 10"',
  },
];

const MAX_HP = 1;
const MAX_KW = 0.75;
const MAX_WHEEL = 10;

const FILTERS = [
  { id: "all", label: "All Models (3)" },
  { id: "6", label: '6" Wheel (1)' },
  { id: "8", label: '8" Wheel (1)' },
  { id: "10", label: '10" Wheel (1)' },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Extended Pipe-Type Clearance",
    detail:
      "Longer four-bearing spindle arms provide extra working clearance around the grinding wheels for bulky castings, pipes, and fabrication parts.",
  },
  {
    num: "02",
    title: "Four-Bearing Rigid Drive",
    detail:
      "Four precision bearings eliminate shaft deflection and vibration under continuous heavy-duty 2800 RPM grinding across 6\", 8\", and 10\" wheels.",
  },
  {
    num: "03",
    title: "100% Copper Winding • Rajkot",
    detail:
      "Available in three & single phase builds, wound with 100% copper and tested in-house at our Kotharia facility before dispatch across India.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for PIPE TYPE BENCH GRINDER (Four Bearings) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, Phase ${row.phase}, ${row.rpm} RPM, Wheel ${row.wheelSize}, ${row.remarks} Duty).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | PIPE TYPE BENCH GRINDER (4 Bearings) | ${row.hp} HP (${row.kw} kW) | Phase ${row.phase} | ${row.rpm} RPM | Wheel ${row.wheelSize} | ${row.remarks} Duty`;
}

/* Interactive schematic showing Pipe Type Bench Grinder (Four Bearings) */
function PipeGrinderSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-pg4__schematic-svg"
      role="img"
      aria-label={`Pipe type bench grinder schematic for ${row.model}, wheel size ${row.wheelSize}, ${row.rpm} RPM`}
    >
      <defs>
        <pattern id="fm-pg4-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-pg4-grid)" />

      {/* Ground datum line */}
      <line x1="55" y1="178" x2="405" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Spindle centerline */}
      <line
        x1="54"
        y1="112"
        x2="392"
        y2="112"
        stroke="rgba(225,6,0,0.5)"
        strokeWidth="1"
        strokeDasharray="6 4"
      />

      {/* Top Extended Four-Bearing Pipe Span Dimension */}
      <line x1="116" y1="24" x2="116" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="324" y1="24" x2="324" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="116" y1="24" x2="324" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="116,24 123,20.5 123,27.5" fill="#0b0b0b" />
      <polygon points="324,24 317,20.5 317,27.5" fill="#0b0b0b" />
      <rect x="155" y="12" width="130" height="23" rx="11.5" fill="#0b0b0b" />
      <text
        x="220"
        y="27"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        4-BEARING PIPE ARM
      </text>

      {/* Terminal Box */}
      <rect
        x="198"
        y="54"
        width="44"
        height="16"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />

      {/* Center Motor Stator Housing */}
      <rect
        x="170"
        y="70"
        width="100"
        height="84"
        rx="4"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.6"
      />
      {[82, 94, 106, 120, 132, 144].map((y) => (
        <line
          key={y}
          x1="180"
          y1={y}
          x2="260"
          y2={y}
          stroke="rgba(11,11,11,0.18)"
          strokeWidth="1.3"
        />
      ))}

      {/* Heavy Cast Base */}
      <path
        d="M182 154 H258 L268 178 H172 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="208"
        y="161"
        width="24"
        height="10"
        rx="1.5"
        fill="#ffffff"
        stroke="rgba(11,11,11,0.35)"
        strokeWidth="1"
      />

      {/* Extended Pipe-Type Left & Right Bearing Sleeves */}
      <path
        d="M170 88 H152 L116 99 V125 L152 136 H170 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <path
        d="M270 88 H288 L324 99 V125 L288 136 H270 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* 4 Bearing Position Markers */}
      {[124, 160, 280, 316].map((cx) => (
        <rect
          key={cx}
          x={cx - 3}
          y="102"
          width="6"
          height="20"
          rx="1"
          fill="rgba(225,6,0,0.22)"
          stroke="#e10600"
          strokeWidth="1"
        />
      ))}

      {/* Spindle Ends */}
      <rect x="96" y="106" width="20" height="12" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.4" />
      <rect x="324" y="106" width="20" height="12" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.4" />

      {/* Left Grinding Wheel + Safety Guard */}
      <rect
        x="70"
        y="68"
        width="28"
        height="88"
        rx="6"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="76"
        y="76"
        width="16"
        height="72"
        rx="2"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <line x1="84" y1="76" x2="84" y2="148" stroke="rgba(11,11,11,0.16)" strokeWidth="1" />

      {/* Right Grinding Wheel + Safety Guard */}
      <rect
        x="342"
        y="68"
        width="28"
        height="88"
        rx="6"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="348"
        y="76"
        width="16"
        height="72"
        rx="2"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <line x1="356" y1="76" x2="356" y2="148" stroke="rgba(11,11,11,0.16)" strokeWidth="1" />

      {/* Wheel Size Dimension Callout (Right Side) */}
      <line x1="374" y1="76" x2="394" y2="76" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="374" y1="148" x2="394" y2="148" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="389" y1="76" x2="389" y2="148" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="389,76 386,83 392,83" fill="#e10600" />
      <polygon points="389,148 386,141 392,141" fill="#e10600" />
      <text
        x="398"
        y="107"
        fill="rgba(11,11,11,0.52)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        WHEEL
      </text>
      <text
        x="398"
        y="121"
        fill="#0b0b0b"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.wheelSize}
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
        {row.rpm} RPM • {row.remarks} Duty
      </text>
    </svg>
  );
}

const STYLES = `
.fm-pg4,
.fm-pg4__lightbox {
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

.fm-pg4 {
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
.fm-pg4 *, .fm-pg4 *::before, .fm-pg4 *::after { box-sizing: border-box; }
.fm-pg4 ::selection { background: var(--red); color: #ffffff; }
:where(.fm-pg4 a) { color: inherit; text-decoration: none; }
:where(.fm-pg4 button) { font: inherit; color: inherit; }
.fm-pg4 a:focus-visible,
.fm-pg4 button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-pg4__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-pg4__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-pg4__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-pg4__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-pg4__back {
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
.fm-pg4__back:hover { color: var(--red); }
.fm-pg4__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-pg4__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-pg4__eyebrow {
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
.fm-pg4__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-pg4__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-pg4__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-pg4__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-pg4__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-pg4__chip {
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
.fm-pg4__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-pg4__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-pg4__stage-btn {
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
.fm-pg4__stage-img,
.fm-pg4__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-pg4__stage-btn:hover .fm-pg4__stage-img,
.fm-pg4__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-pg4__stage-badge {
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
.fm-pg4__zoom-pill {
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
.fm-pg4__media-foot {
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
.fm-pg4__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-pg4__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-pg4__plate {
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
.fm-pg4__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-pg4__plate > * {
  position: relative;
  z-index: 1;
}

.fm-pg4__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-pg4__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-pg4__copy-btn {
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
.fm-pg4__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-pg4__copy-btn.is-copied,
.fm-pg4__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed Model Selector Switch Bay */
.fm-pg4__hp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-pg4__hp-pill {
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
.fm-pg4__hp-pill:hover,
.fm-pg4__hp-pill.is-active,
.fm-pg4__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-pg4__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-pg4__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  line-height: 1.15;
}
.fm-pg4__hp-code {
  font-size: 0.76rem;
  font-weight: 700;
}
.fm-pg4__hp-sub {
  font-size: 0.62rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-pg4__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-pg4__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-pg4__kw-big {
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
.fm-pg4__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
}
.fm-pg4__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-pg4__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-pg4__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-pg4__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-pg4__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-pg4__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-pg4__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-pg4__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-pg4__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-pg4__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-pg4 a.fm-pg4__btn-primary {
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
.fm-pg4__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-pg4 a.fm-pg4__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-pg4 a.fm-pg4__btn-primary:hover .fm-pg4__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-pg4 a.fm-pg4__btn-secondary {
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
.fm-pg4 a.fm-pg4__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-pg4__matrix {
  margin-top: 3.5rem;
}
.fm-pg4__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-pg4__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-pg4__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-pg4__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-pg4__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-pg4__filter-btn {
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
.fm-pg4__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-pg4__filter-btn.is-active,
.fm-pg4__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-pg4__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-pg4__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-pg4__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-pg4__table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-pg4__table thead th {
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
.fm-pg4__table thead th:last-child {
  text-align: right;
}
.fm-pg4__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-pg4__table tbody tr:last-child { border-bottom: 0; }
.fm-pg4__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-pg4__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-pg4__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-pg4__table tbody td:last-child {
  text-align: right;
}

.fm-pg4__row-btn {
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
.fm-pg4__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-pg4__table tbody tr.is-selected .fm-pg4__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-pg4__spec-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-pg4__duty {
  display: inline-block;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: var(--ink);
  color: #ffffff;
}
.fm-pg4 a.fm-pg4__row-cta {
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
.fm-pg4 a.fm-pg4__row-cta:hover,
.fm-pg4__table tbody tr.is-selected a.fm-pg4__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-pg4__table tbody tr.is-selected a.fm-pg4__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-pg4__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-pg4__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-pg4__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-pg4__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-pg4__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-pg4__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-pg4__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-pg4__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-pg4__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-pg4__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-pg4__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-pg4__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-pg4__lightbox {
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
.fm-pg4__lightbox-box {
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
.fm-pg4__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-pg4__lightbox-close {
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
.fm-pg4__lightbox-close:hover { background: var(--red); }
.fm-pg4__lightbox-close:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-pg4__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-pg4__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-pg4__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-pg4__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-pg4__plate { padding: 2rem; }
  .fm-pg4__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-pg4__stage-img,
  .fm-pg4__stage-btn img,
  .fm-pg4 a.fm-pg4__btn-primary,
  .fm-pg4__btn-ico {
    transition: none;
  }
  .fm-pg4 a.fm-pg4__btn-primary:hover,
  .fm-pg4__stage-btn:hover .fm-pg4__stage-img,
  .fm-pg4__stage-btn:hover img {
    transform: none;
  }
}
`;

function PipeGrinder4() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[1].model); // KPG-02 (0.7 HP) mid-series default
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
    return TABLE_DATA.filter((r) => String(r.wheelDia) === activeFilter);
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
    if (activeFilter !== "all" && String(row.wheelDia) !== activeFilter) {
      setActiveFilter(String(row.wheelDia));
    }
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextVisible =
      filterId === "all"
        ? TABLE_DATA
        : TABLE_DATA.filter((r) => String(r.wheelDia) === filterId);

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
        title="PIPE TYPE BENCH GRINDER (Four Bearings) | Krishna Enterprise Rajkot"
        description="FastMake PIPE TYPE BENCH GRINDER (Four Bearings, Three & Single Phase, 0.5 HP to 1 HP, 2800 RPM) manufactured by Krishna Enterprise in Rajkot, Gujarat."
        keywords="Pipe Type Bench Grinder, Pipe Grinders Four Bearings, Three and Single Phase Pipe Grinder, FastMake Rajkot"
        path="/product/9"
        productSchema={{ name: "PIPE TYPE BENCH GRINDER" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-pg4">
        <div className="fm-pg4__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-pg4__topbar">
            <Link to="/Products" className="fm-pg4__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-pg4__series-code">FM-PG09 • KPG-01 – KPG-03 • ISO 9001:2015</span>
            <motion.span
              className="fm-pg4__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-pg4__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-pg4__eyebrow">Bench &amp; Pipe Grinders • Four Bearings • 3 &amp; 1 Phase</p>
              <h1 className="fm-pg4__title">
                PIPE TYPE
                <br />
                BENCH GRINDER<span className="fm-pg4__red">.</span>
              </h1>
            </div>

            <div className="fm-pg4__header-side">
              <p className="fm-pg4__lead">
                Three heavy-duty four-bearing pipe-type bench grinders from 0.5 HP
                to 1 HP at 2800 RPM, supporting 6", 8", and 10" grinding wheels.
                Select any model below to inspect specs and request a direct quote
                from Rajkot.
              </p>
              <div className="fm-pg4__chips">
                <span className="fm-pg4__chip">0.5 – 1 HP</span>
                <span className="fm-pg4__chip">Four Bearings</span>
                <span className="fm-pg4__chip">2800 RPM</span>
                <span className="fm-pg4__chip">6" – 10" Wheels</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-pg4__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-pg4__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                ref={stageBtnRef}
                type="button"
                className="fm-pg4__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom PIPE TYPE BENCH GRINDER image"
              >
                <span className="fm-pg4__stage-badge">Four Bearings • 3 &amp; 1 Phase</span>
                <OptimizedImage
                  src={PipeGrinder4Img}
                  width={1200}
                  height={800}
                  priority
                  className="fm-pg4__stage-img"
                  alt="PIPE TYPE BENCH GRINDER — Four Bearings Three & Single Phase"
                />
                <span className="fm-pg4__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-pg4__media-foot">
                <span className="fm-pg4__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-pg4__plate"
              aria-label="Selected pipe type bench grinder nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-pg4__plate-top">
                <span className="fm-pg4__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-pg4__copy-btn ${copyStatus !== "idle" ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copyLabel}
                </button>
              </div>

              <div className="fm-pg4__hp-grid" role="group" aria-label="Select pipe grinder model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleNameplateSelect(row)}
                      className={`fm-pg4__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-pg4-model-pill"
                          className="fm-pg4__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-pg4__hp-txt">
                        <span className="fm-pg4__hp-code">{row.model}</span>
                        <span className="fm-pg4__hp-sub">{row.shortTag}</span>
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
                  <div className="fm-pg4__readout">
                    <p className="fm-pg4__model-big">
                      {selectedRow.model}
                      <span className="fm-pg4__red">.</span>
                    </p>
                    <span className="fm-pg4__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-pg4__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-pg4__np-lbl">Wheel Size</span>
                      <span className="fm-pg4__np-val">{selectedRow.wheelSize}</span>
                    </div>
                    <div>
                      <span className="fm-pg4__np-lbl">Duty Rating</span>
                      <span className="fm-pg4__np-val">{selectedRow.remarks} Duty</span>
                    </div>
                    <div>
                      <span className="fm-pg4__np-lbl">Rated Speed</span>
                      <span className="fm-pg4__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-pg4__np-lbl">Electrical Phase</span>
                      <span className="fm-pg4__np-val">{selectedRow.phase} Phase</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-pg4__gauges" aria-label="Scale within KPG series">
                <div className="fm-pg4__gauge-row">
                  <span className="fm-pg4__gauge-lbl">Output</span>
                  <div className="fm-pg4__gauge-track">
                    <motion.div
                      className="fm-pg4__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-pg4__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-pg4__gauge-row">
                  <span className="fm-pg4__gauge-lbl">Power</span>
                  <div className="fm-pg4__gauge-track">
                    <motion.div
                      className="fm-pg4__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-pg4__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-pg4__gauge-row">
                  <span className="fm-pg4__gauge-lbl">Wheel</span>
                  <div className="fm-pg4__gauge-track">
                    <motion.div
                      className="fm-pg4__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.wheelDia / MAX_WHEEL) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-pg4__gauge-val">{selectedRow.wheelSize}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-pg4__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-pg4__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-pg4__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-pg4__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-pg4__matrix"
            aria-labelledby="fm-pg4-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-pg4__matrix-card">
              <div className="fm-pg4__matrix-head">
                <div>
                  <h2 id="fm-pg4-matrix-title" className="fm-pg4__h2">
                    Technical Specification Schedule<span className="fm-pg4__red">.</span>
                  </h2>
                  <p className="fm-pg4__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-pg4__filters" role="group" aria-label="Filter by wheel size">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFilterChange(f.id)}
                        className={`fm-pg4__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-pg4-filter-pill"
                            className="fm-pg4__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-pg4__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-pg4__table-scroll">
                <table className="fm-pg4__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>H.P.</th>
                      <th>K.W.</th>
                      <th>Phase</th>
                      <th>RPM</th>
                      <th>Wheel Size</th>
                      <th>Duty</th>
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
                              className="fm-pg4__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-pg4__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>{row.rpm}</td>
                          <td>
                            <span className="fm-pg4__spec-tag">{row.wheelSize}</span>
                          </td>
                          <td>
                            <span className="fm-pg4__duty">{row.remarks}</span>
                          </td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-pg4__row-cta"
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
          <div className="fm-pg4__details">
            <motion.div
              className="fm-pg4__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-pg4__schematic-head">
                <h2 className="fm-pg4__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-pg4__schematic-note">Not to scale</span>
              </div>
              <PipeGrinderSchematic row={selectedRow} />
              <div className="fm-pg4__schematic-foot">
                Need exact base bolt dimensions, pipe-arm span, or single-phase
                supply options for <strong>{selectedRow.model}</strong>? Contact
                our Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-pg4__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-pg4__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-pg4__note-num">{item.num}</span>
                  <h3 className="fm-pg4__note-title">{item.title}</h3>
                  <p className="fm-pg4__note-desc">{item.detail}</p>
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
            className="fm-pg4__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="PIPE TYPE BENCH GRINDER enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-pg4__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="fm-pg4__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={PipeGrinder4Img}
                width={1200}
                height={800}
                alt="PIPE TYPE BENCH GRINDER — Four Bearings Three & Single Phase"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default PipeGrinder4;
