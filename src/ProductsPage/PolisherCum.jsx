// src/ProductsPage/PolisherCum.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import PolisherImg from "./productsImg/POLISHER CUM ABRASIVE BELT MACHINE.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  {
    model: "KPB-01",
    hp: "2",
    hpNum: 2,
    kw: "1.50",
    kwNum: 1.5,
    phase: "3",
    rpm: "2800",
    wheelSize: "250 × 50 × 25 mm",
    beltSize: "50 × 2000 mm",
    shortTag: "2 HP • 1.50 kW",
  },
  {
    model: "KPB-02",
    hp: "3",
    hpNum: 3,
    kw: "2.20",
    kwNum: 2.2,
    phase: "3",
    rpm: "2800",
    wheelSize: "250 × 50 × 25 mm",
    beltSize: "50 × 2000 mm",
    shortTag: "3 HP • 2.20 kW",
  },
  {
    model: "KPB-03",
    hp: "5",
    hpNum: 5,
    kw: "3.70",
    kwNum: 3.7,
    phase: "3",
    rpm: "2800",
    wheelSize: "250 × 50 × 25 mm",
    beltSize: "50 × 2000 mm",
    shortTag: "5 HP • 3.70 kW",
  },
];

const MAX_HP = 5;
const MAX_KW = 3.7;

const FILTERS = [
  { id: "all", label: "All Models (3)" },
  { id: "2", label: "2 HP (1)" },
  { id: "3", label: "3 HP (1)" },
  { id: "5", label: "5 HP (1)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Dual-Function Buff & Belt Station",
    detail:
      "Combines a tapered buffing/polishing spindle on one side with a 50 × 2000 mm abrasive belt grinding arm on the other—handling stock removal and mirror finishing on one machine.",
  },
  {
    num: "02",
    title: "250 mm Rubber Contact Wheel",
    detail:
      "Balanced 250 × 50 × 25 mm rubber contact wheel delivers smooth, chatter-free abrasive belt grinding at 2800 RPM.",
  },
  {
    num: "03",
    title: "100% Copper Winding • Rajkot",
    detail:
      "Three-phase industrial drive available in 2 HP, 3 HP, and 5 HP ratings, wound with 100% copper and tested at our Kotharia facility before dispatch.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for GRINDER CUM ABRASIVE BELT GRINDER (Polisher Cum Abrasive Belt Machine) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, 3 Phase, ${row.rpm} RPM, Rubber Wheel ${row.wheelSize}, Belt Size ${row.beltSize}).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | GRINDER CUM ABRASIVE BELT GRINDER | ${row.hp} HP (${row.kw} kW) | 3-Phase | ${row.rpm} RPM | Rubber Wheel ${row.wheelSize} | Belt ${row.beltSize}`;
}

/* Interactive schematic showing Polisher Spindle (Left) + Abrasive Belt Arm (Right) */
function PolisherBeltSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-pc__schematic-svg"
      role="img"
      aria-label={`Grinder cum abrasive belt grinder schematic for ${row.model}, belt size ${row.beltSize}, rubber wheel ${row.wheelSize}`}
    >
      <defs>
        <pattern id="fm-pc-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-pc-grid)" />

      {/* Ground datum line */}
      <line x1="50" y1="178" x2="410" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Spindle centerline */}
      <line
        x1="58"
        y1="126"
        x2="386"
        y2="126"
        stroke="rgba(225,6,0,0.5)"
        strokeWidth="1"
        strokeDasharray="6 4"
      />

      {/* Top Belt Size Dimension */}
      <line x1="158" y1="24" x2="158" y2="85" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="346" y1="24" x2="346" y2="54" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="158" y1="24" x2="346" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="158,24 165,20.5 165,27.5" fill="#0b0b0b" />
      <polygon points="346,24 339,20.5 339,27.5" fill="#0b0b0b" />
      <rect x="182" y="12" width="140" height="23" rx="11.5" fill="#0b0b0b" />
      <text
        x="252"
        y="27"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        BELT {row.beltSize}
      </text>

      {/* Right Heavy Belt Arm + Tension Idler Pulley + Abrasive Belt Loop */}
      <line x1="328" y1="126" x2="346" y2="62" stroke="#0b0b0b" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="346" cy="62" r="10" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
      <path
        d="M356 62 L346 126 A18 18 0 0 1 310 126 L336 62 A10 10 0 0 1 356 62 Z"
        fill="none"
        stroke="#e10600"
        strokeWidth="1.6"
        strokeDasharray="4 2.5"
      />

      {/* Terminal Box */}
      <rect
        x="194"
        y="70"
        width="44"
        height="15"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />

      {/* Center Motor Stator Housing */}
      <rect
        x="158"
        y="85"
        width="116"
        height="74"
        rx="4"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.6"
      />
      {[97, 108, 119, 131, 142, 151].map((y) => (
        <line
          key={y}
          x1="168"
          y1={y}
          x2="264"
          y2={y}
          stroke="rgba(11,11,11,0.18)"
          strokeWidth="1.3"
        />
      ))}

      {/* Heavy Cast Base */}
      <path
        d="M170 159 H262 L274 178 H158 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Left Extended Polisher Bearing Housing */}
      <path
        d="M158 104 H140 L122 114 V138 L140 148 H158 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Left Tapered Polishing Spindle + Cotton Buff Wheel */}
      <polygon
        points="122,120 84,123 84,129 122,132"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <rect
        x="76"
        y="94"
        width="22"
        height="64"
        rx="8"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[104, 114, 124, 134, 144].map((y) => (
        <line
          key={y}
          x1="79"
          y1={y}
          x2="95"
          y2={y}
          stroke="rgba(11,11,11,0.2)"
          strokeWidth="1"
        />
      ))}

      {/* Left Side Label */}
      <text
        x="87"
        y="84"
        textAnchor="middle"
        fill="rgba(11,11,11,0.52)"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        POLISHER
      </text>

      {/* Right Heavy Bearing Housing + 250mm Rubber Contact Wheel */}
      <path
        d="M274 104 H296 L308 114 V138 L296 148 H274 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <circle cx="328" cy="126" r="18" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
      <circle cx="328" cy="126" r="7" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.3" />

      {/* Rubber Wheel Dimension Callout (Right Side) */}
      <line x1="350" y1="108" x2="378" y2="108" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="350" y1="144" x2="378" y2="144" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="373" y1="108" x2="373" y2="144" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="373,108 370,115 376,115" fill="#e10600" />
      <polygon points="373,144 370,137 376,137" fill="#e10600" />
      <text
        x="383"
        y="119"
        fill="rgba(11,11,11,0.52)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        WHEEL
      </text>
      <text
        x="383"
        y="132"
        fill="#0b0b0b"
        fontSize="11"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Ø 250 mm
      </text>
      <text
        x="383"
        y="144"
        fill="rgba(11,11,11,0.56)"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        50W × 25B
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
        {row.rpm} RPM • Dual Function 3-Ph
      </text>
    </svg>
  );
}

