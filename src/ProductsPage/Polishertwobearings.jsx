// src/ProductsPage/Polishertwobearings.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import PolishertwobearingsImg from "./productsImg/POLISHERS(TWO BEARINGS) THREE & SINGLE PHASE.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  { model: "KP-01", hp: "0.25", hpNum: 0.25, kw: "0.18", kwNum: 0.18, phase: "3 & 1", rpm: "2800", remarks: "Light", shortTag: "0.25 HP • L" },
  { model: "KP-02", hp: "0.50", hpNum: 0.5, kw: "0.37", kwNum: 0.37, phase: "3 & 1", rpm: "2800", remarks: "Light", shortTag: "0.50 HP • L" },
  { model: "KP-03", hp: "0.75", hpNum: 0.75, kw: "0.55", kwNum: 0.55, phase: "3 & 1", rpm: "2800", remarks: "Light", shortTag: "0.75 HP • L" },
  { model: "KP-04", hp: "1", hpNum: 1, kw: "0.75", kwNum: 0.75, phase: "3 & 1", rpm: "2800", remarks: "Light", shortTag: "1 HP • L" },
  { model: "KP-05", hp: "1.50", hpNum: 1.5, kw: "1.10", kwNum: 1.1, phase: "3 & 1", rpm: "2800", remarks: "Heavy", shortTag: "1.50 HP • H" },
  { model: "KP-06", hp: "2", hpNum: 2, kw: "1.50", kwNum: 1.5, phase: "3 & 1", rpm: "2800", remarks: "Heavy", shortTag: "2 HP • H" },
  { model: "KP-07", hp: "3", hpNum: 3, kw: "2.20", kwNum: 2.2, phase: "3 & 1", rpm: "2800", remarks: "Heavy", shortTag: "3 HP • H" },
  { model: "KP-08", hp: "5", hpNum: 5, kw: "3.70", kwNum: 3.7, phase: "3 & 1", rpm: "2800", remarks: "Heavy", shortTag: "5 HP • H" },
  { model: "KP-09", hp: "7.50", hpNum: 7.5, kw: "5.50", kwNum: 5.5, phase: "3 & 1", rpm: "2800", remarks: "Heavy", shortTag: "7.50 HP • H" },
];

const MAX_HP = 7.5;
const MAX_KW = 5.5;

const FILTERS = [
  { id: "all", label: "All Models (9)" },
  { id: "Light", label: "Light Duty (4)" },
  { id: "Heavy", label: "Heavy Duty (5)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Compact Two-Bearing Spindle",
    detail:
      "Dual tapered buffing ends on a rigid two-bearing shaft assembly built for smooth, dependable 2800 RPM polishing on workbenches and workshop stands.",
  },
  {
    num: "02",
    title: "Three & Single Phase Range",
    detail:
      "Nine models spanning 0.25 HP to 7.50 HP (0.18 kW to 5.50 kW) across light and heavy duty builds, supporting both three-phase and single-phase supplies.",
  },
  {
    num: "03",
    title: "100% Copper Winding • Rajkot",
    detail:
      "Copper-wound stator coils and balanced rotor housings inspected at our Kotharia facility before dispatch across India.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for BENCH POLISHER (Two Bearings, 3 & 1 Phase) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, ${row.phase} Phase, ${row.rpm} RPM, ${row.remarks} Duty).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | BENCH POLISHER (2 Bearings, 3 & 1 Phase) | ${row.hp} HP (${row.kw} kW) | ${row.rpm} RPM | ${row.remarks} Duty`;
}

/* Interactive schematic showing double-ended Two-Bearing Bench Polisher */
function Polisher2BearingSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-p2b__schematic-svg"
      role="img"
      aria-label={`Bench polisher two bearing schematic for ${row.model}, ${row.hp} HP, ${row.rpm} RPM, ${row.remarks} duty`}
    >
      <defs>
        <pattern id="fm-p2b-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-p2b-grid)" />

      {/* Ground datum line */}
      <line x1="55" y1="178" x2="385" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Spindle centerline */}
      <line
        x1="60"
        y1="112"
        x2="366"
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

      {/* Cast Bench Base */}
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

      {/* Left Tapered Polishing Spindle + Cotton Buff Wheel */}
      <polygon
        points="140,106 102,109 102,115 140,118"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <rect
        x="94"
        y="80"
        width="22"
        height="64"
        rx="8"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[90, 100, 110, 120, 130].map((y) => (
        <line
          key={`l-${y}`}
          x1="97"
          y1={y}
          x2="113"
          y2={y}
          stroke="rgba(11,11,11,0.2)"
          strokeWidth="1"
        />
      ))}

      {/* Right Tapered Polishing Spindle + Cotton Buff Wheel */}
      <polygon
        points="300,106 338,109 338,115 300,118"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <rect
        x="324"
        y="80"
        width="22"
        height="64"
        rx="8"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[90, 100, 110, 120, 130].map((y) => (
        <line
          key={`r-${y}`}
          x1="327"
          y1={y}
          x2="343"
          y2={y}
          stroke="rgba(11,11,11,0.2)"
          strokeWidth="1"
        />
      ))}

      {/* Side Labels */}
      <text
        x="105"
        y="70"
        textAnchor="middle"
        fill="rgba(11,11,11,0.52)"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        BUFF
      </text>
      <text
        x="335"
        y="70"
        textAnchor="middle"
        fill="rgba(11,11,11,0.52)"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        BUFF
      </text>

      {/* Speed Callout (Right Side) */}
      <line x1="352" y1="80" x2="372" y2="80" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="352" y1="144" x2="372" y2="144" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="367" y1="80" x2="367" y2="144" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="367,80 364,87 370,87" fill="#e10600" />
      <polygon points="367,144 364,137 370,137" fill="#e10600" />
      <text
        x="377"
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
        x="377"
        y="119"
        fill="#0b0b0b"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.rpm}
      </text>
      <text
        x="377"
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
        {row.phase} Phase • {row.remarks} Duty
      </text>
    </svg>
  );
}

