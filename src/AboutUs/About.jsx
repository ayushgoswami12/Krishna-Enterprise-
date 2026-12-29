import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import heroImg from "../ProductsPage/productsImg/BELT SANDER MACHINE.webp";
import motorImg from "../ProductsPage/productsImg/A (CLASS) Three Phase.jpg";
import grinderImg from "../ProductsPage/productsImg/Bench Grinders 2 phase .jpg";
import polisherImg from "../ProductsPage/productsImg/GRINDERS CUM POLISHERS (TWO BEARINGS).jpg";
import Navbar from "../HomePage/Navbar";
import SEO from "../components/SEO";
import Footer from "../HomePage/Footer";

const EASE = [0.22, 1, 0.36, 1];

const ADDRESS =
  "Plot No. 87, Bhagyalaxmi Seat Metal, Hari Om Ind. Area, Kotharia, Rajkot, Gujarat 360022";
const MAP_QUERY = encodeURIComponent("Krishna Enterprise, " + ADDRESS);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const MARQUEE = ["Electric Motors", "Buff Polishers", "Belt Grinders", "Bench Grinders"];

const MILESTONES = [
  { year: "2000", label: "Founded in Kotharia Industrial Area, Rajkot" },
  { year: "ISO", label: "9001:2015 certified manufacturing processes" },
  { year: "Today", label: "Trusted by workshops & industrial units across India" },
];

const PILLARS = [
  {
    num: "01",
    title: "100% Copper Windings",
    detail: "Designed for continuous industrial operation, offering excellent thermal stability, reliable performance, and consistent torque.",
  },
  {
    num: "02",
    title: "Heavy-Duty Construction",
    detail: "Rigid cast frames and precision-balanced rotors for low-vibration operation.",
  },
  {
    num: "03",
    title: "Quality Testing & Inspection",
    detail: "Every motor, grinder, and polisher is inspected in Rajkot before dispatch.",
  },
];

const RANGE = [
  { name: "Electric motors", note: "A & E class, flange mount", img: motorImg, alt: "FastMake three phase induction motor" },
  { name: "Bench & pipe grinders", note: "Two and four bearing", img: grinderImg, alt: "FastMake bench grinder" },
  { name: "Polishers", note: "Grinder-cum-polisher", img: polisherImg, alt: "FastMake grinder cum polisher" },
  { name: "Belt machines", note: "Sanders and belt grinders", img: heroImg, alt: "FastMake belt sander machine" },
];

/* Counts up once, when it scrolls into view */
function CountUp({ to, from = 0, suffix = "", duration = 1.7, reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(reduce ? to : from);
  const text = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    if (reduce || !inView) return undefined;
    const controls = animate(mv, to, { duration, ease: EASE });
    return () => controls.stop();
  }, [inView, mv, to, duration, reduce]);

  return (
    <span ref={ref}>
      <motion.span>{text}</motion.span>
      {suffix}
    </span>
  );
}