const STYLES = `
.fm-pc,
.fm-pc__lightbox {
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

.fm-pc {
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
.fm-pc *, .fm-pc *::before, .fm-pc *::after { box-sizing: border-box; }
.fm-pc ::selection { background: var(--red); color: #ffffff; }
:where(.fm-pc a) { color: inherit; text-decoration: none; }
:where(.fm-pc button) { font: inherit; color: inherit; }
.fm-pc a:focus-visible,
.fm-pc button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-pc__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-pc__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-pc__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-pc__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-pc__back {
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
.fm-pc__back:hover { color: var(--red); }
.fm-pc__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-pc__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-pc__eyebrow {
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
.fm-pc__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-pc__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.6vw, 3.85rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-pc__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-pc__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-pc__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-pc__chip {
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
.fm-pc__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-pc__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-pc__stage-btn {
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
.fm-pc__stage-img,
.fm-pc__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-pc__stage-btn:hover .fm-pc__stage-img,
.fm-pc__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-pc__stage-badge {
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
.fm-pc__zoom-pill {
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
.fm-pc__media-foot {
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
.fm-pc__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-pc__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-pc__plate {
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
.fm-pc__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-pc__plate > * {
  position: relative;
  z-index: 1;
}

.fm-pc__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-pc__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-pc__copy-btn {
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
.fm-pc__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-pc__copy-btn.is-copied,
.fm-pc__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed Model Selector Switch Bay */
.fm-pc__hp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-pc__hp-pill {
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
.fm-pc__hp-pill:hover,
.fm-pc__hp-pill.is-active,
.fm-pc__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-pc__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-pc__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  line-height: 1.15;
}
.fm-pc__hp-code {
  font-size: 0.76rem;
  font-weight: 700;
}
.fm-pc__hp-sub {
  font-size: 0.62rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-pc__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-pc__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-pc__kw-big {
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
.fm-pc__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
}
.fm-pc__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-pc__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-pc__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 0.96rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-pc__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-pc__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-pc__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-pc__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-pc__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-pc__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-pc__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-pc a.fm-pc__btn-primary {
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
.fm-pc__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-pc a.fm-pc__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-pc a.fm-pc__btn-primary:hover .fm-pc__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-pc a.fm-pc__btn-secondary {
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
.fm-pc a.fm-pc__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-pc__matrix {
  margin-top: 3.5rem;
}
.fm-pc__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-pc__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-pc__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-pc__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-pc__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-pc__filter-btn {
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
.fm-pc__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-pc__filter-btn.is-active,
.fm-pc__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-pc__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-pc__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-pc__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-pc__table {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-pc__table thead th {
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
.fm-pc__table thead th:last-child {
  text-align: right;
}
.fm-pc__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-pc__table tbody tr:last-child { border-bottom: 0; }
.fm-pc__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-pc__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-pc__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-pc__table tbody td:last-child {
  text-align: right;
}

.fm-pc__row-btn {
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
.fm-pc__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-pc__table tbody tr.is-selected .fm-pc__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-pc__spec-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-pc a.fm-pc__row-cta {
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
.fm-pc a.fm-pc__row-cta:hover,
.fm-pc__table tbody tr.is-selected a.fm-pc__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-pc__table tbody tr.is-selected a.fm-pc__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-pc__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-pc__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-pc__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-pc__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-pc__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-pc__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-pc__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-pc__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-pc__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-pc__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-pc__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-pc__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-pc__lightbox {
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
.fm-pc__lightbox-box {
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
.fm-pc__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-pc__lightbox-close {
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
.fm-pc__lightbox-close:hover { background: var(--red); }
.fm-pc__lightbox-close:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-pc__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-pc__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-pc__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-pc__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-pc__plate { padding: 2rem; }
  .fm-pc__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-pc__stage-img,
  .fm-pc__stage-btn img,
  .fm-pc a.fm-pc__btn-primary,
  .fm-pc__btn-ico {
    transition: none;
  }
  .fm-pc a.fm-pc__btn-primary:hover,
  .fm-pc__stage-btn:hover .fm-pc__stage-img,
  .fm-pc__stage-btn:hover img {
    transform: none;
  }
}
`;

