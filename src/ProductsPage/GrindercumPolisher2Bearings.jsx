import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import GrindercumPolisher2BearingsImg from "./productsImg/GRINDERS CUM POLISHERS (TWO BEARINGS).jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  { model: "KBG-01", hp: "0.25", hpNum: 0.25, kw: "0.18", kwNum: 0.18, phase: "3 & 1", rpm: "2800", wheel: '4" × 3/4"', wheelDia: 4, remarks: "Heavy", shortTag: "0.25 HP" },
  { model: "KBG-02", hp: "0.50", hpNum: 0.5, kw: "0.37", kwNum: 0.37, phase: "3 & 1", rpm: "2800", wheel: '6" × 3/4"', wheelDia: 6, remarks: "Heavy", shortTag: '0.5 HP • 6"' },
  { model: "KBG-03", hp: "0.50", hpNum: 0.5, kw: "0.37", kwNum: 0.37, phase: "3 & 1", rpm: "2800", wheel: '8" × 1"', wheelDia: 8, remarks: "Heavy", shortTag: '0.5 HP • 8"' },
  { model: "KBG-04", hp: "0.75", hpNum: 0.75, kw: "0.55", kwNum: 0.55, phase: "3 & 1", rpm: "2800", wheel: '8" × 1"', wheelDia: 8, remarks: "Heavy", shortTag: "0.75 HP" },
  { model: "KBG-05", hp: "1", hpNum: 1, kw: "0.75", kwNum: 0.75, phase: "3 & 1", rpm: "2800", wheel: '10" × 1"', wheelDia: 10, remarks: "Heavy", shortTag: "1 HP" },
  { model: "KBG-06", hp: "1.50", hpNum: 1.5, kw: "1.10", kwNum: 1.1, phase: "3 & 1", rpm: "2800", wheel: '10" × 1"', wheelDia: 10, remarks: "Heavy", shortTag: "1.5 HP" },
  { model: "KBG-07", hp: "2", hpNum: 2, kw: "1.50", kwNum: 1.5, phase: "3", rpm: "2800", wheel: '10" × 1"', wheelDia: 10, remarks: "Light", shortTag: "2 HP • L" },
  { model: "KBG-08", hp: "2", hpNum: 2, kw: "1.50", kwNum: 1.5, phase: "3", rpm: "2800", wheel: '12" × 1.5"', wheelDia: 12, remarks: "Heavy", shortTag: "2 HP • H" },
  { model: "KBG-09", hp: "3", hpNum: 3, kw: "2.20", kwNum: 2.2, phase: "3", rpm: "2800", wheel: '12" × 1.5"', wheelDia: 12, remarks: "Heavy", shortTag: "3 HP" },
];

const MAX_HP = 3;
const MAX_KW = 2.2;
const MAX_WHEEL = 12;

