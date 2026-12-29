// src/ProductsPage/HeavyDoubleSide.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import HeavyDoubleSideImg from "./productsImg/HEAVY DOUBLE SIDE ABRASIVE BELT GRINDER.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  {
    model: "KHBG-01",
    hp: "3",
    hpNum: 3,
    kw: "2.20",
    kwNum: 2.2,
    phase: "3",
    rpm: "2800",
    rubberWheel: "250 × 50 × 25 mm",
    beltSize: "50 × 2000 mm",
    shortTag: "3 HP • 2.20 kW",
  },
  {
    model: "KHBG-02",
    hp: "5",
    hpNum: 5,
    kw: "3.70",
    kwNum: 3.7,
    phase: "3",
    rpm: "2800",
    rubberWheel: "250 × 50 × 25 mm",
    beltSize: "50 × 2000 mm",
    shortTag: "5 HP • 3.70 kW",
  },
];

const MAX_HP = 5;
const MAX_KW = 3.7;

const FILTERS = [
  { id: "all", label: "All Models (2)" },
  { id: "3", label: "3 HP (1)" },
  { id: "5", label: "5 HP (1)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Heavy-Duty 3 HP & 5 HP Drive",
    detail:
      "Built for continuous high-torque stock removal, weld-seam blending, and heavy fabrication on both belt stations simultaneously.",
  },
  {
    num: "02",
    title: "250 mm Rubber Contact Wheels",
    detail:
      "Balanced 250 × 50 × 25 mm rubber contact wheels paired with twin 50 × 2000 mm abrasive belts deliver smooth, chatter-free grinding at 2800 RPM.",
  },
  {
    num: "03",
    title: "100% Copper Winding • Rajkot",
    detail:
      "Three-phase industrial motor wound with 100% copper and tested in-house at our Kotharia facility before dispatch across India.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER — Model ${row.model} (${row.hp} HP / ${row.kw} kW, 3 Phase, ${row.rpm} RPM, Rubber Wheel ${row.rubberWheel}, Belt Size ${row.beltSize}).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER | ${row.hp} HP (${row.kw} kW) | 3-Phase | ${row.rpm} RPM | Rubber Wheel ${row.rubberWheel} | Belt ${row.beltSize}`;
}

/* Interactive schematic showing Heavy Duty Double-Side Abrasive Belt Grinder */
function HeavyBeltGrinderSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-hds__schematic-svg"
      role="img"
      aria-label={`Heavy duty double side abrasive belt grinder schematic for ${row.model}, belt size ${row.beltSize}, rubber wheel ${row.rubberWheel}`}
    >
      <defs>
        <pattern id="fm-hds-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-hds-grid)" />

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
      <line x1="94" y1="24" x2="94" y2="54" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="346" y1="24" x2="346" y2="54" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="94" y1="24" x2="346" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="94,24 101,20.5 101,27.5" fill="#0b0b0b" />
      <polygon points="346,24 339,20.5 339,27.5" fill="#0b0b0b" />
      <rect x="150" y="12" width="140" height="23" rx="11.5" fill="#0b0b0b" />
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
        BELT {row.beltSize}
      </text>

      {/* Left Heavy Belt Arm + Tension Idler Pulley + Abrasive Belt Loop */}
      <line x1="112" y1="126" x2="94" y2="62" stroke="#0b0b0b" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="94" cy="62" r="10" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
      <path
        d="M84 62 L94 126 A18 18 0 0 0 130 126 L104 62 A10 10 0 0 0 84 62 Z"
        fill="none"
        stroke="#e10600"
        strokeWidth="1.6"
        strokeDasharray="4 2.5"
      />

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
        x="198"
        y="70"
        width="44"
        height="15"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />

      {/* Heavy Center Motor Stator Housing */}
      <rect
        x="162"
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
          x1="172"
          y1={y}
          x2="268"
          y2={y}
          stroke="rgba(11,11,11,0.18)"
          strokeWidth="1.3"
        />
      ))}

      {/* Heavy Cast Base */}
      <path
        d="M174 159 H266 L278 178 H162 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Left & Right Heavy Bearing Housings */}
      <path
        d="M162 104 H144 L132 114 V138 L144 148 H162 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <path
        d="M278 104 H296 L308 114 V138 L296 148 H278 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Left & Right 250mm Rubber Contact Wheels */}
      <circle cx="112" cy="126" r="18" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
      <circle cx="112" cy="126" r="7" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.3" />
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
        {row.rpm} RPM • Heavy Duty 3-Ph
      </text>
    </svg>
  );
}