function PolisherCum() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[1].model); // KPB-02 (3 HP) mid-series default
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
    return TABLE_DATA.filter((r) => r.hp === activeFilter);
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
    if (activeFilter !== "all" && row.hp !== activeFilter) {
      setActiveFilter(row.hp);
    }
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextVisible =
      filterId === "all"
        ? TABLE_DATA
        : TABLE_DATA.filter((r) => r.hp === filterId);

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
        title="GRINDER CUM ABRASIVE BELT GRINDER | Krishna Enterprise Rajkot"
        description="FastMake GRINDER CUM ABRASIVE BELT GRINDER (Polisher Cum Abrasive Belt Machine, 2 HP to 5 HP, 2800 RPM, 50x2000mm belt) manufactured by Krishna Enterprise in Rajkot, Gujarat."
        keywords="Grinder Cum Abrasive Belt Grinder, Polisher Cum Abrasive Belt Machine, FastMake Polisher, Krishna Enterprise Rajkot"
        path="/product/5"
        productSchema={{ name: "GRINDER CUM ABRASIVE BELT GRINDER" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-pc">
        <div className="fm-pc__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-pc__topbar">
            <Link to="/Products" className="fm-pc__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-pc__series-code">FM-PL05 • KPB-01 – KPB-03 • ISO 9001:2015</span>
            <motion.span
              className="fm-pc__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-pc__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-pc__eyebrow">Polishers &amp; Combos • Dual Function</p>
              <h1 className="fm-pc__title">
                GRINDER CUM ABRASIVE
                <br />
                BELT GRINDER<span className="fm-pc__red">.</span>
              </h1>
            </div>

            <div className="fm-pc__header-side">
              <p className="fm-pc__lead">
                Three dual-purpose three-phase models from 2 HP to 5 HP at
                2800 RPM, combining a polishing spindle with a 50 × 2000 mm
                abrasive belt arm and 250 mm rubber contact wheel. Select a
                model below to request a direct quote from Rajkot.
              </p>
              <div className="fm-pc__chips">
                <span className="fm-pc__chip">2 – 5 HP</span>
                <span className="fm-pc__chip">3 Phase • 415 V</span>
                <span className="fm-pc__chip">2800 RPM</span>
                <span className="fm-pc__chip">50 × 2000 mm Belt</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-pc__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-pc__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                ref={stageBtnRef}
                type="button"
                className="fm-pc__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom GRINDER CUM ABRASIVE BELT GRINDER image"
              >
                <span className="fm-pc__stage-badge">Dual Function • 2800 RPM</span>
                <OptimizedImage
                  src={PolisherImg}
                  width={800}
                  height={1200}
                  priority
                  className="fm-pc__stage-img"
                  alt="GRINDER CUM ABRASIVE BELT GRINDER"
                />
                <span className="fm-pc__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-pc__media-foot">
                <span className="fm-pc__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-pc__plate"
              aria-label="Selected grinder cum abrasive belt grinder nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-pc__plate-top">
                <span className="fm-pc__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-pc__copy-btn ${copyStatus !== "idle" ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copyLabel}
                </button>
              </div>

              <div className="fm-pc__hp-grid" role="group" aria-label="Select machine model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleNameplateSelect(row)}
                      className={`fm-pc__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-pc-model-pill"
                          className="fm-pc__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-pc__hp-txt">
                        <span className="fm-pc__hp-code">{row.model}</span>
                        <span className="fm-pc__hp-sub">{row.shortTag}</span>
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
                  <div className="fm-pc__readout">
                    <p className="fm-pc__model-big">
                      {selectedRow.model}
                      <span className="fm-pc__red">.</span>
                    </p>
                    <span className="fm-pc__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-pc__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-pc__np-lbl">Rubber Wheel</span>
                      <span className="fm-pc__np-val">{selectedRow.wheelSize}</span>
                    </div>
                    <div>
                      <span className="fm-pc__np-lbl">Belt Size</span>
                      <span className="fm-pc__np-val">{selectedRow.beltSize}</span>
                    </div>
                    <div>
                      <span className="fm-pc__np-lbl">Rated Speed</span>
                      <span className="fm-pc__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-pc__np-lbl">Electrical Supply</span>
                      <span className="fm-pc__np-val">{selectedRow.phase}-Ph • 415 V</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-pc__gauges" aria-label="Scale within KPB series">
                <div className="fm-pc__gauge-row">
                  <span className="fm-pc__gauge-lbl">Output</span>
                  <div className="fm-pc__gauge-track">
                    <motion.div
                      className="fm-pc__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-pc__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-pc__gauge-row">
                  <span className="fm-pc__gauge-lbl">Power</span>
                  <div className="fm-pc__gauge-track">
                    <motion.div
                      className="fm-pc__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-pc__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-pc__gauge-row">
                  <span className="fm-pc__gauge-lbl">Speed</span>
                  <div className="fm-pc__gauge-track">
                    <motion.div
                      className="fm-pc__gauge-fill"
                      initial={false}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-pc__gauge-val">{selectedRow.rpm} RPM</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-pc__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-pc__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-pc__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-pc__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-pc__matrix"
            aria-labelledby="fm-pc-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-pc__matrix-card">
              <div className="fm-pc__matrix-head">
                <div>
                  <h2 id="fm-pc-matrix-title" className="fm-pc__h2">
                    Technical Specification Schedule<span className="fm-pc__red">.</span>
                  </h2>
                  <p className="fm-pc__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-pc__filters" role="group" aria-label="Filter by horsepower">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFilterChange(f.id)}
                        className={`fm-pc__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-pc-filter-pill"
                            className="fm-pc__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-pc__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-pc__table-scroll">
                <table className="fm-pc__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>H.P.</th>
                      <th>K.W.</th>
                      <th>Phase</th>
                      <th>R.P.M.</th>
                      <th>Rubber Wheel (Dia×W×B)</th>
                      <th>Belt Size (mm)</th>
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
                              className="fm-pc__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-pc__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>{row.rpm}</td>
                          <td>
                            <span className="fm-pc__spec-tag">{row.wheelSize}</span>
                          </td>
                          <td>
                            <span className="fm-pc__spec-tag">{row.beltSize}</span>
                          </td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-pc__row-cta"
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
          <div className="fm-pc__details">
            <motion.div
              className="fm-pc__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-pc__schematic-head">
                <h2 className="fm-pc__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-pc__schematic-note">Not to scale</span>
              </div>
              <PolisherBeltSchematic row={selectedRow} />
              <div className="fm-pc__schematic-foot">
                Need exact base footprint, buffing spindle taper, or belt arm
                clearances for <strong>{selectedRow.model}</strong>? Contact our
                Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-pc__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-pc__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-pc__note-num">{item.num}</span>
                  <h3 className="fm-pc__note-title">{item.title}</h3>
                  <p className="fm-pc__note-desc">{item.detail}</p>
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
            className="fm-pc__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="GRINDER CUM ABRASIVE BELT GRINDER enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-pc__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="fm-pc__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={PolisherImg}
                width={800}
                height={1200}
                alt="GRINDER CUM ABRASIVE BELT GRINDER"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default PolisherCum;
