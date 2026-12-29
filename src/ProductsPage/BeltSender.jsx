import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import BeltSenderImg from "./productsImg/BELT SANDER MACHINE.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const TABLE_DATA = [
  {
    model: "4 Inch Model",
    code: "FM-BS04",
    beltSize: '4" × 48"',
    beltWidth: 4,
    discDia: '8"',
    tableTilt: "45°",
    motorHp: "0.75 HP",
    rpm: "1440",
    shortTag: '4" × 48" Belt',
  },
  {
    model: "6 Inch Model",
    code: "FM-BS06",
    beltSize: '6" × 48"',
    beltWidth: 6,
    discDia: '8"',
    tableTilt: "45°",
    motorHp: "0.75 HP",
    rpm: "1440",
    shortTag: '6" × 48" Belt',
  },
];

const MAX_BELT_WIDTH = 6;

const FILTERS = [
  { id: "all", label: "All Models (2)" },
  { id: "4", label: "4 Inch Model (1)" },
  { id: "6", label: "6 Inch Model (1)" },
];

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "Combo Belt & 8\" Disc Station",
    detail:
      "Pairs a 48-inch sanding belt (4\" or 6\" wide) with an 8\" side sanding disc for fast deburring, beveling, and flat surface finishing.",
  },
  {
    num: "02",
    title: "45° Tilting Work Table",
    detail:
      "Precision cast work table tilts up to 45° for repeatable mitered edges, chamfers, and angled grinding on metal or wood.",
  },
  {
    num: "03",
    title: "0.75 HP • 1440 RPM Drive",
    detail:
      "Low-vibration 1440 RPM copper-wound motor built and tested in-house at our Kotharia, Rajkot facility before dispatch.",
  },
];