const STYLES = `
.fm-ab {
  --bg: #ededeb;
  --surface: #f7f6f3;
  --subtle: #f1f0ec;
  --ink: #0b0b0b;
  --muted: rgba(11, 11, 11, 0.68);
  --border: rgba(11, 11, 11, 0.11);
  --red: #e10600;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: block;
  width: 100%;
  min-width: 0;
  overflow-x: clip;
  background: var(--bg);
  color: var(--ink);
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.fm-ab *, .fm-ab *::before, .fm-ab *::after { box-sizing: border-box; }
.fm-ab ::selection { background: var(--red); color: #fff; }

.fm-ab__wrap { width: 100%; max-width: 1360px; margin: 0 auto; padding: 0 1.25rem; }
.fm-ab__red { color: var(--red); }

.fm-ab__eyebrow {
  display: inline-flex; align-items: center; gap: 0.5rem;
  margin: 0 0 1rem;
  font-size: 0.7rem; font-weight: 700; letter-spacing: 0.17em; text-transform: uppercase;
  color: var(--red);
}
.fm-ab__eyebrow::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--red); }

/* ============ HERO ============ */
.fm-ab__intro {
  position: relative;
  padding: 2.25rem 0 4.5rem;
  background-image: radial-gradient(rgba(11, 11, 11, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
}

.fm-ab__meta {
  position: relative;
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem 1rem;
  padding-bottom: 1rem; margin-bottom: 2.75rem;
  font-size: 0.68rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
  color: rgba(11, 11, 11, 0.55);
}
.fm-ab__meta-rule {
  position: absolute; left: 0; right: 0; bottom: 0; height: 1px;
  background: var(--border); transform-origin: left;
}

.fm-ab__hero-grid {
  display: grid; grid-template-columns: minmax(0, 1fr); gap: 2.75rem; align-items: end;
}

.fm-ab__title {
  margin: 0;
  font-size: clamp(2.9rem, 6.8vw, 6.2rem);
  font-weight: 500; line-height: 0.95; letter-spacing: -0.055em;
}
.fm-ab__title-line { display: block; overflow: hidden; padding-bottom: 0.1em; margin-bottom: -0.1em; }
.fm-ab__title-line > span { display: block; }

.fm-ab__lead {
  margin: 1.85rem 0 0; max-width: 34rem;
  font-size: 1.06rem; line-height: 1.68; color: rgba(11, 11, 11, 0.76);
}
.fm-ab__lead strong { color: var(--ink); font-weight: 600; }

.fm-ab__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem 1.75rem; margin-top: 2.25rem; }

.fm-ab__btn {
  display: inline-flex; align-items: center; justify-content: space-between; gap: 1.5rem;
  padding: 0.4rem 0.4rem 0.4rem 1.5rem;
  border-radius: 999px; background: var(--ink); color: #fff;
  font-size: 0.88rem; font-weight: 600; text-decoration: none;
  transition: background 0.3s var(--ease);
}
.fm-ab__btn-ico {
  display: grid; place-items: center; width: 2.4rem; height: 2.4rem; border-radius: 50%;
  background: #fff; color: var(--ink); transition: transform 0.3s var(--ease);
}
.fm-ab__btn:hover { background: var(--red); }
.fm-ab__btn:hover .fm-ab__btn-ico { transform: translate(2px, -2px); }

.fm-ab__link {
  font-size: 0.88rem; font-weight: 600; color: var(--ink); text-decoration: none;
  background: linear-gradient(var(--ink), var(--ink)) 0 100% / 100% 1px no-repeat;
  padding-bottom: 3px; transition: background-size 0.3s var(--ease), color 0.2s;
}
.fm-ab__link:hover { color: var(--red); background-size: 0 1px; }

/* Asymmetric Bento Cluster */
.fm-ab__bento {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem;
}

.fm-ab__bento-main {
  grid-column: 1 / -1;
  position: relative; overflow: hidden;
  padding: 2rem 1.75rem; border-radius: 24px;
  background: var(--ink); color: #fff;
  display: flex; flex-direction: column; justify-content: space-between; gap: 1.75rem;
  box-shadow: 0 28px 60px -32px rgba(11, 11, 11, 0.45);
}
.fm-ab__bento-main::after {
  content: ""; position: absolute; right: -4.5rem; top: -4.5rem;
  width: 14rem; height: 14rem; border-radius: 50%;
  background: radial-gradient(circle, rgba(225, 6, 0, 0.48), rgba(225, 6, 0, 0) 68%);
  pointer-events: none;
}
.fm-ab__bento-top {
  position: relative; z-index: 1;
  display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
}
.fm-ab__bento-pill {
  display: inline-flex; align-items: center; gap: 0.45rem;
  padding: 0.35rem 0.75rem; border-radius: 999px;
  background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 0.64rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
  color: rgba(255, 255, 255, 0.86);
}
.fm-ab__bento-pill::before {
  content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--red);
  animation: fm-ab-pulse 2.4s ease-in-out infinite;
}
@keyframes fm-ab-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(225, 6, 0, 0.7); }
  50% { box-shadow: 0 0 0 5px rgba(225, 6, 0, 0); }
}
.fm-ab__bento-code {
  font-size: 0.66rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;
  color: rgba(255, 255, 255, 0.42);
}
.fm-ab__bento-big {
  position: relative; z-index: 1;
  margin: 0; font-size: clamp(3rem, 5.2vw, 4.4rem);
  font-weight: 600; line-height: 0.95; letter-spacing: -0.055em;
  font-variant-numeric: tabular-nums;
}
.fm-ab__bento-sub {
  position: relative; z-index: 1;
  margin: 0.55rem 0 0; font-size: 0.9rem; line-height: 1.5;
  color: rgba(255, 255, 255, 0.65); max-width: 24rem;
}

.fm-ab__bento-tile {
  padding: 1.4rem 1.35rem; border-radius: 20px;
  background: var(--surface); border: 1px solid var(--border);
  display: flex; flex-direction: column; justify-content: space-between; gap: 1.25rem;
  transition: border-color 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.fm-ab__bento-tile:hover {
  border-color: rgba(11, 11, 11, 0.26);
  box-shadow: 0 18px 36px -24px rgba(11, 11, 11, 0.25);
}
.fm-ab__bento-idx {
  font-size: 0.64rem; font-weight: 700; letter-spacing: 0.16em; color: var(--red);
}
.fm-ab__bento-val {
  margin: 0; font-size: clamp(1.65rem, 2.8vw, 2.35rem);
  font-weight: 600; line-height: 1; letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
.fm-ab__bento-lbl {
  margin: 0.35rem 0 0; font-size: 0.78rem; line-height: 1.35;
  color: rgba(11, 11, 11, 0.58);
}

/* ============ MARQUEE ============ */
.fm-ab__marquee { overflow: hidden; background: var(--ink); color: #fff; padding: 1.15rem 0; }
.fm-ab__marquee-track { display: flex; width: max-content; animation: fm-ab-marquee 42s linear infinite; }
.fm-ab__marquee:hover .fm-ab__marquee-track { animation-play-state: paused; }
.fm-ab__marquee-group { display: flex; flex-shrink: 0; }
.fm-ab__marquee-item {
  display: inline-flex; align-items: center; gap: 2.25rem; padding-right: 2.25rem; white-space: nowrap;
  font-size: clamp(1.7rem, 3.6vw, 3rem); font-weight: 500; letter-spacing: -0.045em;
}
.fm-ab__marquee-item i { color: var(--red); font-style: normal; font-size: 0.55em; }
@keyframes fm-ab-marquee { to { transform: translateX(-50%); } }

/* ============ STORY ============ */
.fm-ab__story { padding: 4.5rem 0; }
.fm-ab__story-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 3rem; align-items: start; }

.fm-ab__story-aside { display: flex; flex-direction: column; gap: 2.25rem; }
.fm-ab__h2 { margin: 0; font-size: clamp(2.3rem, 4.6vw, 4rem); font-weight: 500; line-height: 1.02; letter-spacing: -0.05em; }

/* Vertical Milestone Rail */
.fm-ab__rail {
  position: relative;
  margin: 0; padding: 0 0 0 1.25rem; list-style: none;
  display: flex; flex-direction: column; gap: 1.5rem;
}
.fm-ab__rail-line {
  position: absolute; left: 0; top: 0.35rem; bottom: 0.35rem; width: 1px;
  background: var(--border); transform-origin: top;
}
.fm-ab__rail li { position: relative; }
.fm-ab__rail-dot {
  position: absolute; left: -1.25rem; top: 0.35rem;
  width: 9px; height: 9px; border-radius: 50%;
  background: var(--bg); border: 2px solid var(--red);
  transform: translateX(-50%);
}
.fm-ab__rail-yr {
  display: block; font-size: 0.72rem; font-weight: 700;
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--ink);
}
.fm-ab__rail-txt {
  display: block; margin-top: 0.25rem;
  font-size: 0.88rem; line-height: 1.45; color: rgba(11, 11, 11, 0.6);
}

.fm-ab__story-main { display: flex; flex-direction: column; gap: 2rem; }
.fm-ab__p {
  margin: 0; max-width: 42rem;
  font-size: clamp(1.12rem, 1.55vw, 1.35rem); line-height: 1.62;
  letter-spacing: -0.02em; color: rgba(11, 11, 11, 0.82);
}

/* High-Contrast Dark Vision Card */
.fm-ab__quote {
  position: relative; overflow: hidden; margin: 0;
  padding: 2rem 1.75rem; border-radius: 24px;
  background: var(--ink); color: #fff;
  max-width: 42rem;
}
.fm-ab__quote::after {
  content: ""; position: absolute; right: -5rem; bottom: -5rem;
  width: 15rem; height: 15rem; border-radius: 50%;
  background: radial-gradient(circle, rgba(225, 6, 0, 0.38), rgba(225, 6, 0, 0) 68%);
  pointer-events: none;
}
.fm-ab__quote-head {
  position: relative; z-index: 1;
  display: flex; align-items: center; justify-content: space-between;
  padding-bottom: 1rem;
}
.fm-ab__quote-rule {
  position: absolute; left: 0; right: 0; bottom: 0; height: 1px;
  background: rgba(255, 255, 255, 0.14); transform-origin: left;
}
.fm-ab__quote-lbl {
  margin: 0; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.17em;
  text-transform: uppercase; color: var(--red);
}
.fm-ab__quote-mark {
  font-size: 0.66rem; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; color: rgba(255, 255, 255, 0.4);
}
.fm-ab__quote-p {
  position: relative; z-index: 1;
  margin: 1.25rem 0 0; font-size: clamp(1.2rem, 1.85vw, 1.5rem); font-weight: 500;
  line-height: 1.42; letter-spacing: -0.025em; color: #fff;
}

/* ============ PILLARS (dark) ============ */
.fm-ab__dark { padding: 5rem 0; background: var(--ink); color: #fff; }
.fm-ab__dark-head { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 3.5rem; }
.fm-ab__dark .fm-ab__h2 { color: #fff; }
.fm-ab__pillars { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
.fm-ab__pillar { position: relative; padding: 2rem 0 2.25rem; border-top: 1px solid rgba(255, 255, 255, 0.16); }
.fm-ab__pillar-line { position: absolute; left: 0; top: -1px; height: 1px; width: 100%; background: var(--red); transform-origin: left; }
.fm-ab__pillar-num {
  display: block; font-size: clamp(3.4rem, 7vw, 5.4rem); font-weight: 600; line-height: 1; letter-spacing: -0.06em;
  color: transparent; -webkit-text-stroke: 1px rgba(255, 255, 255, 0.4); transition: color 0.4s var(--ease), -webkit-text-stroke-color 0.4s;
}
.fm-ab__pillar:hover .fm-ab__pillar-num { color: var(--red); -webkit-text-stroke-color: var(--red); }
.fm-ab__pillar-title { margin: 1.5rem 0 0; font-size: 1.25rem; font-weight: 600; letter-spacing: -0.03em; }
.fm-ab__pillar-desc { margin: 0.6rem 0 0; max-width: 22rem; font-size: 0.92rem; line-height: 1.65; color: rgba(255, 255, 255, 0.64); }

/* ============ RANGE ============ */
.fm-ab__range { padding: 5rem 0 2rem; }
.fm-ab__range-head { display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 2.5rem; }
.fm-ab__range-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem; }
.fm-ab__card {
  display: flex; flex-direction: column; overflow: hidden; border-radius: 20px;
  background: var(--surface); border: 1px solid var(--border); color: inherit; text-decoration: none;
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease), border-color 0.3s;
}
.fm-ab__card:hover { transform: translateY(-5px); border-color: rgba(11, 11, 11, 0.28); box-shadow: 0 26px 50px -24px rgba(11, 11, 11, 0.3); }
.fm-ab__card-stage { position: relative; aspect-ratio: 4 / 3; background: #fff; }
.fm-ab__card-stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; padding: 8%; transition: transform 0.6s var(--ease); }
.fm-ab__card:hover .fm-ab__card-stage img { transform: scale(1.07); }
.fm-ab__card-body { display: flex; align-items: flex-end; justify-content: space-between; gap: 0.75rem; padding: 1rem 1.1rem 1.15rem; }
.fm-ab__card-name { margin: 0; font-size: 1rem; font-weight: 600; letter-spacing: -0.025em; }
.fm-ab__card-note { margin: 0.25rem 0 0; font-size: 0.78rem; color: rgba(11, 11, 11, 0.55); }
.fm-ab__card-go { display: grid; place-items: center; flex-shrink: 0; width: 2rem; height: 2rem; border-radius: 50%; background: var(--ink); color: #fff; font-size: 0.9rem; transition: background 0.25s; }
.fm-ab__card:hover .fm-ab__card-go { background: var(--red); }

/* ============ VISIT ============ */
.fm-ab__visit { padding: 3rem 0 3rem; }
.fm-ab__visit-box {
  display: grid; grid-template-columns: minmax(0, 1fr); overflow: hidden;
  border-radius: 28px; background: var(--surface); border: 1px solid var(--border);
}
.fm-ab__visit-info { padding: 2rem 1.5rem; }
.fm-ab__visit-rows { margin: 2rem 0 0; padding: 0; list-style: none; }
.fm-ab__visit-rows li { padding: 1rem 0; border-top: 1px solid var(--border); }
.fm-ab__visit-rows li:last-child { border-bottom: 1px solid var(--border); }
.fm-ab__visit-lbl { display: block; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(11, 11, 11, 0.5); }
.fm-ab__visit-val { display: block; margin-top: 0.3rem; font-size: 1rem; line-height: 1.45; font-weight: 500; letter-spacing: -0.02em; color: inherit; text-decoration: none; overflow-wrap: anywhere; }
a.fm-ab__visit-val:hover { color: var(--red); }
.fm-ab__map { position: relative; min-height: 20rem; background: #dedcd7; }
.fm-ab__map iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; filter: grayscale(1) contrast(1.05) brightness(1.02); }

/* ============ CTA ============ */
.fm-ab__cta { padding: 2rem 0 5.5rem; }
.fm-ab__cta-box {
  position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; gap: 1.75rem;
  padding: 2.25rem 1.75rem; border-radius: 28px; background: var(--ink); color: #fff;
}
.fm-ab__cta-box::after {
  content: ""; position: absolute; right: -8rem; top: -8rem; width: 22rem; height: 22rem; border-radius: 50%;
  background: radial-gradient(circle, rgba(225, 6, 0, 0.5), rgba(225, 6, 0, 0) 68%); pointer-events: none;
}
.fm-ab__cta-box > * { position: relative; z-index: 1; }
.fm-ab__cta-title { margin: 0; font-size: clamp(1.9rem, 3.6vw, 3rem); font-weight: 500; line-height: 1.05; letter-spacing: -0.045em; }
.fm-ab__cta-desc { margin: 0.9rem 0 0; max-width: 30rem; font-size: 0.98rem; line-height: 1.6; color: rgba(255, 255, 255, 0.68); }
.fm-ab__cta-btns { display: flex; flex-wrap: wrap; align-items: center; gap: 0.9rem 1.5rem; }
.fm-ab__cta-box .fm-ab__btn { background: var(--red); }
.fm-ab__cta-box .fm-ab__btn:hover { background: #fff; color: var(--ink); }
.fm-ab__cta-box .fm-ab__link { color: #fff; background-image: linear-gradient(#fff, #fff); }
.fm-ab__cta-box .fm-ab__link:hover { color: #fff; }

/* ============ DESKTOP ============ */
@media (min-width: 900px) {
  .fm-ab__wrap { padding: 0 3rem; }
  .fm-ab__intro { padding: 3.5rem 0 6.5rem; }
  .fm-ab__hero-grid { grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: 4rem; }
  .fm-ab__bento-main { padding: 2.25rem 2rem; }
  .fm-ab__bento-tile { padding: 1.65rem 1.5rem; }
  .fm-ab__story { padding: 7rem 0; }
  .fm-ab__story-grid { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 5.5rem; }
  .fm-ab__quote { padding: 2.5rem 2.5rem; }
  .fm-ab__dark { padding: 7rem 0; }
  .fm-ab__dark-head { flex-direction: row; align-items: flex-end; justify-content: space-between; }
  .fm-ab__pillars { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3rem; }
  .fm-ab__range { padding: 7rem 0 3rem; }
  .fm-ab__range-head { flex-direction: row; align-items: flex-end; justify-content: space-between; }
  .fm-ab__range-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.25rem; }
  .fm-ab__visit { padding: 4rem 0; }
  .fm-ab__visit-box { grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); }
  .fm-ab__visit-info { padding: 3.25rem 3rem; }
  .fm-ab__map { min-height: 100%; }
  .fm-ab__cta { padding: 3rem 0 7rem; }
  .fm-ab__cta-box { flex-direction: row; align-items: center; justify-content: space-between; padding: 3.5rem 3.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  .fm-ab__marquee-track,
  .fm-ab__bento-pill::before { animation: none; }
}
`;