const STYLES = `
.fm-p2b,
.fm-p2b__lightbox {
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

.fm-p2b {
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
.fm-p2b *, .fm-p2b *::before, .fm-p2b *::after { box-sizing: border-box; }
.fm-p2b ::selection { background: var(--red); color: #ffffff; }
:where(.fm-p2b a) { color: inherit; text-decoration: none; }
:where(.fm-p2b button) { font: inherit; color: inherit; }
.fm-p2b a:focus-visible,
.fm-p2b button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-p2b__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-p2b__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-p2b__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-p2b__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-p2b__back {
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
.fm-p2b__back:hover { color: var(--red); }
.fm-p2b__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-p2b__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-p2b__eyebrow {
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
.fm-p2b__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-p2b__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-p2b__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-p2b__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-p2b__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-p2b__chip {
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
.fm-p2b__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-p2b__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-p2b__stage-btn {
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
.fm-p2b__stage-img,
.fm-p2b__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-p2b__stage-btn:hover .fm-p2b__stage-img,
.fm-p2b__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-p2b__stage-badge {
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
.fm-p2b__zoom-pill {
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
.fm-p2b__media-foot {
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
.fm-p2b__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-p2b__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-p2b__plate {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.35rem;
  padding: 1.6rem;
  border-radius: 26px;
  background: #ffffff;
  color: #0b0b0b;
  border: 1px solid rgba(11, 11, 11, 0.12);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.22);
  overflow: hidden;
}
.fm-p2b__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-p2b__plate > * {
  position: relative;
  z-index: 1;
}

.fm-p2b__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-p2b__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-p2b__copy-btn {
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
.fm-p2b__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-p2b__copy-btn.is-copied,
.fm-p2b__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed 3x3 Model Selector Switch Bay */
.fm-p2b__hp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.28rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-p2b__hp-pill {
  position: relative;
  cursor: pointer;
  padding: 0.42rem 0.2rem;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-variant-numeric: tabular-nums;
  transition: color 0.2s var(--ease);
}
.fm-p2b__hp-pill:hover,
.fm-p2b__hp-pill.is-active,
.fm-p2b__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-p2b__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-p2b__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.08rem;
  line-height: 1.15;
}
.fm-p2b__hp-code {
  font-size: 0.72rem;
  font-weight: 700;
}
.fm-p2b__hp-sub {
  font-size: 0.58rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-p2b__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.95rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-p2b__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-p2b__kw-big {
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
.fm-p2b__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.95rem 1.25rem;
}
.fm-p2b__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-p2b__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-p2b__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-p2b__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-p2b__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-p2b__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-p2b__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-p2b__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-p2b__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-p2b__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-p2b a.fm-p2b__btn-primary {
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
.fm-p2b__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-p2b a.fm-p2b__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-p2b a.fm-p2b__btn-primary:hover .fm-p2b__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-p2b a.fm-p2b__btn-secondary {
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
.fm-p2b a.fm-p2b__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-p2b__matrix {
  margin-top: 3.5rem;
}
.fm-p2b__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-p2b__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-p2b__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-p2b__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-p2b__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-p2b__filter-btn {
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
.fm-p2b__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-p2b__filter-btn.is-active,
.fm-p2b__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-p2b__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-p2b__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-p2b__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-p2b__table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-p2b__table thead th {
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
.fm-p2b__table thead th:last-child {
  text-align: right;
}
.fm-p2b__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-p2b__table tbody tr:last-child { border-bottom: 0; }
.fm-p2b__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-p2b__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-p2b__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-p2b__table tbody td:last-child {
  text-align: right;
}

.fm-p2b__row-btn {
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
.fm-p2b__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-p2b__table tbody tr.is-selected .fm-p2b__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-p2b__duty {
  display: inline-block;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.fm-p2b__duty--heavy {
  background: var(--ink);
  color: #ffffff;
}
.fm-p2b__duty--light {
  background: var(--subtle);
  color: var(--muted);
  border: 1px solid var(--border);
}
.fm-p2b a.fm-p2b__row-cta {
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
.fm-p2b a.fm-p2b__row-cta:hover,
.fm-p2b__table tbody tr.is-selected a.fm-p2b__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-p2b__table tbody tr.is-selected a.fm-p2b__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-p2b__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-p2b__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-p2b__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-p2b__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-p2b__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-p2b__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-p2b__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-p2b__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-p2b__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-p2b__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-p2b__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-p2b__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-p2b__lightbox {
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
.fm-p2b__lightbox-box {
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
.fm-p2b__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-p2b__lightbox-close {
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
.fm-p2b__lightbox-close:hover { background: var(--red); }
.fm-p2b__lightbox-close:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-p2b__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-p2b__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-p2b__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-p2b__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-p2b__plate { padding: 2rem; }
  .fm-p2b__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-p2b__stage-img,
  .fm-p2b__stage-btn img,
  .fm-p2b a.fm-p2b__btn-primary,
  .fm-p2b__btn-ico {
    transition: none;
  }
  .fm-p2b a.fm-p2b__btn-primary:hover,
  .fm-p2b__stage-btn:hover .fm-p2b__stage-img,
  .fm-p2b__stage-btn:hover img {
    transform: none;
  }
}
`;