function buildWhatsAppUrl(row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for Belt Sander Machine — ${row.model} (Belt ${row.beltSize}, Disc ${row.discDia}, Table Tilt ${row.tableTilt}, Motor ${row.motorHp} / ${row.rpm} RPM).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(row) {
  return `FastMake Belt Sander Machine (${row.model}) | Belt ${row.beltSize} | Disc ${row.discDia} | Table Tilt ${row.tableTilt} | Motor ${row.motorHp} (${row.rpm} RPM)`;
}

/* Interactive schematic showing Belt Sander + 8" Disc + 45° Tilting Table */
function BeltSanderSchematic({ row }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-bs__schematic-svg"
      role="img"
      aria-label={`Belt sander schematic for ${row.model}, belt size ${row.beltSize}, disc ${row.discDia}, table tilt ${row.tableTilt}`}
    >
      <defs>
        <pattern id="fm-bs-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-bs-grid)" />

      {/* Ground datum line */}
      <line x1="50" y1="178" x2="410" y2="178" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />

      {/* Top Belt Size Dimension */}
      <line x1="78" y1="24" x2="78" y2="74" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="274" y1="24" x2="274" y2="74" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      <line x1="78" y1="24" x2="274" y2="24" stroke="#0b0b0b" strokeWidth="1.2" />
      <polygon points="78,24 85,20.5 85,27.5" fill="#0b0b0b" />
      <polygon points="274,24 267,20.5 267,27.5" fill="#0b0b0b" />
      <rect x="116" y="12" width="120" height="23" rx="11.5" fill="#0b0b0b" />
      <text
        x="176"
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

      {/* Sanding Belt Platen & Bed */}
      <rect
        x="96"
        y="80"
        width="160"
        height="32"
        rx="3"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      <line x1="104" y1="96" x2="248" y2="96" stroke="rgba(11,11,11,0.16)" strokeWidth="1.2" />

      {/* Left Idler Roller & Right Drive Drum */}
      <circle cx="96" cy="96" r="18" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
      <circle cx="96" cy="96" r="6" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.3" />
      <circle cx="256" cy="96" r="18" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
      <circle cx="256" cy="96" r="6" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.3" />

      {/* Red Dashed Sanding Belt Loop */}
      <rect
        x="78"
        y="78"
        width="196"
        height="36"
        rx="18"
        fill="none"
        stroke="#e10600"
        strokeWidth="1.6"
        strokeDasharray="5 3"
      />

      {/* Base Frame & Motor Housing Underneath */}
      <rect
        x="118"
        y="124"
        width="116"
        height="40"
        rx="3"
        fill="#ffffff"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />
      {[134, 144, 154].map((y) => (
        <line
          key={y}
          x1="128"
          y1={y}
          x2="224"
          y2={y}
          stroke="rgba(11,11,11,0.16)"
          strokeWidth="1.2"
        />
      ))}
      <path
        d="M104 164 H254 L262 178 H96 Z"
        fill="#ededeb"
        stroke="#0b0b0b"
        strokeWidth="1.5"
      />

      {/* Side 8" Sanding Disc Assembly */}
      <circle cx="322" cy="108" r="34" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
      <circle cx="322" cy="108" r="26" fill="none" stroke="rgba(11,11,11,0.16)" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="322" cy="108" r="6" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.3" />

      {/* 45° Tilting Work Table */}
      <line x1="292" y1="138" x2="362" y2="138" stroke="#0b0b0b" strokeWidth="4" strokeLinecap="round" />
      <line x1="322" y1="138" x2="352" y2="162" stroke="#e10600" strokeWidth="1.4" strokeDasharray="4 2.5" />
      <path
        d="M342 138 A20 20 0 0 1 337 150"
        fill="none"
        stroke="#e10600"
        strokeWidth="1.3"
      />
      <text
        x="358"
        y="156"
        fill="#e10600"
        fontSize="9"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.tableTilt} TILT
      </text>

      {/* Disc Diameter Callout (Right Side) */}
      <line x1="358" y1="74" x2="384" y2="74" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="358" y1="142" x2="384" y2="142" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="379" y1="74" x2="379" y2="142" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="379,74 376,81 382,81" fill="#e10600" />
      <polygon points="379,142 376,135 382,135" fill="#e10600" />
      <text
        x="389"
        y="104"
        fill="rgba(11,11,11,0.52)"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="0.08em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        DISC Ø
      </text>
      <text
        x="389"
        y="118"
        fill="#0b0b0b"
        fontSize="12"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.discDia}
      </text>

      {/* Bottom Annotated Model Strip */}
      <text
        x="78"
        y="202"
        fill="#0b0b0b"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="0.04em"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {row.model} • {row.beltSize} Belt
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
        {row.motorHp} • {row.rpm} RPM
      </text>
    </svg>
  );
}

