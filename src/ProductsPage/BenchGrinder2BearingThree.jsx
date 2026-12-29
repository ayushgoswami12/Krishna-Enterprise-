import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import BenchGrinder2BearingSingleImg from "./productsImg/BENCH GRINDER TWO BEARING SINGLE.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  { model: "KP-01", hp: "2", hpNum: 2, kw: "1.5", kwNum: 1.5, phase: "3", rpm: "2800", remarks: "Light", shortTag: "2 HP • L" },
  { model: "KP-02", hp: "2", hpNum: 2, kw: "1.5", kwNum: 1.5, phase: "3", rpm: "2800", remarks: "Heavy", shortTag: "2 HP • H" },
  { model: "KP-03", hp: "3", hpNum: 3, kw: "2.2", kwNum: 2.2, phase: "3", rpm: "2800", remarks: "Heavy", shortTag: "3 HP" },
  { model: "KP-04", hp: "5", hpNum: 5, kw: "3.7", kwNum: 3.7, phase: "3", rpm: "2800", remarks: "Heavy", shortTag: "5 HP" },
  { model: "KP-05", hp: "7.5", hpNum: 7.5, kw: "5.5", kwNum: 5.5, phase: "3", rpm: "2800", remarks: "Heavy", shortTag: "7.5 HP" },
];

const MAX_HP = 7.5;
const MAX_KW = 5.5;

const FILTERS = [
  { id: "all", label: "All Models (5)" },
  { id: "Heavy", label: "Heavy Duty (4)" },
  { id: "Light", label: "Light Duty (1)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Two-Bearing Precision Spindle",
    detail:
      "Compact, rigid two-bearing shaft assembly engineered for smooth, low-vibration 2800 RPM three-phase bench grinding.",
  },
  {
    num: "02",
    title: "100% Copper Winding",
    detail:
      "High-grade copper stator windings deliver consistent starting torque, lower heat rise, and dependable continuous-duty performance.",
  },
  {
    num: "03",
    title: "Built & Tested in Rajkot",
    detail:
      "Dynamically balanced rotors and cast housings inspected at our Kotharia Industrial Area facility before dispatch across India.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for HEAVY DUTY BENCH GRINDERS (Two Bearings, Three Phase) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, ${row.phase} Phase, ${row.rpm} RPM, ${row.remarks} Duty).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | HEAVY DUTY BENCH GRINDERS (2 Bearings, 3-Phase) | ${row.hp} HP (${row.kw} kW) | ${row.rpm} RPM | ${row.remarks} Duty`;
}

/* Interactive schematic showing double-ended Two-Bearing Heavy Duty Bench Grinder */
function Grinder2BearingSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-bg2t__schematic-svg"
      role="img"
      aria-label={`Heavy duty bench grinder schematic for ${row.model}, ${row.hp} HP, ${row.rpm} RPM, ${row.remarks} duty`}
    >
      <defs>
        <pattern id="fm-bg2t-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-bg2t-grid)" />

      {/* Ground datum line */}
      <line x1="55" y1="178" x2="405" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Spindle centerline */}
      <line
        x1="64"
        y1="112"
        x2="384"
        y2="112"
        stroke="rgba(225,6,0,0.5)"
        strokeWidth="1"
        strokeDasharray="6 4"
      />

      {/* Top Two-Bearing Span Dimension */}
      <line x1="154" y1="24" x2="154" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="286" y1="24" x2="286" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="154" y1="24" x2="286" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="154,24 161,20.5 161,27.5" fill="#0b0b0b" />
      <polygon points="286,24 279,20.5 279,27.5" fill="#0b0b0b" />
      <rect x="160" y="12" width="120" height="23" rx="11.5" fill="#0b0b0b" />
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
        2-BEARING SPINDLE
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
        x="166"
        y="70"
        width="108"
        height="84"
        rx="4"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.6"
      />
      {[82, 94, 106, 120, 132, 144].map((y) => (
        <line
          key={y}
          x1="176"
          y1={y}
          x2="264"
          y2={y}
          stroke="rgba(11,11,11,0.18)"
          strokeWidth="1.3"
        />
      ))}

      {/* Heavy Cast Pedestal Base */}
      <path
        d="M178 154 H262 L272 178 H168 Z"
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

      {/* Compact Left & Right End Shields */}
      <path
        d="M166 84 H150 L140 96 V128 L150 140 H166 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <path
        d="M274 84 H290 L300 96 V128 L290 140 H274 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* 2 Bearing Position Markers */}
      {[154, 286].map((cx) => (
        <rect
          key={cx}
          x={cx - 3.5}
          y="102"
          width="7"
          height="20"
          rx="1"
          fill="rgba(225,6,0,0.22)"
          stroke="#e10600"
          strokeWidth="1"
        />
      ))}

      {/* Spindle Ends */}
      <rect x="118" y="106" width="22" height="12" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.4" />
      <rect x="300" y="106" width="22" height="12" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.4" />

      {/* Left Grinding Wheel + Safety Guard */}
      <rect
        x="90"
        y="68"
        width="30"
        height="88"
        rx="6"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="96"
        y="76"
        width="18"
        height="72"
        rx="2"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <line x1="105" y1="76" x2="105" y2="148" stroke="rgba(11,11,11,0.16)" strokeWidth="1" />

      {/* Right Grinding Wheel + Safety Guard */}
      <rect
        x="320"
        y="68"
        width="30"
        height="88"
        rx="6"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="326"
        y="76"
        width="18"
        height="72"
        rx="2"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <line x1="335" y1="76" x2="335" y2="148" stroke="rgba(11,11,11,0.16)" strokeWidth="1" />

      {/* Speed & Duty Callout (Right Side) */}
      <line x1="354" y1="76" x2="378" y2="76" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="354" y1="148" x2="378" y2="148" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="373" y1="76" x2="373" y2="148" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="373,76 370,83 376,83" fill="#e10600" />
      <polygon points="373,148 370,141 376,141" fill="#e10600" />
      <text
        x="383"
        y="106"
        fill="rgba(11,11,11,0.52)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        SPEED
      </text>
      <text
        x="383"
        y="119"
        fill="#0b0b0b"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.rpm}
      </text>
      <text
        x="383"
        y="131"
        fill="rgba(11,11,11,0.56)"
        fontSize="8.5"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        RPM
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
        x="350"
        y="202"
        textAnchor="end"
        fill="rgba(11,11,11,0.55)"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.04em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.phase} Phase • {row.remarks} Duty
      </text>
    </svg>
  );
}