const STYLES = `
.fm-hds,
.fm-hds__lightbox {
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

.fm-hds {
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
.fm-hds *, .fm-hds *::before, .fm-hds *::after { box-sizing: border-box; }
.fm-hds ::selection { background: var(--red); color: #ffffff; }
:where(.fm-hds a) { color: inherit; text-decoration: none; }
:where(.fm-hds button) { font: inherit; color: inherit; }
.fm-hds a:focus-visible,
.fm-hds button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-hds__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-hds__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-hds__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-hds__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-hds__back {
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
.fm-hds__back:hover { color: var(--red); }
.fm-hds__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-hds__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-hds__eyebrow {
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
.fm-hds__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-hds__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.6vw, 3.85rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-hds__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-hds__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-hds__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-hds__chip {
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
.fm-hds__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-hds__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-hds__stage-btn {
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
.fm-hds__stage-img,
.fm-hds__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-hds__stage-btn:hover .fm-hds__stage-img,
.fm-hds__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-hds__stage-badge {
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
.fm-hds__zoom-pill {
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
.fm-hds__media-foot {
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
.fm-hds__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-hds__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-hds__plate {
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
.fm-hds__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-hds__plate > * {
  position: relative;
  z-index: 1;
}

.fm-hds__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-hds__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-hds__copy-btn {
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
.fm-hds__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-hds__copy-btn.is-copied,
.fm-hds__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed Model Selector Switch Bay */
.fm-hds__hp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.35rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-hds__hp-pill {
  position: relative;
  cursor: pointer;
  padding: 0.55rem 0.4rem;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-variant-numeric: tabular-nums;
  transition: color 0.2s var(--ease);
}
.fm-hds__hp-pill:hover,
.fm-hds__hp-pill.is-active,
.fm-hds__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-hds__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-hds__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.12rem;
  line-height: 1.15;
}
.fm-hds__hp-code {
  font-size: 0.78rem;
  font-weight: 700;
}
.fm-hds__hp-sub {
  font-size: 0.64rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-hds__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-hds__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-hds__kw-big {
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
.fm-hds__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
}
.fm-hds__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-hds__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-hds__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 0.96rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-hds__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-hds__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-hds__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-hds__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-hds__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-hds__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-hds__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-hds a.fm-hds__btn-primary {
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
.fm-hds__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-hds a.fm-hds__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-hds a.fm-hds__btn-primary:hover .fm-hds__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-hds a.fm-hds__btn-secondary {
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
.fm-hds a.fm-hds__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-hds__matrix {
  margin-top: 3.5rem;
}
.fm-hds__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-hds__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-hds__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-hds__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-hds__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-hds__filter-btn {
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
.fm-hds__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-hds__filter-btn.is-active,
.fm-hds__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-hds__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-hds__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-hds__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-hds__table {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-hds__table thead th {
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
.fm-hds__table thead th:last-child {
  text-align: right;
}
.fm-hds__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-hds__table tbody tr:last-child { border-bottom: 0; }
.fm-hds__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-hds__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-hds__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-hds__table tbody td:last-child {
  text-align: right;
}

.fm-hds__row-btn {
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
.fm-hds__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-hds__table tbody tr.is-selected .fm-hds__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-hds__spec-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-hds a.fm-hds__row-cta {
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
.fm-hds a.fm-hds__row-cta:hover,
.fm-hds__table tbody tr.is-selected a.fm-hds__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-hds__table tbody tr.is-selected a.fm-hds__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-hds__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-hds__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-hds__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-hds__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-hds__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-hds__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-hds__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-hds__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-hds__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-hds__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-hds__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-hds__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-hds__lightbox {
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
.fm-hds__lightbox-box {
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
.fm-hds__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-hds__lightbox-close {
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
.fm-hds__lightbox-close:hover { background: var(--red); }
.fm-hds__lightbox-close:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-hds__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-hds__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-hds__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-hds__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-hds__plate { padding: 2rem; }
  .fm-hds__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-hds__stage-img,
  .fm-hds__stage-btn img,
  .fm-hds a.fm-hds__btn-primary,
  .fm-hds__btn-ico {
    transition: none;
  }
  .fm-hds a.fm-hds__btn-primary:hover,
  .fm-hds__stage-btn:hover .fm-hds__stage-img,
  .fm-hds__stage-btn:hover img {
    transform: none;
  }
}
`;