const STYLES = `
.fm-bs {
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
.fm-bs *, .fm-bs *::before, .fm-bs *::after { box-sizing: border-box; }
.fm-bs ::selection { background: var(--red); color: #ffffff; }
:where(.fm-bs a) { color: inherit; text-decoration: none; }
:where(.fm-bs button) { font: inherit; color: inherit; }
.fm-bs a:focus-visible,
.fm-bs button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-bs__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-bs__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-bs__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-bs__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-bs__back {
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
.fm-bs__back:hover { color: var(--red); }
.fm-bs__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-bs__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-bs__eyebrow {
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
.fm-bs__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-bs__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  color: var(--ink);
}
.fm-bs__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-bs__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-bs__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-bs__chip {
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
.fm-bs__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-bs__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-bs__stage-btn {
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
.fm-bs__stage-img,
.fm-bs__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-bs__stage-btn:hover .fm-bs__stage-img,
.fm-bs__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-bs__stage-badge {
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
.fm-bs__zoom-pill {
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
.fm-bs__media-foot {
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
.fm-bs__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-bs__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-bs__plate {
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
.fm-bs__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-bs__plate > * {
  position: relative;
  z-index: 1;
}

.fm-bs__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-bs__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-bs__copy-btn {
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
.fm-bs__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-bs__copy-btn.is-copied,
.fm-bs__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Recessed Model Selector Switch Bay */
.fm-bs__hp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.35rem;
  padding: 0.3rem;
  border-radius: 13px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-bs__hp-pill {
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
.fm-bs__hp-pill:hover,
.fm-bs__hp-pill.is-active,
.fm-bs__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-bs__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 9px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-bs__hp-txt {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.12rem;
  line-height: 1.15;
}
.fm-bs__hp-code {
  font-size: 0.78rem;
  font-weight: 700;
}
.fm-bs__hp-sub {
  font-size: 0.64rem;
  font-weight: 600;
  opacity: 0.65;
}

/* Selected Rating Readout */
.fm-bs__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-bs__model-big {
  margin: 0;
  font-size: clamp(1.9rem, 3.2vw, 2.65rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-bs__kw-big {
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
.fm-bs__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
}
.fm-bs__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-bs__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-bs__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-bs__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-bs__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 4.4rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-bs__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-bs__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-bs__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-bs__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-bs__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.2rem;
}
.fm-bs a.fm-bs__btn-primary {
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
.fm-bs__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-bs a.fm-bs__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-bs a.fm-bs__btn-primary:hover .fm-bs__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-bs a.fm-bs__btn-secondary {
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
.fm-bs a.fm-bs__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-bs__matrix {
  margin-top: 3.5rem;
}
.fm-bs__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-bs__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-bs__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-bs__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-bs__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-bs__filter-btn {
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
.fm-bs__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-bs__filter-btn.is-active,
.fm-bs__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-bs__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-bs__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-bs__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-bs__table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-bs__table thead th {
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
.fm-bs__table thead th:last-child {
  text-align: right;
}
.fm-bs__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-bs__table tbody tr:last-child { border-bottom: 0; }
.fm-bs__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-bs__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-bs__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-bs__table tbody td:last-child {
  text-align: right;
}

.fm-bs__row-btn {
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
.fm-bs__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-bs__table tbody tr.is-selected .fm-bs__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-bs__spec-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-bs a.fm-bs__row-cta {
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
.fm-bs a.fm-bs__row-cta:hover,
.fm-bs__table tbody tr.is-selected a.fm-bs__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-bs__table tbody tr.is-selected a.fm-bs__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-bs__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-bs__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-bs__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-bs__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-bs__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-bs__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-bs__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-bs__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-bs__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-bs__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-bs__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-bs__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-bs__lightbox {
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
.fm-bs__lightbox-box {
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
.fm-bs__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-bs__lightbox-close {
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
.fm-bs__lightbox-close:hover { background: var(--red); }

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-bs__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-bs__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-bs__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-bs__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-bs__plate { padding: 2rem; }
  .fm-bs__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-bs__stage-img,
  .fm-bs__stage-btn img,
  .fm-bs a.fm-bs__btn-primary,
  .fm-bs__btn-ico {
    transition: none;
  }
  .fm-bs a.fm-bs__btn-primary:hover,
  .fm-bs__stage-btn:hover .fm-bs__stage-img,
  .fm-bs__stage-btn:hover img {
    transform: none;
  }
}
`;