const FILTERS = [
  { id: "all", label: "All Models (9)" },
  { id: "3 & 1", label: "3 & 1 Phase (6)" },
  { id: "3", label: "3 Phase Only (3)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Dual-Function Bench Unit",
    detail:
      "Combines a guarded grinding wheel on one end and an extended buffing spindle on the other—saving floor space in fabrication and tool workshops.",
  },
  {
    num: "02",
    title: "100% Copper Winding",
    detail:
      "Available in both single-phase and three-phase configurations from 0.25 HP to 3 HP, wound with 100% copper for steady 2800 RPM operation.",
  },
  {
    num: "03",
    title: "Precision Two-Bearing Drive",
    detail:
      "Dynamically balanced rotor and two-bearing spindle assembly built and inspected at our Kotharia, Rajkot facility before dispatch.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for Grinders Cum Polishers (Two Bearings) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, ${row.phase} Phase, ${row.rpm} RPM, Wheel ${row.wheel}, ${row.remarks} Duty).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake ${row.model} | Grinders Cum Polishers (2 Bearings) | ${row.hp} HP (${row.kw} kW) | ${row.phase} Phase | ${row.rpm} RPM | Wheel ${row.wheel} | ${row.remarks} Duty`;
}

/* Interactive schematic showing Grinder (Left) + Polisher (Right) with Two-Bearing markers */
function GrinderPolisherSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-gp__schematic-svg"
      role="img"
      aria-label={`Grinder cum polisher schematic for ${row.model}, wheel size ${row.wheel}, ${row.rpm} RPM`}
    >
      <defs>
        <pattern id="fm-gp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-gp-grid)" />

      {/* Ground datum line */}
      <line x1="55" y1="178" x2="405" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Spindle centerline */}
      <line
        x1="58"
        y1="112"
        x2="388"
        y2="112"
        stroke="rgba(225,6,0,0.5)"
        strokeWidth="1"
        strokeDasharray="6 4"
      />

      {/* Top Dual-Duty Span Dimension */}
      <line x1="164" y1="24" x2="164" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="276" y1="24" x2="276" y2="96" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="164" y1="24" x2="276" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="164,24 171,20.5 171,27.5" fill="#0b0b0b" />
      <polygon points="276,24 269,20.5 269,27.5" fill="#0b0b0b" />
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
        2-BEARING DRIVE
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

      {/* Heavy Cast Base */}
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

      {/* Left Bearing Shield (Grinding Side) */}
      <path
        d="M166 86 H148 L138 98 V126 L148 138 H166 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Right Extended Bearing Housing (Polishing Side) */}
      <path
        d="M274 86 H292 L310 98 V126 L292 138 H274 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* 2 Bearing Position Markers */}
      {[155, 285].map((cx) => (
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

      {/* Left Spindle + Guarded Grinding Wheel */}
      <rect x="114" y="106" width="24" height="12" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.4" />
      <rect
        x="86"
        y="68"
        width="30"
        height="88"
        rx="6"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <rect
        x="92"
        y="76"
        width="18"
        height="72"
        rx="2"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <line x1="101" y1="76" x2="101" y2="148" stroke="rgba(11,11,11,0.16)" strokeWidth="1" />

      {/* Right Tapered Polishing Spindle + Cotton Buff Wheel */}
      <polygon
        points="310,106 346,109 346,115 310,118"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.4"
      />
      <rect
        x="334"
        y="78"
        width="22"
        height="68"
        rx="8"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[88, 98, 108, 118, 128, 138].map((y) => (
        <line
          key={y}
          x1="337"
          y1={y}
          x2="353"
          y2={y}
          stroke="rgba(11,11,11,0.2)"
          strokeWidth="1"
        />
      ))}

      {/* Side Labels */}
      <text
        x="101"
        y="60"
        textAnchor="middle"
        fill="rgba(11,11,11,0.52)"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        GRINDER
      </text>
      <text
        x="345"
        y="60"
        textAnchor="middle"
        fill="rgba(11,11,11,0.52)"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        POLISHER
      </text>

      {/* Wheel Size Dimension Callout (Right Side) */}
      <line x1="360" y1="78" x2="382" y2="78" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="360" y1="146" x2="382" y2="146" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="377" y1="78" x2="377" y2="146" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="377,78 374,85 380,85" fill="#e10600" />
      <polygon points="377,146 374,139 380,139" fill="#e10600" />
      <text
        x="387"
        y="108"
        fill="rgba(11,11,11,0.52)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        WHEEL
      </text>
      <text
        x="387"
        y="122"
        fill="#0b0b0b"
        fontSize="11"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.wheel}
      </text>

      {/* Bottom Annotated Model Strip */}
      <text
        x="86"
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
        x="364"
        y="202"
        textAnchor="end"
        fill="rgba(11,11,11,0.55)"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.04em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.rpm} RPM • {row.phase} Ph
      </text>
    </svg>
  );
}

