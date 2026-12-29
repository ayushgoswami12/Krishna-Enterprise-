// src/ProductsPage/AcElectricMotor.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "../HomePage/Navbar";
import ContactCopy from "../HomePage/ContactCopy";
import SEO from "../components/SEO";
import OptimizedImage from "../components/OptimizedImage";
import EclassthreeImg from "./productsImg/E (class) Three Phase , 415 V, 50 Hz, Induction Motors.jpg";
import AclassthreeImg from "./productsImg/A (CLASS) Three Phase.jpg";
import FlangeMountingImg from "./productsImg/Three Phase , 415 V, 50 Hz, Flange MountingInduction Motors.jpg";

const EASE = [0.22, 1, 0.36, 1];
const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";

const PATH_TO_SERIES = {
  "/product/3": "eclass",
  "/product/4": "aclass",
  "/product/7": "flange",
};

const SERIES_TO_PATH = {
  eclass: "/product/3",
  aclass: "/product/4",
  flange: "/product/7",
};

const SERIES_CONFIG = {
  eclass: {
    id: "eclass",
    label: "E-Class",
    fullName: "E-Class Foot Mount",
    badge: "E-Class • 415 V",
    mounting: "Foot Mount",
    image: EclassthreeImg,
    alt: "AC Electric Motor — E-Class Three Phase 415V 50Hz",
    hasMultiRpm: false,
    rows: [
      { id: "e-KM-01", model: "KM-01", hp: "0.50", hpNum: 0.5, kw: "0.37", phase: "3", framesize: "71 M", frameNum: 71, shaftdia: "16 mm", shaftNum: 16, rpm: "1440", range: "compact" },
      { id: "e-KM-02", model: "KM-02", hp: "1", hpNum: 1, kw: "0.75", phase: "3", framesize: "80 L", frameNum: 80, shaftdia: "19 mm", shaftNum: 19, rpm: "1440", range: "compact" },
      { id: "e-KM-03", model: "KM-03", hp: "2", hpNum: 2, kw: "1.5", phase: "3", framesize: "90 L", frameNum: 90, shaftdia: "24 mm", shaftNum: 24, rpm: "1440", range: "compact" },
      { id: "e-KM-04", model: "KM-04", hp: "3", hpNum: 3, kw: "2.2", phase: "3", framesize: "100 L", frameNum: 100, shaftdia: "28 mm", shaftNum: 28, rpm: "1440", range: "mid" },
      { id: "e-KM-05", model: "KM-05", hp: "5", hpNum: 5, kw: "3.7", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "1440", range: "mid" },
      { id: "e-KM-06", model: "KM-06", hp: "7.5", hpNum: 7.5, kw: "5.5", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440", range: "heavy" },
      { id: "e-KM-07", model: "KM-07", hp: "10", hpNum: 10, kw: "7.5", phase: "3", framesize: "132 L", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440", range: "heavy" },
    ],
  },
  aclass: {
    id: "aclass",
    label: "A-Class",
    fullName: "A-Class Foot Mount",
    badge: "A-Class • 415 V",
    mounting: "Foot Mount",
    image: AclassthreeImg,
    alt: "AC Electric Motor — A-Class Three Phase",
    hasMultiRpm: false,
    rows: [
      { id: "a-KM-01", model: "KM-01", hp: "0.5", hpNum: 0.5, kw: "0.37", phase: "3", framesize: "71 M", frameNum: 71, shaftdia: "16 mm", shaftNum: 16, rpm: "1440", range: "compact" },
      { id: "a-KM-02", model: "KM-02", hp: "1", hpNum: 1, kw: "0.75", phase: "3", framesize: "80 L", frameNum: 80, shaftdia: "19 mm", shaftNum: 19, rpm: "1440", range: "compact" },
      { id: "a-KM-03", model: "KM-03", hp: "2", hpNum: 2, kw: "1.5", phase: "3", framesize: "90 L", frameNum: 90, shaftdia: "24 mm", shaftNum: 24, rpm: "1440", range: "compact" },
      { id: "a-KM-04", model: "KM-04", hp: "3", hpNum: 3, kw: "2.2", phase: "3", framesize: "100 L", frameNum: 100, shaftdia: "28 mm", shaftNum: 28, rpm: "1440", range: "mid" },
      { id: "a-KM-05", model: "KM-05", hp: "5", hpNum: 5, kw: "3.7", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "1440", range: "mid" },
      { id: "a-KM-06", model: "KM-06", hp: "7.5", hpNum: 7.5, kw: "5.5", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440", range: "heavy" },
      { id: "a-KM-07", model: "KM-07", hp: "10", hpNum: 10, kw: "7.5", phase: "3", framesize: "132 L", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440", range: "heavy" },
    ],
  },
  flange: {
    id: "flange",
    label: "Flange Mount",
    fullName: "A-Class Flange Mount",
    badge: "Flange Mount • 415 V",
    mounting: "Flange Mount",
    image: FlangeMountingImg,
    alt: "AC Electric Motor — Flange Mounting Three Phase 415V 50Hz",
    hasMultiRpm: true,
    rows: [
      // 1440 RPM
      { id: "f-1440-KM-01", model: "KM-01", hp: "0.5", hpNum: 0.5, kw: "0.37", phase: "3", framesize: "71 M", frameNum: 71, shaftdia: "16 mm", shaftNum: 16, rpm: "1440" },
      { id: "f-1440-KM-02", model: "KM-02", hp: "1", hpNum: 1, kw: "0.75", phase: "3", framesize: "80 L", frameNum: 80, shaftdia: "19 mm", shaftNum: 19, rpm: "1440" },
      { id: "f-1440-KM-03", model: "KM-03", hp: "2", hpNum: 2, kw: "1.5", phase: "3", framesize: "90 L", frameNum: 90, shaftdia: "24 mm", shaftNum: 24, rpm: "1440" },
      { id: "f-1440-KM-04", model: "KM-04", hp: "3", hpNum: 3, kw: "2.2", phase: "3", framesize: "100 L", frameNum: 100, shaftdia: "28 mm", shaftNum: 28, rpm: "1440" },
      { id: "f-1440-KM-05", model: "KM-05", hp: "5", hpNum: 5, kw: "3.7", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "1440" },
      { id: "f-1440-KM-06", model: "KM-06", hp: "7.5", hpNum: 7.5, kw: "5.5", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440" },
      { id: "f-1440-KM-07", model: "KM-07", hp: "10", hpNum: 10, kw: "7.5", phase: "3", framesize: "132 L", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "1440" },
      // 2800 RPM
      { id: "f-2800-KM-01", model: "KM-01", hp: "0.5", hpNum: 0.5, kw: "0.37", phase: "3", framesize: "71 M", frameNum: 71, shaftdia: "16 mm", shaftNum: 16, rpm: "2800" },
      { id: "f-2800-KM-02", model: "KM-02", hp: "1", hpNum: 1, kw: "0.75", phase: "3", framesize: "80 M", frameNum: 80, shaftdia: "19 mm", shaftNum: 19, rpm: "2800" },
      { id: "f-2800-KM-03", model: "KM-03", hp: "2", hpNum: 2, kw: "1.5", phase: "3", framesize: "90 L", frameNum: 90, shaftdia: "24 mm", shaftNum: 24, rpm: "2800" },
      { id: "f-2800-KM-04", model: "KM-04", hp: "3", hpNum: 3, kw: "2.2", phase: "3", framesize: "100 L", frameNum: 100, shaftdia: "28 mm", shaftNum: 28, rpm: "2800" },
      { id: "f-2800-KM-05", model: "KM-05", hp: "5", hpNum: 5, kw: "3.7", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "2800" },
      { id: "f-2800-KM-06", model: "KM-06", hp: "7.5", hpNum: 7.5, kw: "5.5", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "2800" },
      { id: "f-2800-KM-07", model: "KM-07", hp: "10", hpNum: 10, kw: "7.5", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "2800" },
      // 960 RPM
      { id: "f-960-KM-01", model: "KM-01", hp: "0.37", hpNum: 0.37, kw: "0.18", phase: "3", framesize: "80 M", frameNum: 80, shaftdia: "19 mm", shaftNum: 19, rpm: "960" },
      { id: "f-960-KM-02", model: "KM-02", hp: "0.75", hpNum: 0.75, kw: "0.37", phase: "3", framesize: "90 M", frameNum: 90, shaftdia: "22 mm", shaftNum: 22, rpm: "960" },
      { id: "f-960-KM-03", model: "KM-03", hp: "1.1", hpNum: 1.1, kw: "0.75", phase: "3", framesize: "100 M", frameNum: 100, shaftdia: "24 mm", shaftNum: 24, rpm: "960" },
      { id: "f-960-KM-04", model: "KM-04", hp: "1.5", hpNum: 1.5, kw: "1.1", phase: "3", framesize: "100 L", frameNum: 100, shaftdia: "24 mm", shaftNum: 24, rpm: "960" },
      { id: "f-960-KM-05", model: "KM-05", hp: "2.2", hpNum: 2.2, kw: "1.5", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "960" },
      { id: "f-960-KM-06", model: "KM-06", hp: "3.7", hpNum: 3.7, kw: "2.2", phase: "3", framesize: "132 M", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "960" },
      { id: "f-960-KM-07", model: "KM-07", hp: "5.5", hpNum: 5.5, kw: "3.7", phase: "3", framesize: "132 L", frameNum: 132, shaftdia: "38 mm", shaftNum: 38, rpm: "960" },
      { id: "f-960-KM-08", model: "KM-08", hp: "7.5", hpNum: 7.5, kw: "3.7", phase: "3", framesize: "160 M", frameNum: 160, shaftdia: "42 mm", shaftNum: 42, rpm: "960" },
      // 720 RPM
      { id: "f-720-KM-01", model: "KM-01", hp: "0.5", hpNum: 0.5, kw: "0.37", phase: "3", framesize: "90 M", frameNum: 90, shaftdia: "22 mm", shaftNum: 22, rpm: "720" },
      { id: "f-720-KM-02", model: "KM-02", hp: "1", hpNum: 1, kw: "0.75", phase: "3", framesize: "100 M", frameNum: 100, shaftdia: "24 mm", shaftNum: 24, rpm: "720" },
      { id: "f-720-KM-03", model: "KM-03", hp: "2", hpNum: 2, kw: "1.5", phase: "3", framesize: "112 L", frameNum: 112, shaftdia: "28 mm", shaftNum: 28, rpm: "720" },
    ],
  },
};

const SERIES_LIST = [SERIES_CONFIG.eclass, SERIES_CONFIG.aclass, SERIES_CONFIG.flange];
const RPM_OPTIONS = ["1440", "2800", "960", "720"];

const FOOT_FILTERS = [
  { id: "all", label: "All Models (7)" },
  { id: "compact", label: "0.5 – 2 HP (3)" },
  { id: "mid", label: "3 – 5 HP (2)" },
  { id: "heavy", label: "7.5 – 10 HP (2)" },
];

const FLANGE_FILTERS = [
  { id: "1440", label: "1440 RPM (7)" },
  { id: "2800", label: "2800 RPM (7)" },
  { id: "960", label: "960 RPM (8)" },
  { id: "720", label: "720 RPM (3)" },
  { id: "all", label: "All (25)" },
];

const MAX_HP = 10;
const MAX_FRAME = 160;
const MAX_SHAFT = 42;

const ENGINEERING_NOTES = [
  {
    num: "01",
    title: "E-Class, A-Class & Flange Mount",
    detail:
      "Three complete three-phase 415 V, 50 Hz motor lines covering foot-mounted and B5 flange-mounted industrial drives.",
  },
  {
    num: "02",
    title: "100% Copper Winding",
    detail:
      "High-conductivity copper-wound stator coils engineered for steady torque delivery and dependable thermal performance.",
  },
  {
    num: "03",
    title: "Built & Tested in Rajkot",
    detail:
      "Manufactured under ISO 9001:2015 processes at Kotharia Industrial Area with direct dispatch support across India.",
  },
];

function getSeriesForPath(pathname) {
  return PATH_TO_SERIES[pathname] ?? "eclass";
}

function getDefaultRowForSeries(seriesId) {
  const series = SERIES_CONFIG[seriesId] ?? SERIES_CONFIG.eclass;
  return series.rows[3] ?? series.rows[0];
}

function findClosestByHp(rows, targetHpNum) {
  const exact = rows.find((r) => r.hpNum === targetHpNum);
  if (exact) return exact;
  return rows.reduce((best, r) =>
    Math.abs(r.hpNum - targetHpNum) < Math.abs(best.hpNum - targetHpNum) ? r : best
  );
}

function buildWhatsAppUrl(series, row) {
  const text = `Hello Krishna Enterprise (FastMake), I would like pricing and availability for AC ELECTRIC MOTOR (${series.fullName}, 415V 50Hz) — Model ${row.model} (${row.hp} HP / ${row.kw} kW, ${row.rpm} RPM, Frame ${row.framesize}, Shaft ${row.shaftdia}).`;
  return `https://wa.me/919106243213?text=${encodeURIComponent(text)}`;
}

function buildSpecLine(series, row) {
  return `FastMake ${row.model} | AC ELECTRIC MOTOR (${series.fullName}, 415V 50Hz) | ${row.hp} HP (${row.kw} kW) | ${row.rpm} RPM | Frame ${row.framesize} | Shaft ${row.shaftdia}`;
}

/* Interactive technical schematic: switches automatically between Foot Mount & Flange Mount */
function MotorSchematic({ row, isFlange }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="fm-ac__schematic-svg"
      role="img"
      aria-label={`AC Electric Motor schematic for ${row.model}, frame ${row.framesize}, shaft diameter ${row.shaftdia}`}
    >
      <defs>
        <pattern id="fm-ac-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(11,11,11,0.05)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="460" height="220" fill="url(#fm-ac-grid)" />

      {/* Ground datum line (foot mount only) */}
      {!isFlange && (
        <line x1="60" y1="179" x2="385" y2="179" stroke="rgba(11,11,11,0.22)" strokeWidth="1" />
      )}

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

      {isFlange ? (
        <>
          {/* Drive-End Neck + B5 Flange Plate */}
          <path d="M275 74 H292 V156 H275 Z" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
          <rect x="292" y="48" width="14" height="134" rx="2" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
          <rect x="306" y="80" width="7" height="70" rx="1" fill="#f6f6f4" stroke="#0b0b0b" strokeWidth="1.4" />
          <rect x="292" y="56" width="14" height="6" fill="rgba(225,6,0,0.22)" stroke="#e10600" strokeWidth="0.9" />
          <rect x="292" y="168" width="14" height="6" fill="rgba(225,6,0,0.22)" stroke="#e10600" strokeWidth="0.9" />
          {/* Output Shaft */}
          <rect x="313" y="106" width="50" height="18" rx="1.5" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.5" />
          <rect x="321" y="108.5" width="34" height="4" rx="1" fill="rgba(225,6,0,0.25)" stroke="#e10600" strokeWidth="0.9" />
        </>
      ) : (
        <>
          {/* Drive-End Shield & Bearing Boss */}
          <path d="M275 72 H289 L297 82 V148 L289 158 H275 Z" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
          <rect x="297" y="94" width="14" height="42" rx="2" fill="#f6f6f4" stroke="#0b0b0b" strokeWidth="1.5" />
          {/* Output Shaft */}
          <rect x="311" y="106" width="52" height="18" rx="1.5" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.5" />
          <rect x="319" y="108.5" width="36" height="4" rx="1" fill="rgba(225,6,0,0.25)" stroke="#e10600" strokeWidth="0.9" />
          {/* Mounting Feet */}
          <rect x="128" y="165" width="32" height="14" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
          <rect x="230" y="165" width="32" height="14" fill="#ededeb" stroke="#0b0b0b" strokeWidth="1.5" />
        </>
      )}

      {/* Shaft Diameter Callout */}
      <line x1="366" y1="106" x2="383" y2="106" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="366" y1="124" x2="383" y2="124" stroke="rgba(11,11,11,0.3)" strokeWidth="1" />
      <line x1="378" y1="100" x2="378" y2="130" stroke="#e10600" strokeWidth="1.3" />
      <polygon points="378,106 375,100 381,100" fill="#e10600" />
      <polygon points="378,124 375,130 381,130" fill="#e10600" />
      <text
        x="388"
        y="112"
        fill="rgba(11,11,11,0.52)"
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
        {row.rpm} RPM • {isFlange ? "Flange Mount" : "Foot Mount"}
      </text>
    </svg>
  );
}

const STYLES = `
.fm-ac,
.fm-ac__lightbox {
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

.fm-ac {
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
.fm-ac *, .fm-ac *::before, .fm-ac *::after { box-sizing: border-box; }
.fm-ac ::selection { background: var(--red); color: #ffffff; }
:where(.fm-ac a) { color: inherit; text-decoration: none; }
:where(.fm-ac button) { font: inherit; color: inherit; }
.fm-ac a:focus-visible,
.fm-ac button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-ac__wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 2rem 1.25rem 5rem;
}

.fm-ac__red { color: var(--red); }

/* ============ TOP BAR ============ */
.fm-ac__topbar {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1rem;
  margin-bottom: 2.25rem;
}
.fm-ac__topbar-rule {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--border);
  transform-origin: left;
}
.fm-ac__back {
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
.fm-ac__back:hover { color: var(--red); }
.fm-ac__series-code {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--soft);
}

/* ============ FULL-WIDTH EDITORIAL HEADER ============ */
.fm-ac__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
  margin-bottom: 2.5rem;
}
.fm-ac__eyebrow {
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
.fm-ac__eyebrow::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}
.fm-ac__title {
  margin: 0;
  font-size: clamp(2.15rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 0.99;
  letter-spacing: -0.052em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-ac__header-side {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}
.fm-ac__lead {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.66;
  color: var(--muted);
  max-width: 30rem;
}
.fm-ac__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.fm-ac__chip {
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
.fm-ac__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

/* Left: Landscape 3:2 Studio Stage */
.fm-ac__media-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.24);
}
.fm-ac__stage-btn {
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
.fm-ac__stage-img,
.fm-ac__stage-btn img {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: contrast(1.06) brightness(1.03);
  transition: transform 0.55s var(--ease);
}
.fm-ac__stage-btn:hover .fm-ac__stage-img,
.fm-ac__stage-btn:hover img {
  transform: scale(1.045);
}
.fm-ac__stage-badge {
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
.fm-ac__zoom-pill {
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
.fm-ac__media-foot {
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
.fm-ac__media-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--ink);
}
.fm-ac__media-status::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Right: Industrial White & Red Nameplate Configurator (Black-Only Typography) */
.fm-ac__plate {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.15rem;
  padding: 1.6rem;
  border-radius: 26px;
  background: #ffffff;
  color: #0b0b0b;
  border: 1px solid rgba(11, 11, 11, 0.12);
  box-shadow: 0 28px 60px -36px rgba(11, 11, 11, 0.22);
  overflow: hidden;
}
.fm-ac__plate::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--red);
}
.fm-ac__plate > * {
  position: relative;
  z-index: 1;
}

.fm-ac__plate-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.fm-ac__plate-lbl {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-ac__copy-btn {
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
.fm-ac__copy-btn:hover {
  background: #ffffff;
  border-color: #0b0b0b;
  color: #0b0b0b;
}
.fm-ac__copy-btn.is-copied,
.fm-ac__copy-btn.is-copied:hover {
  background: #fff2f2;
  border-color: var(--red);
  color: #0b0b0b;
}

/* Series Switcher (E-Class / A-Class / Flange Mount) */
.fm-ac__series-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.28rem;
  padding: 0.28rem;
  border-radius: 12px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-ac__series-pill {
  position: relative;
  cursor: pointer;
  padding: 0.48rem 0.25rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-size: 0.74rem;
  font-weight: 700;
  transition: color 0.2s var(--ease);
}
.fm-ac__series-pill:hover,
.fm-ac__series-pill.is-active {
  color: #0b0b0b;
}
.fm-ac__series-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 8px;
  background: #ffffff;
  border: 1.5px solid #0b0b0b;
}
.fm-ac__series-txt {
  position: relative;
  z-index: 1;
}

/* RPM Switcher (Flange Mount only) */
.fm-ac__rpm-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.26rem;
  padding: 0.26rem;
  border-radius: 11px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-ac__rpm-pill {
  position: relative;
  cursor: pointer;
  padding: 0.38rem 0.2rem;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: color 0.2s var(--ease);
}
.fm-ac__rpm-pill:hover,
.fm-ac__rpm-pill.is-active {
  color: #0b0b0b;
}
.fm-ac__rpm-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 7px;
  background: #ffffff;
  border: 1px solid rgba(11, 11, 11, 0.25);
}
.fm-ac__rpm-txt {
  position: relative;
  z-index: 1;
}

/* Recessed HP Selector Switch Bay */
.fm-ac__hp-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.28rem;
  padding: 0.28rem;
  border-radius: 12px;
  background: #f4f3ef;
  border: 1px solid rgba(11, 11, 11, 0.08);
}
.fm-ac__hp-pill {
  position: relative;
  cursor: pointer;
  padding: 0.45rem 0.2rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(11, 11, 11, 0.62);
  font-size: 0.74rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: color 0.2s var(--ease);
}
.fm-ac__hp-pill:hover,
.fm-ac__hp-pill.is-active,
.fm-ac__hp-pill.is-active:hover {
  color: #0b0b0b;
}
.fm-ac__hp-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 8px;
  background: #ffffff;
  border: 1.5px solid var(--red);
  box-shadow: 0 4px 12px -6px rgba(11, 11, 11, 0.24);
}
.fm-ac__hp-txt {
  position: relative;
  z-index: 1;
}

/* Selected Rating Readout */
.fm-ac__readout {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.9rem 0;
  border-top: 1px solid rgba(11, 11, 11, 0.1);
  border-bottom: 1px solid rgba(11, 11, 11, 0.1);
}
.fm-ac__model-big {
  margin: 0;
  font-size: clamp(2.1rem, 3.6vw, 2.9rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.05em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}
.fm-ac__kw-big {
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
.fm-ac__np-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem 1.25rem;
}
.fm-ac__np-grid > div {
  padding-left: 0.75rem;
  border-left: 2px solid rgba(11, 11, 11, 0.12);
}
.fm-ac__np-lbl {
  display: block;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.52);
}
.fm-ac__np-val {
  display: block;
  margin-top: 0.22rem;
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Recessed Proportional Gauge Tray */
.fm-ac__gauges {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  border-radius: 14px;
  background: #f6f6f4;
  border: 1px solid rgba(11, 11, 11, 0.09);
}
.fm-ac__gauge-row {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 3.8rem;
  align-items: center;
  gap: 0.65rem;
}
.fm-ac__gauge-lbl {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(11, 11, 11, 0.56);
}
.fm-ac__gauge-track {
  height: 5px;
  border-radius: 999px;
  background: rgba(11, 11, 11, 0.11);
  overflow: hidden;
}
.fm-ac__gauge-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--red);
}
.fm-ac__gauge-val {
  text-align: right;
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #0b0b0b;
}

/* Nameplate Action Buttons */
.fm-ac__plate-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  padding-top: 0.15rem;
}
.fm-ac a.fm-ac__btn-primary {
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
.fm-ac__btn-ico {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--red);
  color: #ffffff;
  transition: transform 0.3s var(--ease), background 0.25s var(--ease);
}
.fm-ac a.fm-ac__btn-primary:hover {
  background: #fff4f4;
  border-color: var(--red-dark);
  color: #0b0b0b;
  transform: translateY(-2px);
}
.fm-ac a.fm-ac__btn-primary:hover .fm-ac__btn-ico {
  background: var(--red-dark);
  transform: translate(2px, -2px);
}
.fm-ac a.fm-ac__btn-secondary {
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
.fm-ac a.fm-ac__btn-secondary:hover {
  border-color: #0b0b0b;
  background: #ffffff;
  color: #0b0b0b;
}

/* ============ FULL-WIDTH SPECIFICATION MATRIX ============ */
.fm-ac__matrix {
  margin-top: 3.5rem;
}
.fm-ac__matrix-card {
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 20px 44px -32px rgba(11, 11, 11, 0.18);
}
.fm-ac__matrix-head {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  padding: 1.5rem 1.35rem;
  border-bottom: 1px solid var(--border);
}
.fm-ac__h2 {
  margin: 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.fm-ac__matrix-sub {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--soft);
}
.fm-ac__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.fm-ac__filter-btn {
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
.fm-ac__filter-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink);
}
.fm-ac__filter-btn.is-active,
.fm-ac__filter-btn.is-active:hover {
  border-color: transparent;
  color: #ffffff;
}
.fm-ac__filter-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 999px;
  background: var(--ink);
}
.fm-ac__filter-txt {
  position: relative;
  z-index: 1;
}

.fm-ac__table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.fm-ac__table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.fm-ac__table thead th {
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
.fm-ac__table thead th:last-child {
  text-align: right;
}
.fm-ac__table tbody tr {
  cursor: pointer;
  border-bottom: 1px solid rgba(11, 11, 11, 0.065);
  transition: background 0.2s var(--ease);
}
.fm-ac__table tbody tr:last-child { border-bottom: 0; }
.fm-ac__table tbody tr:hover { background: rgba(11, 11, 11, 0.025); }
.fm-ac__table tbody tr.is-selected {
  background: rgba(225, 6, 0, 0.045);
}
.fm-ac__table tbody td {
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  color: var(--ink);
  white-space: nowrap;
}
.fm-ac__table tbody td:last-child {
  text-align: right;
}

.fm-ac__row-btn {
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
.fm-ac__radio {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1.5px solid rgba(11, 11, 11, 0.3);
  transition: border-color 0.2s, background 0.2s;
}
.fm-ac__table tbody tr.is-selected .fm-ac__radio {
  border-color: var(--red);
  background: var(--red);
  box-shadow: inset 0 0 0 2px #ffffff;
}
.fm-ac__frame-tag {
  display: inline-block;
  padding: 0.24rem 0.62rem;
  border-radius: 6px;
  background: var(--subtle);
  border: 1px solid var(--border);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ink);
}
.fm-ac a.fm-ac__row-cta {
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
.fm-ac a.fm-ac__row-cta:hover,
.fm-ac__table tbody tr.is-selected a.fm-ac__row-cta {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-ac__table tbody tr.is-selected a.fm-ac__row-cta:hover {
  background: var(--red);
  border-color: var(--red);
}

/* ============ SCHEMATIC + ENGINEERING BAND ============ */
.fm-ac__details {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
}
.fm-ac__schematic-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 26px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-ac__schematic-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 1.25rem 1.4rem;
  border-bottom: 1px solid var(--border);
}
.fm-ac__schematic-title {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink);
}
.fm-ac__schematic-note {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--soft);
}
.fm-ac__schematic-svg {
  display: block;
  width: 100%;
  height: auto;
}
.fm-ac__schematic-foot {
  padding: 0.9rem 1.4rem;
  border-top: 1px solid var(--border);
  background: var(--subtle);
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--muted);
}

.fm-ac__notes {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
.fm-ac__note-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.fm-ac__note-num {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--red);
}
.fm-ac__note-title {
  margin: 0.7rem 0 0;
  font-size: 1.12rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.fm-ac__note-desc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.62;
  color: var(--muted);
}

/* ============ LIGHTBOX ============ */
.fm-ac__lightbox {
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
.fm-ac__lightbox-box {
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
.fm-ac__lightbox-box img {
  max-width: 100%;
  max-height: 76vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.fm-ac__lightbox-close {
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
.fm-ac__lightbox-close:hover { background: var(--red); }
.fm-ac__lightbox-close:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 640px) {
  .fm-ac__hp-grid { grid-template-columns: repeat(var(--hp-cols, 8), minmax(0, 1fr)); }
  .fm-ac__matrix-head {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 1.65rem 1.75rem;
  }
}

@media (min-width: 1024px) {
  .fm-ac__wrap { padding: 3rem 3rem 6.5rem; }
  .fm-ac__header {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
  }
  .fm-ac__hero {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: 1.75rem;
  }
  .fm-ac__plate { padding: 2rem; }
  .fm-ac__details {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: 1.75rem;
    margin-top: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-ac__stage-img,
  .fm-ac__stage-btn img,
  .fm-ac a.fm-ac__btn-primary,
  .fm-ac__btn-ico {
    transition: none;
  }
  .fm-ac a.fm-ac__btn-primary:hover,
  .fm-ac__stage-btn:hover .fm-ac__stage-img,
  .fm-ac__stage-btn:hover img {
    transform: none;
  }
}
`;

function ACElectricMotor() {
  const location = useLocation();
  const reduce = useReducedMotion();

  const initialSeriesId = getSeriesForPath(location.pathname);
  const [seriesId, setSeriesId] = useState(initialSeriesId);
  const [selectedId, setSelectedId] = useState(() => getDefaultRowForSeries(initialSeriesId).id);
  const [activeFilter, setActiveFilter] = useState(() =>
    initialSeriesId === "flange" ? "1440" : "all"
  );
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("idle");

  const copyTimerRef = useRef(null);
  const stageBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const wasZoomOpenRef = useRef(false);

  const activeSeries = SERIES_CONFIG[seriesId] ?? SERIES_CONFIG.eclass;
  const isFlange = activeSeries.id === "flange";

  const selectedRow = useMemo(
    () => activeSeries.rows.find((r) => r.id === selectedId) ?? activeSeries.rows[0],
    [activeSeries, selectedId]
  );

  const nameplateHpRows = useMemo(() => {
    if (!activeSeries.hasMultiRpm) return activeSeries.rows;
    return activeSeries.rows.filter((r) => r.rpm === selectedRow.rpm);
  }, [activeSeries, selectedRow.rpm]);

  const currentFilters = isFlange ? FLANGE_FILTERS : FOOT_FILTERS;

  const visibleRows = useMemo(() => {
    if (activeFilter === "all") return activeSeries.rows;
    if (isFlange) return activeSeries.rows.filter((r) => r.rpm === activeFilter);
    return activeSeries.rows.filter((r) => r.range === activeFilter);
  }, [activeSeries, activeFilter, isFlange]);

  useEffect(() => {
    const nextSeriesId = getSeriesForPath(location.pathname);
    setSeriesId(nextSeriesId);
    setSelectedId(getDefaultRowForSeries(nextSeriesId).id);
    setActiveFilter(nextSeriesId === "flange" ? "1440" : "all");
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setCopyStatus("idle");
  }, [seriesId, selectedRow.id]);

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

  const handleSeriesChange = (nextId) => {
    const nextSeries = SERIES_CONFIG[nextId];
    const candidateRows = nextSeries.hasMultiRpm
      ? nextSeries.rows.filter((r) => r.rpm === selectedRow.rpm)
      : nextSeries.rows;
    const pool = candidateRows.length > 0 ? candidateRows : nextSeries.rows;
    const match = findClosestByHp(pool, selectedRow.hpNum);

    setSeriesId(nextId);
    setSelectedId(match.id);
    setActiveFilter(nextId === "flange" ? match.rpm : "all");
  };

  const handleRpmSwitch = (rpm) => {
    const rpmRows = activeSeries.rows.filter((r) => r.rpm === rpm);
    if (rpmRows.length > 0) {
      const match = findClosestByHp(rpmRows, selectedRow.hpNum);
      setSelectedId(match.id);
    }
    if (activeFilter !== "all" && activeFilter !== rpm) {
      setActiveFilter(rpm);
    }
  };

  const handleNameplateSelect = (row) => {
    setSelectedId(row.id);
    if (activeFilter !== "all") {
      if (isFlange && row.rpm !== activeFilter) {
        setActiveFilter(row.rpm);
      } else if (!isFlange && row.range !== activeFilter) {
        setActiveFilter(row.range);
      }
    }
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextVisible =
      filterId === "all"
        ? activeSeries.rows
        : isFlange
        ? activeSeries.rows.filter((r) => r.rpm === filterId)
        : activeSeries.rows.filter((r) => r.range === filterId);

    if (nextVisible.length > 0 && !nextVisible.some((r) => r.id === selectedRow.id)) {
      setSelectedId(nextVisible[0].id);
    }
  };

  const handleCopySpec = async () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(buildSpecLine(activeSeries, selectedRow));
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
        title="AC ELECTRIC MOTOR (E-Class, A-Class & Flange Mount) | Krishna Enterprise Rajkot"
        description="FastMake Three Phase 415V 50Hz AC Electric Motors in E-Class, A-Class, and Flange Mounting configurations (0.37 HP to 10 HP, 720–2800 RPM) manufactured in Rajkot."
        keywords="AC Electric Motor, E Class Induction Motor, A Class Motor, Flange Mounting Motor, Three Phase 415V Motor, FastMake Rajkot"
        path={SERIES_TO_PATH[seriesId] ?? "/product/3"}
        productSchema={{ name: "AC ELECTRIC MOTOR" }}
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-ac">
        <div className="fm-ac__wrap">
          {/* ================= TOP BAR ================= */}
          <div className="fm-ac__topbar">
            <Link to="/Products" className="fm-ac__back">
              <span aria-hidden="true">←</span>
              <span>Back to catalogue</span>
            </Link>
            <span className="fm-ac__series-code">FM-EM • E-CLASS / A-CLASS / FLANGE • ISO 9001:2015</span>
            <motion.span
              className="fm-ac__topbar-rule"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
            />
          </div>

          {/* ================= EDITORIAL HEADER ================= */}
          <motion.div
            className="fm-ac__header"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div>
              <p className="fm-ac__eyebrow">Electric Motors • 415 V, 50 Hz • Three Phase</p>
              <h1 className="fm-ac__title">
                AC ELECTRIC
                <br />
                MOTOR<span className="fm-ac__red">.</span>
              </h1>
            </div>

            <div className="fm-ac__header-side">
              <p className="fm-ac__lead">
                Complete three-phase induction motor range in E-Class, A-Class,
                and Flange Mounting builds from 0.37 HP to 10 HP. Switch series
                below to compare frame sizes, shaft diameters, and request a
                direct quote from Rajkot.
              </p>
              <div className="fm-ac__chips">
                <span className="fm-ac__chip">0.37 – 10 HP</span>
                <span className="fm-ac__chip">415 V • 50 Hz</span>
                <span className="fm-ac__chip">720 – 2800 RPM</span>
                <span className="fm-ac__chip">71 M – 160 M</span>
              </div>
            </div>
          </motion.div>

          {/* ================= HERO: STAGE + UNIFIED NAMEPLATE ================= */}
          <div className="fm-ac__hero">
            {/* Left: Dynamic Studio Stage */}
            <motion.div
              className="fm-ac__media-card"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            >
              <button
                ref={stageBtnRef}
                type="button"
                className="fm-ac__stage-btn"
                onClick={() => setZoomOpen(true)}
                aria-label={`Zoom ${activeSeries.alt}`}
              >
                <span className="fm-ac__stage-badge">{activeSeries.badge}</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeSeries.id}
                    initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <OptimizedImage
                      src={activeSeries.image}
                      width={1200}
                      height={800}
                      priority
                      className="fm-ac__stage-img"
                      alt={activeSeries.alt}
                    />
                  </motion.span>
                </AnimatePresence>
                <span className="fm-ac__zoom-pill">Inspect photo ↗</span>
              </button>
              <div className="fm-ac__media-foot">
                <span className="fm-ac__media-status">FastMake • {activeSeries.fullName}</span>
                <span>100% Copper Winding</span>
              </div>
            </motion.div>

            {/* Right: Industrial White & Red Nameplate Configurator */}
            <motion.aside
              className="fm-ac__plate"
              aria-label="AC Electric Motor nameplate configurator"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: EASE }}
            >
              <div className="fm-ac__plate-top">
                <span className="fm-ac__plate-lbl">Motor Nameplate • Series &amp; HP</span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className={`fm-ac__copy-btn ${copyStatus !== "idle" ? "is-copied" : ""}`}
                  aria-live="polite"
                >
                  {copyLabel}
                </button>
              </div>

              {/* 1) Series Selector: E-Class / A-Class / Flange Mount */}
              <div className="fm-ac__series-grid" role="group" aria-label="Select motor series">
                {SERIES_LIST.map((s) => {
                  const active = s.id === seriesId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSeriesChange(s.id)}
                      className={`fm-ac__series-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-ac-series-pill"
                          className="fm-ac__series-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-ac__series-txt">{s.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 2) RPM Selector (shown for Flange Mount) */}
              {isFlange && (
                <div className="fm-ac__rpm-grid" role="group" aria-label="Select motor RPM">
                  {RPM_OPTIONS.map((rpm) => {
                    const active = selectedRow.rpm === rpm;
                    return (
                      <button
                        key={rpm}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleRpmSwitch(rpm)}
                        className={`fm-ac__rpm-pill ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-ac-rpm-pill"
                            className="fm-ac__rpm-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-ac__rpm-txt">{rpm} RPM</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 3) HP Selector */}
              <div
                className="fm-ac__hp-grid"
                role="group"
                aria-label="Select horsepower"
                style={{ "--hp-cols": nameplateHpRows.length }}
              >
                {nameplateHpRows.map((row) => {
                  const active = row.id === selectedRow.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleNameplateSelect(row)}
                      className={`fm-ac__hp-pill ${active ? "is-active" : ""}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="fm-ac-hp-pill"
                          className="fm-ac__hp-bg"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="fm-ac__hp-txt">{row.hp}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedRow.id}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="fm-ac__readout">
                    <p className="fm-ac__model-big">
                      {selectedRow.model}
                      <span className="fm-ac__red">.</span>
                    </p>
                    <span className="fm-ac__kw-big">
                      {selectedRow.hp} HP / {selectedRow.kw} kW
                    </span>
                  </div>

                  <div className="fm-ac__np-grid" style={{ marginTop: "0.9rem" }}>
                    <div>
                      <span className="fm-ac__np-lbl">Frame Size</span>
                      <span className="fm-ac__np-val">{selectedRow.framesize}</span>
                    </div>
                    <div>
                      <span className="fm-ac__np-lbl">Shaft Diameter</span>
                      <span className="fm-ac__np-val">{selectedRow.shaftdia}</span>
                    </div>
                    <div>
                      <span className="fm-ac__np-lbl">Rated Speed</span>
                      <span className="fm-ac__np-val">{selectedRow.rpm} RPM</span>
                    </div>
                    <div>
                      <span className="fm-ac__np-lbl">Configuration</span>
                      <span className="fm-ac__np-val">{activeSeries.label} • 415 V</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Proportional Range Indicators */}
              <div className="fm-ac__gauges" aria-label="Scale within AC Electric Motor series">
                <div className="fm-ac__gauge-row">
                  <span className="fm-ac__gauge-lbl">Output</span>
                  <div className="fm-ac__gauge-track">
                    <motion.div
                      className="fm-ac__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.hpNum / MAX_HP) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-ac__gauge-val">{selectedRow.hp} HP</span>
                </div>
                <div className="fm-ac__gauge-row">
                  <span className="fm-ac__gauge-lbl">Frame</span>
                  <div className="fm-ac__gauge-track">
                    <motion.div
                      className="fm-ac__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.frameNum / MAX_FRAME) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-ac__gauge-val">{selectedRow.framesize}</span>
                </div>
                <div className="fm-ac__gauge-row">
                  <span className="fm-ac__gauge-lbl">Shaft Ø</span>
                  <div className="fm-ac__gauge-track">
                    <motion.div
                      className="fm-ac__gauge-fill"
                      initial={false}
                      animate={{ width: `${(selectedRow.shaftNum / MAX_SHAFT) * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  </div>
                  <span className="fm-ac__gauge-val">{selectedRow.shaftdia}</span>
                </div>
              </div>

              {/* Dynamic Quote CTAs */}
              <div className="fm-ac__plate-actions">
                <a
                  href={buildWhatsAppUrl(activeSeries, selectedRow)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-ac__btn-primary"
                >
                  <span>
                    Quote {selectedRow.model} ({selectedRow.hp} HP • {activeSeries.label})
                  </span>
                  <span className="fm-ac__btn-ico" aria-hidden="true">↗</span>
                </a>
                <a href={`tel:${PHONE_1}`} className="fm-ac__btn-secondary">
                  Call {PHONE_1_DISPLAY}
                </a>
              </div>
            </motion.aside>
          </div>

          {/* ================= FULL-WIDTH COMPARISON MATRIX ================= */}
          <motion.section
            className="fm-ac__matrix"
            aria-labelledby="fm-ac-matrix-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="fm-ac__matrix-card">
              <div className="fm-ac__matrix-head">
                <div>
                  <h2 id="fm-ac-matrix-title" className="fm-ac__h2">
                    {activeSeries.fullName} Schedule<span className="fm-ac__red">.</span>
                  </h2>
                  <p className="fm-ac__matrix-sub">
                    Click any model row to load its nameplate &amp; schematic above
                  </p>
                </div>

                <div className="fm-ac__filters" role="group" aria-label="Filter motor table">
                  {currentFilters.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleFilterChange(f.id)}
                        className={`fm-ac__filter-btn ${active ? "is-active" : ""}`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fm-ac-filter-pill"
                            className="fm-ac__filter-bg"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="fm-ac__filter-txt">{f.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="fm-ac__table-scroll">
                <table className="fm-ac__table">
                  <thead>
                    <tr>
                      <th>Model No.</th>
                      <th>H.P.</th>
                      <th>K.W.</th>
                      <th>Phase</th>
                      <th>Frame Size</th>
                      <th>Shaft Dia</th>
                      <th>R.P.M.</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row) => {
                      const isSelected = row.id === selectedRow.id;
                      return (
                        <tr
                          key={row.id}
                          className={isSelected ? "is-selected" : ""}
                          onClick={() => setSelectedId(row.id)}
                        >
                          <td>
                            <button
                              type="button"
                              className="fm-ac__row-btn"
                              aria-pressed={isSelected}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(row.id);
                              }}
                            >
                              <span className="fm-ac__radio" aria-hidden="true" />
                              <span>{row.model}</span>
                            </button>
                          </td>
                          <td>{row.hp} HP</td>
                          <td>{row.kw} kW</td>
                          <td>{row.phase} Phase</td>
                          <td>
                            <span className="fm-ac__frame-tag">{row.framesize}</span>
                          </td>
                          <td>{row.shaftdia}</td>
                          <td>{row.rpm}</td>
                          <td>
                            <a
                              href={buildWhatsAppUrl(activeSeries, row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="fm-ac__row-cta"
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
          <div className="fm-ac__details">
            <motion.div
              className="fm-ac__schematic-card"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <div className="fm-ac__schematic-head">
                <h2 className="fm-ac__schematic-title">
                  Reference Schematic • {selectedRow.model} ({activeSeries.label})
                </h2>
                <span className="fm-ac__schematic-note">Not to scale</span>
              </div>
              <MotorSchematic row={selectedRow} isFlange={isFlange} />
              <div className="fm-ac__schematic-foot">
                Need exact {isFlange ? "flange PCD, spigot diameter, or bolt holes" : "bolt-hole center distances, center height, or mounting details"} for frame{" "}
                <strong>{selectedRow.framesize}</strong>? Contact our Rajkot workshop team for current dimensional sheets.
              </div>
            </motion.div>

            <div className="fm-ac__notes">
              {ENGINEERING_NOTES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-ac__note-card"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                >
                  <span className="fm-ac__note-num">{item.num}</span>
                  <h3 className="fm-ac__note-title">{item.title}</h3>
                  <p className="fm-ac__note-desc">{item.detail}</p>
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
            className="fm-ac__lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeSeries.alt} enlarged view`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="fm-ac__lightbox-box"
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                type="button"
                className="fm-ac__lightbox-close"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
              >
                ✕
              </button>
              <OptimizedImage
                src={activeSeries.image}
                width={1200}
                height={800}
                alt={activeSeries.alt}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCopy />
    </>
  );
}

export default ACElectricMotor;