const STYLES = `
.fm-bg2t {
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
.fm-bg2t *, .fm-bg2t *::before, .fm-bg2t *::after { box-sizing: border-box; }
.fm-bg2t ::selection { background: var(--red); color: #ffffff; }
:where(.fm-bg2t a) { color: inherit; text-decoration: none; }
:where(.fm-bg2t button) { font: inherit; color: inherit; }
.fm-bg2t a:focus-visible,
.fm-bg2t button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-bg2t__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-bg2t__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-bg2t__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-bg2t__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-bg2t__back {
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
.fm-bg2t__back:hover { color: var(--red); }
.fm-bg2t__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-bg2t__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-bg2t__eyebrow {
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
.fm-bg2t__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-bg2t__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-bg2t__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-bg2t__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-bg2t__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-bg2t__chip {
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
.fm-bg2t__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-bg2t__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-bg2t__stage-btn {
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
.fm-bg2t__stage-img,
.fm-bg2t__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-bg2t__stage-btn:hover .fm-bg2t__stage-img,
.fm-bg2t__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-bg2t__stage-badge {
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
.fm-bg2t__zoom-pill {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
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
.fm-bg2t__media-foot {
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
.fm-bg2t__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-bg2t__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-bg2t__plate {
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
.fm-bg2t__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-bg2t__plate > * {
  position: relative;
  z-index: 1;
}

.fm-bg2t__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-bg2t__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-bg2t__copy-btn {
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
.fm-bg2t__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-bg2t__copy-btn.is-copied,
.fm-bg2t__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed Model Selector Switch Bay */
.fm-bg2t__hp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.3rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-bg2t__hp-pill {
  position: relative;
  cursor: pointer;
  padding: 0.45rem 0.25rem;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-variant-numeric: tabular-nums;
  transition: color 0.2s var(--ease);
}
.fm-bg2t__hp-pill:hover,
.fm-bg2t__hp-pill.is-active,
.fm-bg2t__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-bg2t__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-bg2t__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  line-height: 1.15;
}
.fm-bg2t__hp-code {
  font-size: 0.72rem;
  font-weight: 700;
}
.fm-bg2t__hp-sub {
  font-size: 0.6rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-bg2t__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-bg2t__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-bg2t__kw-big {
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
.fm-bg2t__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
}
.fm-bg2t__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-bg2t__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-bg2t__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-bg2t__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-bg2t__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 3.8rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-bg2t__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-bg2t__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-bg2t__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-bg2t__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-bg2t__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-bg2t a.fm-bg2t__btn-primary {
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
.fm-bg2t__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-bg2t a.fm-bg2t__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-bg2t a.fm-bg2t__btn-primary:hover .fm-bg2t__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-bg2t a.fm-bg2t__btn-secondary {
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
.fm-bg2t a.fm-bg2t__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-bg2t__matrix {
  margin-top: 3.5rem;
}
.fm-bg2t__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-bg2t__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-bg2t__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-bg2t__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-bg2t__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-bg2t__filter-btn {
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
.fm-bg2t__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-bg2t__filter-btn.is-active,
.fm-bg2t__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-bg2t__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-bg2t__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-bg2t__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-bg2t__table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-bg2t__table thead th {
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
.fm-bg2t__table thead th:last-child {
  text-align: right;
}
.fm-bg2t__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-bg2t__table tbody tr:last-child { border-bottom: 0; }
.fm-bg2t__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-bg2t__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-bg2t__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-bg2t__table tbody td:last-child {
  text-align: right;
}

.fm-bg2t__row-btn {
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
.fm-bg2t__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-bg2t__table tbody tr.is-selected .fm-bg2t__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-bg2t__duty {
  display: inline-block;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.fm-bg2t__duty--heavy {
  background: var(--ink);
  color: #ffffff;
}
.fm-bg2t__duty--light {
  background: var(--subtle);
  color: var(--muted);
  border: 1px solid var(--border);
}
.fm-bg2t a.fm-bg2t__row-cta {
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
.fm-bg2t a.fm-bg2t__row-cta:hover,
.fm-bg2t__table tbody tr.is-selected a.fm-bg2t__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-bg2t__table tbody tr.is-selected a.fm-bg2t__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-bg2t__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-bg2t__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-bg2t__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-bg2t__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-bg2t__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-bg2t__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-bg2t__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-bg2t__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-bg2t__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-bg2t__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-bg2t__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-bg2t__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-bg2t__lightbox {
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
.fm-bg2t__lightbox-box {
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
.fm-bg2t__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-bg2t__lightbox-close {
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
.fm-bg2t__lightbox-close:hover { background: var(--red); }

/* ============ RESPONSIVE ============ */
@media (min-width: 520px) {
  .fm-bg2t__hp-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}

@media (min-width: 640px) {
  .fm-bg2t__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-bg2t__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-bg2t__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-bg2t__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-bg2t__plate { padding: 2rem; }
  .fm-bg2t__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-bg2t__stage-img,
  .fm-bg2t__stage-btn img,
  .fm-bg2t a.fm-bg2t__btn-primary,
  .fm-bg2t__btn-ico {
    transition: none;
  }
  .fm-bg2t a.fm-bg2t__btn-primary:hover,
  .fm-bg2t__stage-btn:hover .fm-bg2t__stage-img,
  .fm-bg2t__stage-btn:hover img {
    transform: none;
  }
}
`;