const STYLES = `
.fm-gp {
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
.fm-gp *, .fm-gp *::before, .fm-gp *::after { box-sizing: border-box; }
.fm-gp ::selection { background: var(--red); color: #ffffff; }
:where(.fm-gp a) { color: inherit; text-decoration: none; }
:where(.fm-gp button) { font: inherit; color: inherit; }
.fm-gp a:focus-visible,
.fm-gp button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-gp__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-gp__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-gp__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-gp__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-gp__back {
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
.fm-gp__back:hover { color: var(--red); }
.fm-gp__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-gp__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-gp__eyebrow {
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
.fm-gp__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-gp__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  color: var(--ink);
}
.fm-gp__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-gp__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-gp__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-gp__chip {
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
.fm-gp__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-gp__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-gp__stage-btn {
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
.fm-gp__stage-img,
.fm-gp__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-gp__stage-btn:hover .fm-gp__stage-img,
.fm-gp__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-gp__stage-badge {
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
.fm-gp__zoom-pill {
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
.fm-gp__media-foot {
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
.fm-gp__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-gp__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-gp__plate {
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
.fm-gp__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-gp__plate > * {
  position: relative;
  z-index: 1;
}

.fm-gp__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-gp__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-gp__copy-btn {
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
.fm-gp__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-gp__copy-btn.is-copied,
.fm-gp__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed 3x3 Model Selector Switch Bay */
.fm-gp__hp-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.28rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-gp__hp-pill {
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
.fm-gp__hp-pill:hover,
.fm-gp__hp-pill.is-active,
.fm-gp__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-gp__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-gp__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.08rem;
  line-height: 1.15;
}
.fm-gp__hp-code {
  font-size: 0.72rem;
  font-weight: 700;
}
.fm-gp__hp-sub {
  font-size: 0.58rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-gp__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.95rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-gp__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 3rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-gp__kw-big {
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
.fm-gp__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.95rem 1.25rem;
}
.fm-gp__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-gp__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-gp__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-gp__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-gp__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-gp__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-gp__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-gp__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-gp__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-gp__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-gp a.fm-gp__btn-primary {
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
.fm-gp__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-gp a.fm-gp__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-gp a.fm-gp__btn-primary:hover .fm-gp__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-gp a.fm-gp__btn-secondary {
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
.fm-gp a.fm-gp__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-gp__matrix {
  margin-top: 3.5rem;
}
.fm-gp__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-gp__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-gp__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-gp__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-gp__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-gp__filter-btn {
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
.fm-gp__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-gp__filter-btn.is-active,
.fm-gp__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-gp__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-gp__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-gp__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-gp__table {
  width: 100%;
  min-width: 740px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-gp__table thead th {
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
.fm-gp__table thead th:last-child {
  text-align: right;
}
.fm-gp__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-gp__table tbody tr:last-child { border-bottom: 0; }
.fm-gp__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-gp__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-gp__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-gp__table tbody td:last-child {
  text-align: right;
}

.fm-gp__row-btn {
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
.fm-gp__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-gp__table tbody tr.is-selected .fm-gp__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-gp__spec-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-gp__duty {
  display: inline-block;
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.fm-gp__duty--heavy {
  background: var(--ink);
  color: #ffffff;
}
.fm-gp__duty--light {
  background: var(--subtle);
  color: var(--muted);
  border: 1px solid var(--border);
}
.fm-gp a.fm-gp__row-cta {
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
.fm-gp a.fm-gp__row-cta:hover,
.fm-gp__table tbody tr.is-selected a.fm-gp__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-gp__table tbody tr.is-selected a.fm-gp__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-gp__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-gp__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-gp__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-gp__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-gp__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-gp__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-gp__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-gp__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-gp__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-gp__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-gp__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-gp__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-gp__lightbox {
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
.fm-gp__lightbox-box {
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
.fm-gp__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-gp__lightbox-close {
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
.fm-gp__lightbox-close:hover { background: var(--red); }

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-gp__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-gp__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-gp__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-gp__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-gp__plate { padding: 2rem; }
  .fm-gp__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-gp__stage-img,
  .fm-gp__stage-btn img,
  .fm-gp a.fm-gp__btn-primary,
  .fm-gp__btn-ico {
    transition: none;
  }
  .fm-gp a.fm-gp__btn-primary:hover,
  .fm-gp__stage-btn:hover .fm-gp__stage-img,
  .fm-gp__stage-btn:hover img {
    transform: none;
  }
}
`;

