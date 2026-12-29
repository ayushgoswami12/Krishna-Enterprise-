import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import EclassthreeImg from "./productsImg/E (class) Three Phase , 415 V, 50 Hz, Induction Motors.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  { model: "KM-01", hp: "0.50", hpNum: 0.5, kw: "0.37", phase: "3", framesize: "71 M", frameNum: 71, shaftdia: "16 mm", shaftNum: 16, rpm: "1440", range: "compact" },
  { model: "KM-02", hp: "1", hpNum: 1, kw: "0.75", phase: "3", framesize: "80 L", frameNum: 80, shaftdia: "19 mm", shaftNum: 19, rpm: "1440", range: "compact" },
  { model: "KM-03", hp: "2", hpNum: 2, kw: "1.5", phase: "3", framesize: "90 L", frameNum: 90, shaftdia: "24 mm", shaftNum: 24, rpm: "1440", range: "compact" },
  { model: "KM-04", hp: "3", hpNum: 3, kw: "2.2", phase: "3", framesize: "100 L", frameNum: 100, shaftdia: "28 mm", shaftNum: 28, rpm: "1440", range: "mid" },
  { model: "KM-05", hp: "5", hpNum: 5, kw: "3.7", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "1440", range: "mid" },
  { model: "KM-06", hp: "7.5", hpNum: 7.5, kw: "5.5", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440", range: "heavy" },
  { model: "KM-07", hp: "10", hpNum: 10, kw: "7.5", phase: "3", framesize: "132 L", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440", range: "heavy" },
];

const MAX_HP = 10;
const MAX_FRAME = 132;
const MAX_SHAFT = 38;

const FILTERS = [
  { id: "all", label: "All Models (7)" },
  { id: "compact", label: "0.50 – 2 HP" },
  { id: "mid", label: "3 – 5 HP" },
  { id: "heavy", label: "7.5 – 10 HP" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "E-Class, 415 V • 50 Hz",
    detail: "Standard three-phase industrial supply rating built for continuous 1440 RPM workshop and OEM machine drives.",
  },
  {
    num: "02",
    title: "100% Copper Winding",
    detail: "Copper-wound stator coils engineered for steady torque delivery and dependable thermal performance.",
  },
  {
    num: "03",
    title: "Built & Tested in Rajkot",
    detail: "Manufactured under ISO 9001:2015 processes at Kotharia Industrial Area with direct dispatch support across India.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for E-Class Three Phase Induction Motor — Model ${row.model} (${row.hp} HP / ${row.kw} kW, 415V 50Hz, Frame ${row.framesize}, Shaft ${row.shaftdia}, ${row.rpm} RPM).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | E-Class 3-Phase 415V 50Hz | ${row.hp} HP (${row.kw} kW) | Frame ${row.framesize} | Shaft ${row.shaftdia} | ${row.rpm} RPM`;
}

/* Interactive technical schematic showing ONLY verified selected-row specs */
function MotorSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-em__schematic-svg"
      role="img"
      aria-label={`Motor schematic for ${row.model}, frame ${row.framesize}, shaft diameter ${row.shaftdia}`}
    >
      {/* Subtle Blueprint Grid */}
      <defs>
        <pattern id="fm-em-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-em-grid)" />

      {/* Ground datum line */}
      <line x1="60" y1="179" x2="385" y2="179" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Centerline axis */}
      <line
        x1="68"
        y1="115"
        x2="378"
        y2="115"
        stroke="rgba(225,6,0,0.45)"
        strokeWidth="1"
        strokeDasharray="6 4"
      />

      {/* Top Frame Size Dimension Line */}
      <line x1="115" y1="24" x2="115" y2="60" stroke="rgba(11,11,11,0.25)" strokeWidth="1" />
      <line x1="275" y1="24" x2="275" y2="60" stroke="rgba(11,11,11,0.25)" strokeWidth="1" />
      <line x1="115" y1="24" x2="275" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="115,24 122,20.5 122,27.5" fill="#0b0b0b" />
      <polygon points="275,24 268,20.5 268,27.5" fill="#0b0b0b" />
      <rect x="148" y="12" width="94" height="23" rx="11.5" fill="#0b0b0b" />
      <text
        x="195"
        y="27"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        FRAME {row.framesize}
      </text>

      {/* Terminal Box */}
      <rect
        x="168"
        y="46"
        width="54"
        height="19"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <line x1="168" y1="53" x2="222" y2="53" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />

      {/* Rear Fan Cowl */}
      <path
        d="M115 70 H99 Q90 70 90 80 V150 Q90 160 99 160 H115 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[82, 94, 106, 118, 130, 142].map((y) => (
        <line
          key={y}
          x1="96"
          y1={y}
          x2="108"
          y2={y}
          stroke="rgba(11,11,11,0.28)"
          strokeWidth="1.2"
        />
      ))}

      {/* Main Finned Motor Body */}
      <rect
        x="115"
        y="65"
        width="160"
        height="100"
        rx="3"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.6"
      />
      {[77, 89, 101, 129, 141, 153].map((y) => (
        <line
          key={y}
          x1="126"
          y1={y}
          x2="264"
          y2={y}
          stroke="rgba(11,11,11,0.18)"
          strokeWidth="1.4"
        />
      ))}

      {/* Drive-End Shield & Bearing Boss */}
      <path
        d="M275 72 H289 L297 82 V148 L289 158 H275 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="297"
        y="94"
        width="14"
        height="42"
        rx="2"
        fill="#f6f6f4"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Output Shaft + Keyway */}
      <rect
        x="311"
        y="106"
        width="52"
        height="18"
        rx="1.5"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="319"
        y="108.5"
        width="36"
        height="4"
        rx="1"
        fill="rgba(225,6,0,0.25)"
        stroke="#e10600"
        strokeWidth="0.9"
      />

      {/* Mounting Feet */}
      <rect
        x="128"
        y="165"
        width="32"
        height="14"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="230"
        y="165"
        width="32"
        height="14"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Shaft Diameter Callout (Right Side) */}
      <line x1="366" y1="106" x2="383" y2="106" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="366" y1="124" x2="383" y2="124" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="378" y1="100" x2="378" y2="130" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="378,106 375,100 381,100" fill="#e10600" />
      <polygon points="378,124 375,130 381,130" fill="#e10600" />
      <text
        x="388"
        y="112"
        fill="rgba(11,11,11,0.5)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        SHAFT Ø
      </text>
      <text
        x="388"
        y="125"
        fill="#0b0b0b"
        fontSize="12"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.shaftdia}
      </text>

      {/* Bottom Annotated Model Strip */}
      <text
        x="90"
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
        x="363"
        y="202"
        textAnchor="end"
        fill="rgba(11,11,11,0.55)"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.04em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.rpm} RPM • 415 V / 50 Hz
      </text>
    </svg>
  );
}