function Polishertwobearings() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[4].model); // KP-05 (1.50 HP) mid-series default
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
    return TABLE_DATA.filter((r) => r.remarks === activeFilter);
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
    if (activeFilter !== "all" && row.remarks !== activeFilter) {
      setActiveFilter(row.remarks);
    }
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextVisible =
      filterId === "all"
        ? TABLE_DATA
        : TABLE_DATA.filter((r) => r.remarks === filterId);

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
        title="BENCH POLISHER (Two Bearings, 3 & 1 Phase) | Krishna Enterprise Rajkot"
        description="FastMake BENCH POLISHER (Two Bearings, Three & Single Phase, 0.25 HP to 7.50 HP, 2800 RPM) manufactured by Krishna Enterprise in Rajkot, Gujarat."
        keywords="Bench Polisher, Buff Polisher Two Bearings, Three and Single Phase Polisher, FastMake Rajkot"
        path="/product/10"
        productSchema={{ name: "BENCH POLISHER" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-p2b">
        <div className="fm-p2b__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-p2b__topbar">
            <Link to="/Products" className="fm-p2b__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-p2b__series-code">FM-PL10 • KP-01 – KP-09 • ISO 9001:2015</span>
            <motion.span
              className="fm-p2b__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-p2b__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-p2b__eyebrow">Polishers &amp; Combos • Two Bearings • 3 &amp; 1 Phase</p>
              <h1 className="fm-p2b__title">
                BENCH
                <br />
                POLISHER<span className="fm-p2b__red">.</span>
              </h1>
            </div>

            <div className="fm-p2b__header-side">
              <p className="fm-p2b__lead">
                Nine two-bearing bench polishing machines from 0.25 HP to 7.50 HP
                at 2800 RPM across light and heavy duty builds, supporting both
                three-phase and single-phase supplies. Select any model below to
                inspect specs and request a direct quote from Rajkot.
              </p>
              <div className="fm-p2b__chips">
                <span className="fm-p2b__chip">0.25 – 7.50 HP</span>
                <span className="fm-p2b__chip">3 &amp; 1 Phase</span>
                <span className="fm-p2b__chip">Two Bearings</span>
                <span className="fm-p2b__chip">2800 RPM</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-p2b__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-p2b__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                ref={stageBtnRef}
                type="button"
                className="fm-p2b__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom BENCH POLISHER image"
              >
                <span className="fm-p2b__stage-badge">Two Bearings • 3 &amp; 1 Phase</span>
                <OptimizedImage
                  src={PolishertwobearingsImg}
                  width={800}
                  height={1200}
                  priority
                  className="fm-p2b__stage-img"
                  alt="BENCH POLISHER — Two Bearings Three & Single Phase"
                />
                <span className="fm-p2b__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-p2b__media-foot">
                <span className="fm-p2b__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-p2b__plate"
              aria-label="Selected bench polisher nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-p2b__plate-top">
                <span className="fm-p2b__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-p2b__copy-btn ${copyStatus !== "idle" ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copyLabel}
                </button>
              </div>

              <div className="fm-p2b__hp-grid" role="group" aria-label="Select bench polisher model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleNameplateSelect(row)}
                      className={`fm-p2b__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-p2b-model-pill"
                          className="fm-p2b__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-p2b__hp-txt">
                        <span className="fm-p2b__hp-code">{row.model}</span>
                        <span className="fm-p2b__hp-sub">{row.shortTag}</span>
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
                  <div className="fm-p2b__readout">
                    <p className="fm-p2b__model-big">
                      {selectedRow.model}
                      <span className="fm-p2b__red">.</span>
                    </p>
                    <span className="fm-p2b__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-p2b__np-grid" style={{ marginTop: "0.95rem" }}>
                    <div>
                      <span className="fm-p2b__np-lbl">Duty Rating</span>
                      <span className="fm-p2b__np-val">{selectedRow.remarks} Duty</span>
                    </div>
                    <div>
                      <span className="fm-p2b__np-lbl">Bearing Type</span>
                      <span className="fm-p2b__np-val">Two Bearings</span>
                    </div>
                    <div>
                      <span className="fm-p2b__np-lbl">Rated Speed</span>
                      <span className="fm-p2b__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-p2b__np-lbl">Electrical Supply</span>
                      <span className="fm-p2b__np-val">{selectedRow.phase} Phase</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-p2b__gauges" aria-label="Scale within KP series">
                <div className="fm-p2b__gauge-row">
                  <span className="fm-p2b__gauge-lbl">Output</span>
                  <div className="fm-p2b__gauge-track">
                    <motion.div
                      className="fm-p2b__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-p2b__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-p2b__gauge-row">
                  <span className="fm-p2b__gauge-lbl">Power</span>
                  <div className="fm-p2b__gauge-track">
                    <motion.div
                      className="fm-p2b__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-p2b__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-p2b__gauge-row">
                  <span className="fm-p2b__gauge-lbl">Duty</span>
                  <div className="fm-p2b__gauge-track">
                    <motion.div
                      className="fm-p2b__gauge-fill"
                      initial={false}
                      animate={{ width: selectedRow.remarks === "Heavy" ? "100%" : "58%" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-p2b__gauge-val">{selectedRow.remarks}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-p2b__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-p2b__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-p2b__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-p2b__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-p2b__matrix"
            aria-labelledby="fm-p2b-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-p2b__matrix-card">
              <div className="fm-p2b__matrix-head">
                <div>
                  <h2 id="fm-p2b-matrix-title" className="fm-p2b__h2">
                    Technical Specification Schedule<span className="fm-p2b__red">.</span>
                  </h2>
                  <p className="fm-p2b__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-p2b__filters" role="group" aria-label="Filter by duty rating">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFilterChange(f.id)}
                        className={`fm-p2b__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-p2b-filter-pill"
                            className="fm-p2b__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-p2b__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-p2b__table-scroll">
                <table className="fm-p2b__table">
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
                              className="fm-p2b__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-p2b__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>{row.rpm}</td>
                          <td>
                            <span
                              className={`fm-p2b__duty ${
                                row.remarks === "Heavy"
                                  ? "fm-p2b__duty--heavy"
                                  : "fm-p2b__duty--light"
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
                              className="fm-p2b__row-cta"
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
          <div className="fm-p2b__details">
            <motion.div
              className="fm-p2b__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-p2b__schematic-head">
                <h2 className="fm-p2b__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-p2b__schematic-note">Not to scale</span>
              </div>
              <Polisher2BearingSchematic row={selectedRow} />
              <div className="fm-p2b__schematic-foot">
                Need exact base bolt dimensions, spindle overhang, or buff wheel
                capacity for <strong>{selectedRow.model}</strong>? Contact our
                Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-p2b__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-p2b__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-p2b__note-num">{item.num}</span>
                  <h3 className="fm-p2b__note-title">{item.title}</h3>
                  <p className="fm-p2b__note-desc">{item.detail}</p>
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
            className="fm-p2b__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="BENCH POLISHER enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-p2b__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="fm-p2b__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={PolishertwobearingsImg}
                width={800}
                height={1200}
                alt="BENCH POLISHER — Two Bearings Three & Single Phase"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default Polishertwobearings;