function About() {
  const reduce = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <>
      <SEO
        title="About Us | Krishna Enterprise Rajkot (FastMake) - Since 2000"
        description="Learn about Krishna Enterprise, established in 2000 in Rajkot, Gujarat. Manufacturer of FastMake Electric Motors, Buff Polishers, Belt Grinders, and Bench Grinders."
        keywords="About Krishna Enterprise, FastMake Rajkot, Industrial Machinery Manufacturer Gujarat, Electric Motors Rajkot since 2000"
        path="/About"
      />

      <style>{STYLES}</style>
      <Navbar />

      <main className="fm-ab">
        {/* ================= HERO ================= */}
        <section className="fm-ab__intro">
          <div className="fm-ab__wrap">
            <motion.div
              className="fm-ab__meta"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <span>Krishna Enterprise • Rajkot</span>
              <span>ISO 9001:2015 • Est. 2000</span>
              <motion.span
                className="fm-ab__meta-rule"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              />
            </motion.div>

            <div className="fm-ab__hero-grid">
              <div>
                <motion.p
                  className="fm-ab__eyebrow"
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
                >
                  About us
                </motion.p>
                <h1 className="fm-ab__title">
                  {["Built in Rajkot", "since 2000"].map((line, i) => (
                    <span className="fm-ab__title-line" key={line}>
                      <motion.span
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.95, delay: 0.14 + i * 0.12, ease: EASE }}
                      >
                        {line}
                        {i === 1 && <span className="fm-ab__red">.</span>}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <motion.p
                  className="fm-ab__lead"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
                >
                  <strong>Krishna Enterprise</strong> manufactures Electric Motors, Buff
                  Polishers, Belt Grinders, and Bench Grinders under the{" "}
                  <strong>FastMake</strong> brand. Dependable machinery for workshops and
                  industrial units across India, with direct, responsive support from
                  Kotharia Industrial Area, Rajkot.
                </motion.p>

                <motion.div
                  className="fm-ab__actions"
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.54, ease: EASE }}
                >
                  <Link to="/Products" className="fm-ab__btn">
                    <span>Browse catalogue</span>
                    <span className="fm-ab__btn-ico" aria-hidden="true">↗</span>
                  </Link>
                  <Link to="/Contact" className="fm-ab__link">Talk to our team</Link>
                </motion.div>
              </div>

              <div className="fm-ab__bento">
                <motion.div
                  className="fm-ab__bento-main"
                  initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: 0.8, delay: 0.26, ease: EASE }}
                >
                  <div className="fm-ab__bento-top">
                    <span className="fm-ab__bento-pill">FastMake India</span>
                    <span className="fm-ab__bento-code">01 / Legacy</span>
                  </div>
                  <div>
                    <p className="fm-ab__bento-big">
                      <CountUp to={20} reduce={reduce} suffix="+" />
                    </p>
                    <p className="fm-ab__bento-sub">
                      Years of continuous industrial motor and grinding machinery manufacturing in Rajkot.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  className="fm-ab__bento-tile"
                  initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
                >
                  <span className="fm-ab__bento-idx">02</span>
                  <div>
                    <p className="fm-ab__bento-val">
                      <CountUp to={2000} from={0} reduce={reduce} />
                    </p>
                    <p className="fm-ab__bento-lbl">Founded in Rajkot</p>
                  </div>
                </motion.div>

                <motion.div
                  className="fm-ab__bento-tile"
                  initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
                >
                  <span className="fm-ab__bento-idx">03</span>
                  <div>
                    <p className="fm-ab__bento-val">ISO</p>
                    <p className="fm-ab__bento-lbl">9001:2015 certified</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="fm-ab__marquee" aria-hidden="true">
          <div className="fm-ab__marquee-track">
            {[0, 1].map((g) => (
              <div className="fm-ab__marquee-group" key={g}>
                {[...MARQUEE, ...MARQUEE].map((item, i) => (
                  <span className="fm-ab__marquee-item" key={`${g}-${i}`}>
                    {item}
                    <i>●</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ================= STORY ================= */}
        <section className="fm-ab__story">
          <div className="fm-ab__wrap">
            <div className="fm-ab__story-grid">
              <div className="fm-ab__story-aside">
                <motion.div {...rise()}>
                  <p className="fm-ab__eyebrow">Our story</p>
                  <h2 className="fm-ab__h2">
                    Our journey<span className="fm-ab__red">.</span>
                  </h2>
                </motion.div>

                <ul className="fm-ab__rail">
                  <motion.span
                    className="fm-ab__rail-line"
                    aria-hidden="true"
                    initial={reduce ? false : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                  {MILESTONES.map((m, i) => (
                    <motion.li
                      key={m.year}
                      initial={reduce ? false : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: 0.12 + i * 0.14, ease: EASE }}
                    >
                      <motion.span
                        className="fm-ab__rail-dot"
                        aria-hidden="true"
                        initial={reduce ? false : { scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.4, delay: 0.16 + i * 0.14, ease: EASE }}
                      />
                      <span className="fm-ab__rail-yr">{m.year}</span>
                      <span className="fm-ab__rail-txt">{m.label}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="fm-ab__story-main">
                <motion.p className="fm-ab__p" {...rise(0.08)}>
                  Founded in 2000 in Rajkot, Gujarat, Krishna Enterprise began as a
                  focused manufacturing unit and has grown into a trusted name in
                  industrial motors and finishing machinery. Our workshop team and
                  precision processes form the backbone of every machine we ship.
                </motion.p>

                <motion.div
                  className="fm-ab__quote"
                  initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
                >
                  <div className="fm-ab__quote-head">
                    <h3 className="fm-ab__quote-lbl">Our vision</h3>
                    <span className="fm-ab__quote-mark">FastMake • Rajkot</span>
                    <motion.span
                      className="fm-ab__quote-rule"
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
                    />
                  </div>
                  <p className="fm-ab__quote-p">
                    To lead in industrial machinery manufacturing by continuously
                    refining our products, strengthening our processes, and serving
                    workshops across new markets.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PILLARS ================= */}
        <section className="fm-ab__dark">
          <div className="fm-ab__wrap">
            <motion.div className="fm-ab__dark-head" {...rise()}>
              <div>
                <p className="fm-ab__eyebrow">How we build</p>
                <h2 className="fm-ab__h2">
                  Made to run all day<span className="fm-ab__red">.</span>
                </h2>
              </div>
            </motion.div>

            <div className="fm-ab__pillars">
              {PILLARS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  className="fm-ab__pillar"
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE }}
                >
                  <motion.span
                    className="fm-ab__pillar-line"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.1, delay: 0.2 + idx * 0.12, ease: EASE }}
                  />
                  <span className="fm-ab__pillar-num">{item.num}</span>
                  <h3 className="fm-ab__pillar-title">{item.title}</h3>
                  <p className="fm-ab__pillar-desc">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= RANGE ================= */}
        <section className="fm-ab__range">
          <div className="fm-ab__wrap">
            <motion.div className="fm-ab__range-head" {...rise()}>
              <div>
                <p className="fm-ab__eyebrow">What we make</p>
                <h2 className="fm-ab__h2">
                  The FastMake range<span className="fm-ab__red">.</span>
                </h2>
              </div>
              <Link to="/Products" className="fm-ab__link">See everything →</Link>
            </motion.div>

            <div className="fm-ab__range-grid">
              {RANGE.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                >
                  <Link to="/Products" className="fm-ab__card">
                    <div className="fm-ab__card-stage">
                      <img src={r.img} alt={r.alt} loading="lazy" decoding="async" />
                    </div>
                    <div className="fm-ab__card-body">
                      <div>
                        <h3 className="fm-ab__card-name">{r.name}</h3>
                        <p className="fm-ab__card-note">{r.note}</p>
                      </div>
                      <span className="fm-ab__card-go" aria-hidden="true">↗</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= VISIT ================= */}
        <section className="fm-ab__visit">
          <div className="fm-ab__wrap">
            <motion.div className="fm-ab__visit-box" {...rise()}>
              <div className="fm-ab__visit-info">
                <p className="fm-ab__eyebrow">Visit us</p>
                <h2 className="fm-ab__h2">
                  Find us in Rajkot<span className="fm-ab__red">.</span>
                </h2>
                <ul className="fm-ab__visit-rows">
                  <li>
                    <span className="fm-ab__visit-lbl">Address</span>
                    <a className="fm-ab__visit-val" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                      {ADDRESS}
                    </a>
                  </li>
                  <li>
                    <span className="fm-ab__visit-lbl">Phone</span>
                    <a className="fm-ab__visit-val" href="tel:+919106243213">+91 91062 43213</a>
                  </li>
                  <li>
                    <span className="fm-ab__visit-lbl">Email</span>
                    <a className="fm-ab__visit-val" href="mailto:info@krishnafastmake.com">info@krishnafastmake.com</a>
                  </li>
                </ul>
              </div>
              <div className="fm-ab__map">
                <iframe
                  title="Krishna Enterprise location map"
                  src={MAP_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="fm-ab__cta">
          <div className="fm-ab__wrap">
            <motion.div className="fm-ab__cta-box" {...rise()}>
              <div>
                <h2 className="fm-ab__cta-title">
                  Looking for a motor
                  <br />
                  or grinder<span className="fm-ab__red">?</span>
                </h2>
                <p className="fm-ab__cta-desc">
                  Tell us your required HP, phase, or application and we’ll reply with
                  availability and pricing.
                </p>
              </div>
              <div className="fm-ab__cta-btns">
                <Link to="/Contact" className="fm-ab__btn">
                  <span>Contact us</span>
                  <span className="fm-ab__btn-ico" aria-hidden="true">↗</span>
                </Link>
                <Link to="/Products" className="fm-ab__link">Browse catalogue</Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}

export default About;