const STYLES = `
.fm-em {
  --bg: #ededeb;
  --surface: #ffffff;
  --stage: #f6f6f4;
  --subtle: #f4f3ef;
  --ink: #0b0b0b;
  --muted: rgba(11, 11, 11, 0.65);
  --soft: rgba(11, 11, 11, 0.48);
  --border: rgba(11, 11, 11, 0.1);
  --border-strong: rgba(11, 11, 11, 0.22);
  --dark-line: rgba(255, 255, 255, 0.13);
  --dark-muted: rgba(255, 255, 255, 0.6);
  --red: #e10600;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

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
.fm-em *, .fm-em *::before, .fm-em *::after { box-sizing: border-box; }
.fm-em ::selection { background: var(--red); color: #fff; }
:where(.fm-em a) { color: inherit; text-decoration: none; }
:where(.fm-em button) { font: inherit; color: inherit; }
.fm-em a:focus-visible,
.fm-em button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-em__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-em__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-em__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-em__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-em__back {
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
.fm-em__back:hover { color: var(--red); }
.fm-em__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-em__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-em__eyebrow {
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
.fm-em__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-em__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  color: var(--ink);
}
.fm-em__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-em__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-em__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-em__chip {
  padding: 0.36rem 0.78rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--border);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

/* ============ STAGE + NAMEPLATE SPLIT ============ */
.fm-em__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-em__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-em__stage-btn {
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
.fm-em__stage-img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: drop-shadow(0 18px 22px rgba(11, 11, 11, 0.12));
  transition: transform 0.55s var(--ease);
}
.fm-em__stage-btn:hover .fm-em__stage-img {
  transform: scale(1.045);
}
.fm-em__stage-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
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
.fm-em__zoom-pill {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.8);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.fm-em__media-foot {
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
.fm-em__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-em__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Dark Machined Nameplate Configurator */
.fm-em__plate {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.6rem;
  border-radius: 26px;
  background: var(--ink);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 32px 64px -32px rgba(11, 11, 11, 0.5);
  overflow: hidden;
}
.fm-em__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 1.6rem;
  right: 1.6rem;
  height: 2px;
  background: linear-gradient(90deg, var(--red) 0%, rgba(225, 6, 0, 0) 65%);
}
.fm-em__plate::after {
  content: "";
  position: absolute;
  right: -6rem;
  top: -6rem;
  width: 16rem;
  height: 16rem;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(225, 6, 0, 0.28), rgba(225, 6, 0, 0) 68%);
  pointer-events: none;
}
.fm-em__plate > * {
  position: relative;
  z-index: 1;
}

.fm-em__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-em__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--dark-muted);
}
.fm-em__copy-btn {
  cursor: pointer;
  padding: 0.36rem 0.78rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: background 0.2s var(--ease), border-color 0.2s var(--ease);
}
.fm-em__copy-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.45);
}
.fm-em__copy-btn.is-copied {
  background: var(--red);
  border-color: var(--red);
}

/* HP Selector Grid */
.fm-em__hp-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.fm-em__hp-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.4rem;
}
.fm-em__hp-pill {
  position: relative;
  cursor: pointer;
  padding: 0.5rem 0.25rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.03);
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.76rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: color 0.2s, border-color 0.2s;
}
.fm-em__hp-pill:hover {
  border-color: rgba(255, 255, 255, 0.42);
  color: #ffffff;
}
.fm-em__hp-pill.is-active {
  border-color: transparent;
  color: var(--ink);
}
.fm-em__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
}
.fm-em__hp-txt {
  position: relative;
  z-index: 1;
}

/* Big Selected Rating Readout */
.fm-em__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid var(--dark-line);
  border-bottom: 1px solid var(--dark-line);
}
.fm-em__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
}
.fm-em__kw-big {
  font-size: 0.92rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.72);
  font-variant-numeric: tabular-nums;
}

/* 4-Tile Nameplate Specs */
.fm-em__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem 1.25rem;
}
.fm-em__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.48);
}
.fm-em__np-val {
  display: block;
  margin-top: 0.2rem;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
}

/* Proportional Range Bars */
.fm-em__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.fm-em__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 3.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-em__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}
.fm-em__gauge-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.fm-em__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-em__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
}

/* Nameplate Action Buttons */
.fm-em__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.25rem;
}
.fm-em a.fm-em__btn-light {
  flex: 1 1 13rem;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.42rem 0.42rem 0.42rem 1.35rem;
  border-radius: 999px;
  background: #ffffff;
  color: var(--ink);
  font-size: 0.84rem;
  font-weight: 700;
  transition: background 0.25s var(--ease), color 0.25s var(--ease), transform 0.25s var(--ease);
}
.fm-em__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--ink);
  color: #ffffff;
  transition: transform 0.3s var(--ease);
}
.fm-em a.fm-em__btn-light:hover {
  background: var(--red);
  color: #ffffff;
  transform: translateY(-2px);
}
.fm-em a.fm-em__btn-light:hover .fm-em__btn-ico {
  transform: translate(2px, -2px);
}
.fm-em a.fm-em__btn-ghost {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.82rem 1.2rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
  transition: border-color 0.25s var(--ease), background 0.25s var(--ease);
}
.fm-em a.fm-em__btn-ghost:hover {
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-em__matrix {
  margin-top: 3.5rem;
}
.fm-em__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-em__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-em__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-em__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-em__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-em__filter-btn {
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
.fm-em__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-em__filter-btn.is-active {
  border-color: transparent;
  color: #ffffff;
}
.fm-em__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-em__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-em__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-em__table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-em__table thead th {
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
.fm-em__table thead th:last-child {
  text-align: right;
}
.fm-em__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-em__table tbody tr:last-child { border-bottom: 0; }
.fm-em__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-em__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-em__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-em__table tbody td:last-child {
  text-align: right;
}

.fm-em__row-btn {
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
.fm-em__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-em__table tbody tr.is-selected .fm-em__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-em__frame-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-em a.fm-em__row-cta {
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
.fm-em a.fm-em__row-cta:hover,
.fm-em__table tbody tr.is-selected a.fm-em__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-em__table tbody tr.is-selected a.fm-em__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-em__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-em__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-em__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-em__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-em__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-em__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-em__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-em__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-em__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-em__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-em__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-em__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-em__lightbox {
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
.fm-em__lightbox-box {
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
.fm-em__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-em__lightbox-close {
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
.fm-em__lightbox-close:hover { background: var(--red); }

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-em__hp-grid { grid-template-columns: repeat(7, minmax(0, 1fr)); }
  .fm-em__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-em__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-em__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-em__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-em__plate { padding: 2rem; }
  .fm-em__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-em__stage-img,
  .fm-em a.fm-em__btn-light,
  .fm-em__btn-ico {
    transition: none;
  }
  .fm-em a.fm-em__btn-light:hover,
  .fm-em__stage-btn:hover .fm-em__stage-img {
    transform: none;
  }
}
  
`;