function GrindercumPolisher2Bearings() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[4].model); // KBG-05 (1 HP) mid-series default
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
    return TABLE_DATA.filter((r) => r.phase === activeFilter);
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
        title="Grinders Cum Polishers (Two Bearings) | Krishna Enterprise Rajkot"
        description="FastMake Grinders Cum Polishers (Two Bearings) (0.25 HP to 3 HP, Three & Single Phase, 2800 RPM) manufactured by Krishna Enterprise in Rajkot, Gujarat."
        keywords="Grinders Cum Polishers Two Bearings, FastMake Polisher Grinder, Krishna Enterprise Rajkot"
        path="/product/14"
        productSchema={{ name: "Grinders Cum Polishers (Two Bearings)" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-gp">
        <div className="fm-gp__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-gp__topbar">
            <Link to="/Products" className="fm-gp__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-gp__series-code">KBG-01 – KBG-09 • ISO 9001:2015</span>
            <motion.span
              className="fm-gp__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-gp__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-gp__eyebrow">Polishers &amp; Combos • Two Bearings</p>
              <h1 className="fm-gp__title">
                Grinders Cum Polishers
                <br />
                (Two Bearings)<span className="fm-gp__red">.</span>
              </h1>
            </div>

            <div className="fm-gp__header-side">
              <p className="fm-gp__lead">
                Nine dual-duty bench models from 0.25 HP to 3 HP at 2800 RPM,
                covering 4" to 12" wheels across three-phase and single-phase
                supplies. Select any model below to request a direct quote.
              </p>
              <div className="fm-gp__chips">
                <span className="fm-gp__chip">0.25 – 3 HP</span>
                <span className="fm-gp__chip">3 &amp; 1 Phase</span>
                <span className="fm-gp__chip">2800 RPM</span>
                <span className="fm-gp__chip">4" – 12" Wheels</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-gp__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-gp__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                type="button"
                className="fm-gp__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom Grinders Cum Polishers (Two Bearings) image"
              >
                <span className="fm-gp__stage-badge">Two Bearings • Dual Duty</span>
                <OptimizedImage
                  src={GrindercumPolisher2BearingsImg}
                  width={1200}
                  height={800}
                  priority
                  className="fm-gp__stage-img"
                  alt="Grinders Cum Polishers (Two Bearings)"
                />
                <span className="fm-gp__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-gp__media-foot">
                <span className="fm-gp__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-gp__plate"
              aria-label="Selected grinder cum polisher nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-gp__plate-top">
                <span className="fm-gp__plate-lbl">Machine Nameplate • Select Model</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-gp__copy-btn ${copied ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copied ? "Copied Spec ✓" : "Copy Spec"}
                </button>
              </div>

              <div className="fm-gp__hp-grid" role="group" aria-label="Select grinder cum polisher model">
                {TABLE_DATA.map((row) => {
                  const active = row.model === selectedRow.model;
                  return (
                    <button
                      key={row.model}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCode(row.model)}
                      className={`fm-gp__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-gp-model-pill"
                          className="fm-gp__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-gp__hp-txt">
                        <span className="fm-gp__hp-code">{row.model}</span>
                        <span className="fm-gp__hp-sub">{row.shortTag}</span>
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
                  <div className="fm-gp__readout">
                    <p className="fm-gp__model-big">
                      {selectedRow.model}
                      <span className="fm-gp__red">.</span>
                    </p>
                    <span className="fm-gp__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-gp__np-grid" style={{ marginTop: "0.95rem" }}>
                    <div>
                      <span className="fm-gp__np-lbl">Wheel Size</span>
                      <span className="fm-gp__np-val">{selectedRow.wheel}</span>
                    </div>
                    <div>
                      <span className="fm-gp__np-lbl">Duty Rating</span>
                      <span className="fm-gp__np-val">{selectedRow.remarks} Duty</span>
                    </div>
                    <div>
                      <span className="fm-gp__np-lbl">Rated Speed</span>
                      <span className="fm-gp__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-gp__np-lbl">Electrical Supply</span>
                      <span className="fm-gp__np-val">{selectedRow.phase} Phase</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-gp__gauges" aria-label="Scale within KBG series">
                <div className="fm-gp__gauge-row">
                  <span className="fm-gp__gauge-lbl">Output</span>
                  <div className="fm-gp__gauge-track">
                    <motion.div
                      className="fm-gp__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-gp__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-gp__gauge-row">
                  <span className="fm-gp__gauge-lbl">Power</span>
                  <div className="fm-gp__gauge-track">
                    <motion.div
                      className="fm-gp__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.kwNum / MAX_KW) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-gp__gauge-val">{selectedRow.kw} kW</span>
                </div>
                <div className="fm-gp__gauge-row">
                  <span className="fm-gp__gauge-lbl">Wheel</span>
                  <div className="fm-gp__gauge-track">
                    <motion.div
                      className="fm-gp__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.wheelDia / MAX_WHEEL) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-gp__gauge-val">{selectedRow.wheel}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-gp__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-gp__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP)
                  </span>
                  <span className="fm-gp__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-gp__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-gp__matrix"
            aria-labelledby="fm-gp-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-gp__matrix-card">
              <div className="fm-gp__matrix-head">
                <div>
                  <h2 id="fm-gp-matrix-title" className="fm-gp__h2">
                    Technical Specification Schedule<span className="fm-gp__red">.</span>
                  </h2>
                  <p className="fm-gp__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-gp__filters" role="group" aria-label="Filter by phase">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveFilter(f.id)}
                        className={`fm-gp__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-gp-filter-pill"
                            className="fm-gp__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-gp__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-gp__table-scroll">
                <table className="fm-gp__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>Power (HP)</th>
                      <th>kW</th>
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
                              className="fm-gp__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.model);
                              }}
                            >
                              <span className="fm-gp__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>{row.rpm}</td>
                          <td>
                            <span className="fm-gp__spec-tag">{row.wheel}</span>
                          </td>
                          <td>
                            <span
                              className={`fm-gp__duty ${
                                row.remarks === "Heavy"
                                  ? "fm-gp__duty--heavy"
                                  : "fm-gp__duty--light"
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
                              className="fm-gp__row-cta"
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
          <div className="fm-gp__details">
            <motion.div
              className="fm-gp__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-gp__schematic-head">
                <h2 className="fm-gp__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-gp__schematic-note">Not to scale</span>
              </div>
              <GrinderPolisherSchematic row={selectedRow} />
              <div className="fm-gp__schematic-foot">
                Need exact base bolt dimensions, spindle overhang, or pedestal
                options for <strong>{selectedRow.model}</strong>? Contact our
                Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-gp__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-gp__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-gp__note-num">{item.num}</span>
                  <h3 className="fm-gp__note-title">{item.title}</h3>
                  <p className="fm-gp__note-desc">{item.detail}</p>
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
            className="fm-gp__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Grinders Cum Polishers (Two Bearings) enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-gp__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="fm-gp__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={GrindercumPolisher2BearingsImg}
                width={1200}
                height={800}
                alt="Grinders Cum Polishers (Two Bearings)"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default GrindercumPolisher2Bearings;