function BenchGrinder2BearingThree() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[0].model);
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
    return TABLE_DATA.filter((r) => r.remarks === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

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
        title="HEAVY DUTY BENCH GRINDERS (Three Phase) | Krishna Enterprise Rajkot"
        description="FastMake HEAVY DUTY BENCH GRINDERS (Two Bearings, Three Phase, 2 HP to 7.5 HP, 2800 RPM) manufactured by Krishna Enterprise in Rajkot, Gujarat."
        keywords="Heavy Duty Bench Grinders, Bench Grinder Two Bearing Three Phase, FastMake Bench Grinder, Krishna Enterprise Rajkot"
        path="/product/13"
        productSchema={{ name: "HEAVY DUTY BENCH GRINDERS" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-bg2t">
        <div className="fm-bg2t__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-bg2t__topbar">
            <Link to="/Products" className="fm-bg2t__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-bg2t__series-code">FM-BG13 • KP-01 – KP-05 • ISO 9001:2015</span>
            <motion.span
              className="fm-bg2t__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-bg2t__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-bg2t__eyebrow">Bench &amp; Pipe Grinders • Two Bearings • Three Phase</p>
              <h1 className="fm-bg2t__title">
                HEAVY DUTY
                <br />
                BENCH GRINDERS<span className="fm-bg2t__red">.</span>
              </h1>
            </div>

            <div className="fm-bg2t__header-side">
              <p className="fm-bg2t__lead">
                Five three-phase, two-bearing bench grinder models from 2 HP to
                7.5 HP at 2800 RPM across light and heavy duty builds. Select any
                model below to inspect specs and request a direct quote from Rajkot.
              </p>
              <div className="fm-bg2t__chips">
                <span className="fm-bg2t__chip">2 – 7.5 HP</span>
                <span className="fm-bg2t__chip">Three Phase</span>
                <span className="fm-bg2t__chip">Two Bearings</span>
                <span className="fm-bg2t__chip">2800 RPM</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-bg2t__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-bg2t__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                type="button"
                className="fm-bg2t__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom HEAVY DUTY BENCH GRINDERS image"
              >
                <span className="fm-bg2t__stage-badge">Two Bearings • 3 Phase</span>
                <OptimizedImage
                  src={BenchGrinder2BearingSingleImg}
                  width={1200}
                  height={800}
                  priority
                  className="fm-bg2t__stage-img"
                  alt="HEAVY DUTY BENCH GRINDERS - Three Phase"
                />
                <span className="fm-bg2t__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-bg2t__media-foot">
                <span className="fm-bg2t__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-bg2t__plate"
              aria-label="Selected heavy duty bench grinder nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-bg2t__plate-top">
                <span className="fm-bg2t__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-bg2t__copy-btn ${copied ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copied ? "Copied Spec ✓" : "Copy Spec"}
                </button>
              </div>

              <div className="fm-bg2t__hp-grid" role="group" aria-label="Select bench grinder model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCode(row.model)}
                      className={`fm-bg2t__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-bg2t-model-pill"
                          className="fm-bg2t__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-bg2t__hp-txt">
                        <span className="fm-bg2t__hp-code">{row.model}</span>
                        <span className="fm-bg2t__hp-sub">{row.shortTag}</span>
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
                  <div className="fm-bg2t__readout">
                    <p className="fm-bg2t__model-big">
                      {selectedRow.model}
                      <span className="fm-bg2t__red">.</span>
                    </p>
                    <span className="fm-bg2t__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-bg2t__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-bg2t__np-lbl">Duty Rating</span>
                      <span className="fm-bg2t__np-val">{selectedRow.remarks} Duty</span>
                    </div>
                    <div>
                      <span className="fm-bg2t__np-lbl">Bearing Type</span>
                      <span className="fm-bg2t__np-val">Two Bearings</span>
                    </div>
                    <div>
                      <span className="fm-bg2t__np-lbl">Rated Speed</span>
                      <span className="fm-bg2t__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-bg2t__np-lbl">Electrical Phase</span>
                      <span className="fm-bg2t__np-val">{selectedRow.phase} Phase</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-bg2t__gauges" aria-label="Scale within KP series">
                <div className="fm-bg2t__gauge-row">
                  <span className="fm-bg2t__gauge-lbl">Output</span>
                  <div className="fm-bg2t__gauge-track">
                    <motion.div
                      className="fm-bg2t__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-bg2t__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-bg2t__gauge-row">
                  <span className="fm-bg2t__gauge-lbl">Power</span>
                  <div className="fm-bg2t__gauge-track">
                    <motion.div
                      className="fm-bg2t__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-bg2t__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-bg2t__gauge-row">
                  <span className="fm-bg2t__gauge-lbl">Duty</span>
                  <div className="fm-bg2t__gauge-track">
                    <motion.div
                      className="fm-bg2t__gauge-fill"
                      initial={false}
                      animate={{ width: selectedRow.remarks === "Heavy" ? "100%" : "58%" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-bg2t__gauge-val">{selectedRow.remarks}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-bg2t__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-bg2t__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-bg2t__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-bg2t__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-bg2t__matrix"
            aria-labelledby="fm-bg2t-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-bg2t__matrix-card">
              <div className="fm-bg2t__matrix-head">
                <div>
                  <h2 id="fm-bg2t-matrix-title" className="fm-bg2t__h2">
                    Technical Specification Schedule<span className="fm-bg2t__red">.</span>
                  </h2>
                  <p className="fm-bg2t__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-bg2t__filters" role="group" aria-label="Filter by duty rating">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveFilter(f.id)}
                        className={`fm-bg2t__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-bg2t-filter-pill"
                            className="fm-bg2t__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-bg2t__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-bg2t__table-scroll">
                <table className="fm-bg2t__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>Horse Power (HP)</th>
                      <th>kW</th>
                      <th>Phase</th>
                      <th>RPM</th>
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
                              className="fm-bg2t__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-bg2t__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>{row.rpm}</td>
                          <td>
                            <span
                              className={`fm-bg2t__duty ${
                                row.remarks === "Heavy"
                                  ? "fm-bg2t__duty--heavy"
                                  : "fm-bg2t__duty--light"
                              }`}
                            >
                              {row.remarks}
                            </span>
                          </td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-bg2t__row-cta"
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
          <div className="fm-bg2t__details">
            <motion.div
              className="fm-bg2t__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-bg2t__schematic-head">
                <h2 className="fm-bg2t__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-bg2t__schematic-note">Not to scale</span>
              </div>
              <Grinder2BearingSchematic row={selectedRow} />
              <div className="fm-bg2t__schematic-foot">
                Need exact base bolt dimensions, wheel sizes, or pedestal stand
                options for <strong>{selectedRow.model}</strong>? Contact our
                Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-bg2t__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-bg2t__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-bg2t__note-num">{item.num}</span>
                  <h3 className="fm-bg2t__note-title">{item.title}</h3>
                  <p className="fm-bg2t__note-desc">{item.detail}</p>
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
            className="fm-bg2t__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="HEAVY DUTY BENCH GRINDERS enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-bg2t__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="fm-bg2t__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={BenchGrinder2BearingSingleImg}
                width={1200}
                height={800}
                alt="HEAVY DUTY BENCH GRINDERS - Three Phase"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default BenchGrinder2BearingThree;