function Eclassthree() {
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[3].model); // KM-04 (3 HP) mid-series default
  const [activeFilter, setActiveFilter] = useState("all");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const selectedRow = useMemo(
    () => TABLE_DATA.find((r) => r.model === selectedCode) ?? TABLE_DATA[0],
    [selectedCode]
  );

  const visibleRows = useMemo(() => {
    if (activeFilter === "all") return TABLE_DATA;
    return TABLE_DATA.filter((r) => r.range === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen]);

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(buildSpecLine(selectedRow));
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SEO
        title="E (Class) Three Phase 415V 50Hz Induction Motors | Krishna Enterprise Rajkot"
        description="FastMake E-Class Three Phase 415V 50Hz Induction Motors (0.5 HP to 10 HP, 1440 RPM) manufactured by Krishna Enterprise, Rajkot."
        keywords="E Class Induction Motor, Three Phase 415V Motor, Electric Motor Rajkot, FastMake"
        path="/product/3"
        productSchema={{ name: "E (Class) Three Phase 415V 50Hz Induction Motors" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-em">
        <div className="fm-em__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-em__topbar">
            <Link to="/Products" className="fm-em__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-em__series-code">KM-01 – KM-07 • ISO 9001:2015</span>
            <motion.span
              className="fm-em__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-em__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-em__eyebrow">Electric Motors • E-Class</p>
              <h1 className="fm-em__title">
                E (Class) Three Phase,
                <br />
                415 V, 50 Hz Induction Motors<span className="fm-em__red">.</span>
              </h1>
            </div>

            <div className="fm-em__header-side">
              <p className="fm-em__lead">
                Seven industrial ratings from 0.50 HP to 10 HP at 1440 RPM.
                Select any horsepower rating below to inspect its exact frame
                size, shaft diameter, and request a direct quote from Rajkot.
              </p>
              <div className="fm-em__chips">
                <span className="fm-em__chip">0.50 – 10 HP</span>
                <span className="fm-em__chip">415 V • 50 Hz</span>
                <span className="fm-em__chip">1440 RPM</span>
                <span className="fm-em__chip">71 M – 132 L</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + DARK NAMEPLATE ================= */}
          <div className="fm-em__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-em__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                type="button"
                className="fm-em__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom E-Class Three Phase Induction Motor image"
              >
                <span className="fm-em__stage-badge">Three Phase • 415 V</span>
                <OptimizedImage
                  src={EclassthreeImg}
                  width={1200}
                  height={800}
                  priority
                  className="fm-em__stage-img"
                  alt="E-Class Three Phase 415V 50Hz Induction Motors"
                />
                <span className="fm-em__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-em__media-foot">
                <span className="fm-em__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Live Machined Nameplate Configurator */}
            <motion.aside
              className="fm-em__plate"
              aria-label="Selected motor nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-em__plate-top">
                <span className="fm-em__plate-lbl">Motor Nameplate • Select HP</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-em__copy-btn ${copied ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copied ? "Copied Spec ✓" : "Copy Spec"}
                </button>
              </div>

              <div className="fm-em__hp-wrap">
                <div className="fm-em__hp-grid" role="group" aria-label="Select horsepower">
                  {TABLE_DATA.map((row) => {
                    const active = row.model === selectedRow.model;
                    return (
                      <button
                        key={row.model}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCode(row.model)}
                        className={`fm-em__hp-pill ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-em-hp-pill"
                            className="fm-em__hp-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-em__hp-txt">{row.hp}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedRow.model}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="fm-em__readout">
                    <p className="fm-em__model-big">
                      {selectedRow.model}
                      <span className="fm-em__red">.</span>
                    </p>
                    <span className="fm-em__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-em__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-em__np-lbl">Frame Size</span>
                      <span className="fm-em__np-val">{selectedRow.framesize}</span>
                    </div>
                    <div>
                      <span className="fm-em__np-lbl">Shaft Diameter</span>
                      <span className="fm-em__np-val">{selectedRow.shaftdia}</span>
                    </div>
                    <div>
                      <span className="fm-em__np-lbl">Rated Speed</span>
                      <span className="fm-em__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-em__np-lbl">Electrical Supply</span>
                      <span className="fm-em__np-val">{selectedRow.phase}-Ph • 415 V</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators (computed from TABLE_DATA) */}
              <div className="fm-em__gauges" aria-label="Scale within KM series">
                <div className="fm-em__gauge-row">
                  <span className="fm-em__gauge-lbl">Output</span>
                  <div className="fm-em__gauge-track">
                    <motion.div
                      className="fm-em__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-em__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-em__gauge-row">
                  <span className="fm-em__gauge-lbl">Frame</span>
                  <div className="fm-em__gauge-track">
                    <motion.div
                      className="fm-em__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.frameNum / MAX_FRAME) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-em__gauge-val">{selectedRow.framesize}</span>
                </div>
                <div className="fm-em__gauge-row">
                  <span className="fm-em__gauge-lbl">Shaft Ø</span>
                  <div className="fm-em__gauge-track">
                    <motion.div
                      className="fm-em__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.shaftNum / MAX_SHAFT) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-em__gauge-val">{selectedRow.shaftdia}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-em__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-em__btn-light"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-em__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-em__btn-ghost">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-em__matrix"
            aria-labelledby="fm-em-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-em__matrix-card">
              <div className="fm-em__matrix-head">
                <div>
                  <h2 id="fm-em-matrix-title" className="fm-em__h2">
                    Technical Specification Schedule<span className="fm-em__red">.</span>
                  </h2>
                  <p className="fm-em__matrix-sub">
                    Click any model row to load its nameplate &amp; annotated schematic above
                  </p>
                </div>

                <div className="fm-em__filters" role="group" aria-label="Filter by horsepower range">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveFilter(f.id)}
                        className={`fm-em__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-em-filter-pill"
                            className="fm-em__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-em__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-em__table-scroll">
                <table className="fm-em__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>Power (HP)</th>
                      <th>Power (kW)</th>
                      <th>Phase</th>
                      <th>Frame Size</th>
                      <th>Shaft Ø</th>
                      <th>RPM</th>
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
                              className="fm-em__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-em__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>
                            <span className="fm-em__frame-tag">{row.framesize}</span>
                          </td>
                          <td>{row.shaftdia}</td>
                          <td>{row.rpm}</td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-em__row-cta"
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
          <div className="fm-em__details">
            <motion.div
              className="fm-em__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-em__schematic-head">
                <h2 className="fm-em__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-em__schematic-note">Not to scale</span>
              </div>
              <MotorSchematic row={selectedRow} />
              <div className="fm-em__schematic-foot">
                Need exact bolt-hole center distances, center height, or custom
                mounting details for frame <strong>{selectedRow.framesize}</strong>?
                Contact our workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-em__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-em__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-em__note-num">{item.num}</span>
                  <h3 className="fm-em__note-title">{item.title}</h3>
                  <p className="fm-em__note-desc">{item.detail}</p>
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
            className="fm-em__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="E-Class Three Phase 415V 50Hz Induction Motors enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-em__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="fm-em__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={EclassthreeImg}
                width={1200}
                height={800}
                alt="E-Class Three Phase 415V 50Hz Induction Motors"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default Eclassthree;