function BeltSender() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [selectedCode, setSelectedCode] = useState(TABLE_DATA[0].code);
  const [activeFilter, setActiveFilter] = useState("all");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const selectedRow = useMemo(
    () => TABLE_DATA.find((r) => r.code === selectedCode) ?? TABLE_DATA[0],
    [selectedCode]
  );

  const visibleRows = useMemo(() => {
    if (activeFilter === "all") return TABLE_DATA;
    return TABLE_DATA.filter((r) => String(r.beltWidth) === activeFilter);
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
        title="Belt Sander Machine (4 Inch & 6 Inch) | Krishna Enterprise Rajkot"
        description="FastMake Belt Sander Machine (4x48 and 6x48 inch sanding belt, 8 inch disc, 1440 RPM) manufactured by Krishna Enterprise, Rajkot."
        keywords="Belt Sander Machine, FastMake Belt Sander, Krishna Enterprise Rajkot"
        path="/product/6"
        productSchema={{ name: "Belt Sander Machine" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-bs">
        <div className="fm-bs__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-bs__topbar">
            <Link to="/Products" className="fm-bs__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-bs__series-code">FM-BS04 – FM-BS06 • ISO 9001:2015</span>
            <motion.span
              className="fm-bs__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-bs__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-bs__eyebrow">Belt Grinders • Belt &amp; Disc Sander</p>
              <h1 className="fm-bs__title">
                Belt Sander Machine
                <br />
                (4" &amp; 6" Models)<span className="fm-bs__red">.</span>
              </h1>
            </div>

            <div className="fm-bs__header-side">
              <p className="fm-bs__lead">
                Precision 4" × 48" and 6" × 48" belt sanders paired with an 8"
                sanding disc, 45° tilting table, and 0.75 HP (1440 RPM) electric
                motor. Select a model below to request a direct quote from Rajkot.
              </p>
              <div className="fm-bs__chips">
                <span className="fm-bs__chip">4" &amp; 6" × 48" Belt</span>
                <span className="fm-bs__chip">8" Sanding Disc</span>
                <span className="fm-bs__chip">45° Tilt Table</span>
                <span className="fm-bs__chip">0.75 HP • 1440 RPM</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + NAMEPLATE CONFIGURATOR ================= */}
          <div className="fm-bs__hero">
            {/* Left: 3:2 Landscape Studio Stage */}
            <motion.div
              className="fm-bs__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                type="button"
                className="fm-bs__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom Belt Sander Machine image"
              >
                <span className="fm-bs__stage-badge">Belt &amp; 8" Disc</span>
                <OptimizedImage
                  src={BeltSenderImg}
                  width={1200}
                  height={800}
                  priority
                  className="fm-bs__stage-img"
                  alt="Belt Sander Machine"
                />
                <span className="fm-bs__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-bs__media-foot">
                <span className="fm-bs__media-status">FastMake • Rajkot</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-bs__plate"
              aria-label="Selected belt sander nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-bs__plate-top">
                <span className="fm-bs__plate-lbl">Machine Nameplate • Select Size</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-bs__copy-btn ${copied ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copied ? "Copied Spec ✓" : "Copy Spec"}
                </button>
              </div>

              <div className="fm-bs__hp-grid" role="group" aria-label="Select belt sander model">
                {TABLE_DATA.map((row) => {
                  const active = row.code === selectedRow.code;
                  return (
                    <button
                      key={row.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCode(row.code)}
                      className={`fm-bs__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-bs-model-pill"
                          className="fm-bs__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-bs__hp-txt">
                        <span className="fm-bs__hp-code">{row.model}</span>
                        <span className="fm-bs__hp-sub">{row.shortTag}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedRow.code}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="fm-bs__readout">
                    <p className="fm-bs__model-big">
                      {selectedRow.model}
                      <span className="fm-bs__red">.</span>
                    </p>
                    <span className="fm-bs__kw-big">
                      {selectedRow.motorHp} / {selectedRow.rpm} RPM
                    </span>
                  </div>

                  <div className="fm-bs__np-grid" style={{ marginTop: "1rem" }}>
                    <div>
                      <span className="fm-bs__np-lbl">Sanding Belt Size</span>
                      <span className="fm-bs__np-val">{selectedRow.beltSize}</span>
                    </div>
                    <div>
                      <span className="fm-bs__np-lbl">Sanding Disc Dia.</span>
                      <span className="fm-bs__np-val">{selectedRow.discDia}</span>
                    </div>
                    <div>
                      <span className="fm-bs__np-lbl">Table Tilt</span>
                      <span className="fm-bs__np-val">{selectedRow.tableTilt}</span>
                    </div>
                    <div>
                      <span className="fm-bs__np-lbl">Electric Motor</span>
                      <span className="fm-bs__np-val">
                        {selectedRow.motorHp} • {selectedRow.rpm} RPM
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-bs__gauges" aria-label="Scale within Belt Sander series">
                <div className="fm-bs__gauge-row">
                  <span className="fm-bs__gauge-lbl">Belt Width</span>
                  <div className="fm-bs__gauge-track">
                    <motion.div
                      className="fm-bs__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.beltWidth / MAX_BELT_WIDTH) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-bs__gauge-val">{selectedRow.beltSize}</span>
                </div>
                <div className="fm-bs__gauge-row">
                  <span className="fm-bs__gauge-lbl">Disc Dia.</span>
                  <div className="fm-bs__gauge-track">
                    <motion.div
                      className="fm-bs__gauge-fill"
                      initial={false}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-bs__gauge-val">{selectedRow.discDia}</span>
                </div>
                <div className="fm-bs__gauge-row">
                  <span className="fm-bs__gauge-lbl">Table Tilt</span>
                  <div className="fm-bs__gauge-track">
                    <motion.div
                      className="fm-bs__gauge-fill"
                      initial={false}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-bs__gauge-val">{selectedRow.tableTilt}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-bs__plate-actions">
                <a
                  href={buildWhatsAppUrl(selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-bs__btn-primary"
                >
                  <span>Quote {selectedRow.model}</span>
                  <span className="fm-bs__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-bs__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-bs__matrix"
            aria-labelledby="fm-bs-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-bs__matrix-card">
              <div className="fm-bs__matrix-head">
                <div>
                  <h2 id="fm-bs-matrix-title" className="fm-bs__h2">
                    Technical Specification Schedule<span className="fm-bs__red">.</span>
                  </h2>
                  <p className="fm-bs__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-bs__filters" role="group" aria-label="Filter by belt width">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveFilter(f.id)}
                        className={`fm-bs__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-bs-filter-pill"
                            className="fm-bs__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-bs__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-bs__table-scroll">
                <table className="fm-bs__table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Sanding Belt Size</th>
                      <th>Sanding Disc Dia.</th>
                      <th>Tilting of Table</th>
                      <th>Ele. Motor (1440 RPM)</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row) => {
                      const isSelected = row.code === selectedRow.code;
                      return (
                        <tr
                          key={row.code}
                          className={isSelected ? "is-selected" : ""}
                          onClick={() => setSelectedCode(row.code)}
                        >
                          <td>
                            <button
                              type="button"
                              className="fm-bs__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCode(row.code);
                              }}
                            >
                              <span className="fm-bs__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>
                            <span className="fm-bs__spec-tag">{row.beltSize}</span>
                          </td>
                          <td>{row.discDia}</td>
                          <td>{row.tableTilt}</td>
                          <td>{row.motorHp}</td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-bs__row-cta"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`Get WhatsApp quote for ${row.model}`}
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
          <div className="fm-bs__details">
            <motion.div
              className="fm-bs__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-bs__schematic-head">
                <h2 className="fm-bs__schematic-title">
                  Reference Schematic • {selectedRow.model}
                </h2>
                <span className="fm-bs__schematic-note">Not to scale</span>
              </div>
              <BeltSanderSchematic row={selectedRow} />
              <div className="fm-bs__schematic-foot">
                Need exact base dimensions, belt grit options, or single/three-phase
                motor configurations for the <strong>{selectedRow.model}</strong>?
                Contact our Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-bs__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-bs__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-bs__note-num">{item.num}</span>
                  <h3 className="fm-bs__note-title">{item.title}</h3>
                  <p className="fm-bs__note-desc">{item.detail}</p>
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
            className="fm-bs__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Belt Sander Machine enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-bs__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="fm-bs__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={BeltSenderImg}
                width={1200}
                height={800}
                alt="Belt Sander Machine"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default BeltSender;