function HeavyDoubleSide() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[0].model);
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
        title="HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER | Krishna Enterprise Rajkot"
        description="FastMake HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER (3 HP & 5 HP, Three Phase, 2800 RPM, 50x2000mm belt) manufactured by Krishna Enterprise, Rajkot."
        keywords="Heavy Duty Double Side Abrasive Belt Grinder, Heavy Double Side Abrasive Belt Grinder, FastMake Belt Grinder, Krishna Enterprise Rajkot"
        path="/product/16"
        productSchema={{ name: "HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-hds">
        <div className="fm-hds__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-hds__topbar">
            <Link to="/Products" className="fm-hds__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-hds__series-code">FM-AB16 • KHBG-01 – KHBG-02 • ISO 9001:2015</span>
            <motion.span
              className="fm-hds__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-hds__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-hds__eyebrow">Belt Grinders • Heavy Duty • Double Side</p>
              <h1 className="fm-hds__title">
                HEAVY DUTY DOUBLE SIDE
                <br />
                ABRASIVE BELT GRINDER<span className="fm-hds__red">.</span>
              </h1>
            </div>

            <div className="fm-hds__header-side">
              <p className="fm-hds__lead">
                High-torque 3 HP and 5 HP three-phase double-side belt grinders
                running at 2800 RPM with 250 × 50 × 25 mm rubber contact wheels
                and 50 × 2000 mm abrasive belts. Select a model below to request
                a direct quote from Rajkot.
              </p>
              <div className="fm-hds__chips">
                <span className="fm-hds__chip">3 – 5 HP</span>
                <span className="fm-hds__chip">3 Phase • 415 V</span>
                <span className="fm-hds__chip">2800 RPM</span>
                <span className="fm-hds__chip">50 × 2000 mm Belt</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-hds__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-hds__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                ref={stageBtnRef}
                type="button"
                className="fm-hds__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER image"
              >
                <span className="fm-hds__stage-badge">Heavy Duty • Double Side</span>
                <OptimizedImage
                  src={HeavyDoubleSideImg}
                  width={1200}
                  height={800}
                  priority
                  className="fm-hds__stage-img"
                  alt="HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER"
                />
                <span className="fm-hds__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-hds__media-foot">
                <span className="fm-hds__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-hds__plate"
              aria-label="Selected heavy duty belt grinder nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-hds__plate-top">
                <span className="fm-hds__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-hds__copy-btn ${copyStatus !== "idle" ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copyLabel}
                </button>
              </div>

              <div className="fm-hds__hp-grid" role="group" aria-label="Select belt grinder model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleNameplateSelect(row)}
                      className={`fm-hds__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-hds-model-pill"
                          className="fm-hds__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-hds__hp-txt">
                        <span className="fm-hds__hp-code">{row.model}</span>
                        <span className="fm-hds__hp-sub">{row.shortTag}</span>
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
                  <div className="fm-hds__readout">
                    <p className="fm-hds__model-big">
                      {selectedRow.model}
                      <span className="fm-hds__red">.</span>
                    </p>
                    <span className="fm-hds__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-hds__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-hds__np-lbl">Rubber Wheel</span>
                      <span className="fm-hds__np-val">{selectedRow.rubberWheel}</span>
                    </div>
                    <div>
                      <span className="fm-hds__np-lbl">Belt Size</span>
                      <span className="fm-hds__np-val">{selectedRow.beltSize}</span>
                    </div>
                    <div>
                      <span className="fm-hds__np-lbl">Rated Speed</span>
                      <span className="fm-hds__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-hds__np-lbl">Electrical Supply</span>
                      <span className="fm-hds__np-val">{selectedRow.phase}-Ph • 415 V</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-hds__gauges" aria-label="Scale within KHBG series">
                <div className="fm-hds__gauge-row">
                  <span className="fm-hds__gauge-lbl">Output</span>
                  <div className="fm-hds__gauge-track">
                    <motion.div
                      className="fm-hds__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-hds__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-hds__gauge-row">
                  <span className="fm-hds__gauge-lbl">Power</span>
                  <div className="fm-hds__gauge-track">
                    <motion.div
                      className="fm-hds__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-hds__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-hds__gauge-row">
                  <span className="fm-hds__gauge-lbl">Speed</span>
                  <div className="fm-hds__gauge-track">
                    <motion.div
                      className="fm-hds__gauge-fill"
                      initial={false}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-hds__gauge-val">{selectedRow.rpm} RPM</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-hds__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-hds__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-hds__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-hds__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-hds__matrix"
            aria-labelledby="fm-hds-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-hds__matrix-card">
              <div className="fm-hds__matrix-head">
                <div>
                  <h2 id="fm-hds-matrix-title" className="fm-hds__h2">
                    Technical Specification Schedule<span className="fm-hds__red">.</span>
                  </h2>
                  <p className="fm-hds__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-hds__filters" role="group" aria-label="Filter by horsepower">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFilterChange(f.id)}
                        className={`fm-hds__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-hds-filter-pill"
                            className="fm-hds__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-hds__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-hds__table-scroll">
                <table className="fm-hds__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>Horse Power (HP)</th>
                      <th>kW</th>
                      <th>Phase</th>
                      <th>R.P.M.</th>
                      <th>Rubber Wheel Size (mm)</th>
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
                              className="fm-hds__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-hds__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>{row.rpm}</td>
                          <td>
                            <span className="fm-hds__spec-tag">{row.rubberWheel}</span>
                          </td>
                          <td>
                            <span className="fm-hds__spec-tag">{row.beltSize}</span>
                          </td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-hds__row-cta"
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
          <div className="fm-hds__details">
            <motion.div
              className="fm-hds__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-hds__schematic-head">
                <h2 className="fm-hds__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-hds__schematic-note">Not to scale</span>
              </div>
              <HeavyBeltGrinderSchematic row={selectedRow} />
              <div className="fm-hds__schematic-foot">
                Need exact base footprint, belt tracking clearances, or pedestal
                options for <strong>{selectedRow.model}</strong>? Contact our
                Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-hds__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-hds__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-hds__note-num">{item.num}</span>
                  <h3 className="fm-hds__note-title">{item.title}</h3>
                  <p className="fm-hds__note-desc">{item.detail}</p>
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
            className="fm-hds__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-hds__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="fm-hds__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={HeavyDoubleSideImg}
                width={1200}
                height={800}
                alt="HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default HeavyDoubleSide;
