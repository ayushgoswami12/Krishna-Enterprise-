import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const PHONE_1 = "+919106243213";
const PHONE_1_DISPLAY = "+91 91062 43213";
const PHONE_2 = "+919824346987";
const PHONE_2_DISPLAY = "+91 98243 46987";
const EMAIL = "fastmake1613@gmail.com";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Krishna Enterprise, Plot No. 87, Bhagyalaxmi Seat Metal, Hari Om Ind. Area, Kotharia, Rajkot, Gujarat 360022"
  );
const WHATSAPP_URL =
  "https://wa.me/919106243213?text=" +
  encodeURIComponent(
    "Hello Krishna Enterprise (FastMake), I would like to inquire about your industrial machines."
  );

const SOLVED_TILES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const SCRAMBLED_TILES = [3, 1, 5, 0, 7, 2, 9, 4, 11, 6, 10, 8];

const CONTACTS = [
  { label: PHONE_1_DISPLAY, role: "Call or WhatsApp", href: `tel:${PHONE_1}` },
  { label: PHONE_2_DISPLAY, role: "Mobile", href: `tel:${PHONE_2}` },
  { label: EMAIL, role: "Direct Email", href: `mailto:${EMAIL}` },
  { label: "Kotharia, Rajkot", role: "Workshop & Dispatch ↗", href: MAPS_URL, ext: true },
];

const COLUMNS = [
  {
    heading: "Products",
    links: [
      { label: "Electric Motors", to: "/Products" },
      { label: "Bench & Pipe Grinders", to: "/Products" },
      { label: "Belt Grinders", to: "/Products" },
      { label: "Buff Polishers", to: "/Products" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Home", to: "/" },
      { label: "About FastMake", to: "/About" },
      { label: "All Products", to: "/Products" },
      { label: "Contact Us", to: "/Contact" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "WhatsApp", href: WHATSAPP_URL, ext: true },
      { label: "Google Maps", href: MAPS_URL, ext: true },
      { label: "Email Sales", href: `mailto:${EMAIL}` },
    ],
  },
];

/* Live Rajkot (IST) workshop clock & status widget */
function useRajkotStatus() {
  const [state, setState] = useState({ time: "", isOpen: true });

  useEffect(() => {
    const timeFmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const statusFmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      hour12: false,
    });

    const update = () => {
      const now = new Date();
      const parts = statusFmt.formatToParts(now);
      const weekday = parts.find((p) => p.type === "weekday")?.value;
      const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
      const isOpen = weekday !== "Sun" && hour >= 9 && hour < 19;

      setState({ time: timeFmt.format(now), isOpen });
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return state;
}

/* Renders one 100x100 slice of the 300x400 FastMake gear graphic */
function GearTile({ tileId, spinning }) {
  const col = tileId % 3;
  const row = Math.floor(tileId / 3);
  const vx = col * 100;
  const vy = row * 100;

  return (
    <svg viewBox={`${vx} ${vy} 100 100`} className="fm-ft2__svg" aria-hidden="true">
      <rect x="0" y="0" width="300" height="400" fill="#e10600" />
      <g transform="translate(150, 200)">
        <g className={spinning ? "fm-ft2__gear-spin" : ""} fill="#ffffff">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="-20"
              y="-132"
              width="40"
              height="42"
              rx="5"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="102" />
          <circle cx="0" cy="0" r="66" fill="#e10600" />
          {[0, 90].map((deg) => (
            <rect
              key={deg}
              x="-12"
              y="-68"
              width="24"
              height="136"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="32" fill="#ffffff" />
          <circle cx="0" cy="0" r="14" fill="#e10600" />
        </g>
      </g>
    </svg>
  );
}

const STYLES = `
.fm-ft2 {
  --bg: #ffffff;
  --surface: #f5f5f3;
  --ink: #0b0b0b;
  --muted: rgba(11, 11, 11, 0.62);
  --subtle: rgba(11, 11, 11, 0.44);
  --border: rgba(11, 11, 11, 0.09);
  --red: #e10600;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--ink);
  border-top: 1px solid var(--border);
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.fm-ft2 *, .fm-ft2 *::before, .fm-ft2 *::after { box-sizing: border-box; }
.fm-ft2 ::selection { background: var(--red); color: #fff; }
.fm-ft2 a { color: inherit; text-decoration: none; }
.fm-ft2 ul { margin: 0; padding: 0; list-style: none; }
.fm-ft2 a:focus-visible,
.fm-ft2 button:focus-visible {
  outline: 2px solid var(--red);
  outline-offset: 3px;
}

.fm-ft2__inner {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 3.5rem 1.25rem 0;
}

/* ============ TOP WIDGET BAR ============ */
.fm-ft2__widgets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 1.75rem;
  margin-bottom: 2.25rem;
  border-bottom: 1px solid var(--border);
}

.fm-ft2__widget-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
}

.fm-ft2__pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.fm-ft2__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #16a34a;
  box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.5);
  animation: fm-ft2-pulse 2s infinite;
}
.fm-ft2__dot.is-closed {
  background: var(--red);
  animation: none;
}
@keyframes fm-ft2-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.5); }
  50% { box-shadow: 0 0 0 5px rgba(22, 163, 74, 0); }
}

.fm-ft2__copy-btn {
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #ffffff;
  color: var(--ink);
  font: inherit;
  font-size: 0.72rem;
  font-weight: 600;
  transition: background 0.25s var(--ease), color 0.25s, border-color 0.25s;
}
.fm-ft2__copy-btn:hover {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.fm-ft2__copy-btn.is-copied {
  background: var(--red);
  border-color: var(--red);
  color: #ffffff;
}

.fm-ft2__top-btn {
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--ink);
  color: #ffffff;
  font: inherit;
  font-size: 0.72rem;
  font-weight: 600;
  transition: background 0.25s var(--ease), transform 0.25s var(--ease);
}
.fm-ft2__top-btn:hover {
  background: var(--red);
  border-color: var(--red);
  transform: translateY(-2px);
}

/* ============ TOP TWO-COLUMN GRID ============ */
.fm-ft2__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.75rem;
  align-items: stretch;
}

.fm-ft2__story {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
}

.fm-ft2__title {
  margin: 0;
  font-size: clamp(2.3rem, 4.2vw, 3.4rem);
  font-weight: 800;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  color: var(--ink);
}

.fm-ft2__lead {
  margin: 1.25rem 0 0;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.fm-ft2__p {
  margin: 0.85rem 0 0;
  max-width: 28rem;
  font-size: 0.88rem;
  line-height: 1.66;
  color: var(--muted);
}

/* People / Contact Grid */
.fm-ft2__people {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.15rem 2.5rem;
  padding-top: 0.75rem;
}

.fm-ft2__person {
  display: inline-flex;
  flex-direction: column;
  gap: 0.2rem;
  width: fit-content;
}

.fm-ft2__person-name {
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--ink);
  transition: color 0.2s var(--ease);
}

.fm-ft2__person:hover .fm-ft2__person-name {
  color: var(--red);
}

.fm-ft2__person-role {
  font-size: 0.74rem;
  color: var(--subtle);
}

/* ============ RIGHT: 3x4 TILE MOSAIC ============ */
.fm-ft2__mosaic-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
}

.fm-ft2__mosaic {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 2px;
  width: 100%;
  max-width: 310px;
  aspect-ratio: 3 / 4;
  padding: 0;
  border: 0;
  background: #ffffff;
  cursor: pointer;
  user-select: none;
  overflow: hidden;
  border-radius: 12px;
}

.fm-ft2__tile {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--red);
}

.fm-ft2__svg {
  display: block;
  width: 100%;
  height: 100%;
}

.fm-ft2__gear-spin {
  transform-origin: 0 0;
  animation: fm-ft2-gear 14s linear infinite;
}
@keyframes fm-ft2-gear {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.fm-ft2__hint {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--subtle);
}

/* ============ LINK COLUMNS ============ */
.fm-ft2__cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem 1.5rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

.fm-ft2__col-h {
  margin: 0 0 0.85rem;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--subtle);
}

.fm-ft2__col li + li {
  margin-top: 0.55rem;
}

.fm-ft2__link {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink);
  transition: color 0.2s var(--ease);
}

.fm-ft2__link:hover {
  color: var(--red);
}

/* ============ CLOCKOUT-STYLE BOTTOM SECTION ============ */
.fm-ft2__outro {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

.fm-ft2__outro-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.fm-ft2__tagline {
  margin: 0;
  max-width: 24rem;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--muted);
}

.fm-ft2__socials {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.fm-ft2 a.fm-ft2__soc-btn {
  display: grid;
  place-items: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 9px;
  background: var(--ink);
  color: #ffffff;
  transition: background 0.25s var(--ease), transform 0.25s var(--ease);
}

.fm-ft2 a.fm-ft2__soc-btn:hover {
  background: var(--red);
  transform: translateY(-2px);
}

/* Cropped Emblem + Condensed Brand Lockup */
.fm-ft2__lockup {
  display: flex;
  align-items: flex-end;
  gap: clamp(0.75rem, 2.4vw, 2.25rem);
  margin-top: 2.25rem;
  margin-bottom: clamp(-1.1rem, -2.6vw, -2.4rem);
  user-select: none;
  overflow: hidden;
}

.fm-ft2__emblem {
  flex-shrink: 0;
  width: clamp(3.6rem, 11vw, 10.5rem);
  height: clamp(3.6rem, 11vw, 10.5rem);
  border-radius: 50%;
  background: var(--red);
  display: grid;
  place-items: center;
  overflow: hidden;
}

.fm-ft2__emblem svg {
  width: 72%;
  height: 72%;
  transition: transform 0.9s var(--ease);
}

.fm-ft2__lockup:hover .fm-ft2__emblem svg {
  transform: rotate(90deg);
}

.fm-ft2__brand-big {
  margin: 0;
  font-size: clamp(2.4rem, 10vw, 9.8rem);
  font-weight: 800;
  line-height: 0.78;
  letter-spacing: -0.055em;
  color: var(--ink);
  white-space: nowrap;
  transform: scaleY(1.12);
  transform-origin: bottom left;
}

/* ============ RESPONSIVE ============ */
@media (min-width: 480px) {
  .fm-ft2__people {
    grid-template-columns: repeat(2, minmax(0, max-content));
  }
}

@media (min-width: 900px) {
  .fm-ft2__inner {
    padding: 4.25rem 3rem 0;
  }

  .fm-ft2__top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
    gap: 4.5rem;
  }

  .fm-ft2__mosaic-wrap {
    align-items: flex-end;
  }

  .fm-ft2__cols {
    grid-template-columns: repeat(3, minmax(0, 14rem));
    gap: 2rem;
    margin-top: 3.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-ft2__dot,
  .fm-ft2__gear-spin {
    animation: none;
  }
  .fm-ft2__top-btn:hover,
  .fm-ft2 a.fm-ft2__soc-btn:hover,
  .fm-ft2__lockup:hover .fm-ft2__emblem svg {
    transform: none;
  }
}
`;

function ContactCopy() {
  const reduce = useReducedMotion();
  const [solved, setSolved] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const { time, isOpen } = useRajkotStatus();
  const tiles = solved || reduce ? SOLVED_TILES : SCRAMBLED_TILES;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const toTop = () =>
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <>
      <style>{STYLES}</style>

      <footer className="fm-ft2">
        <div className="fm-ft2__inner">
          {/* ============ TOP WIDGETS BAR ============ */}
          <div className="fm-ft2__widgets">
            <div className="fm-ft2__widget-group">
              <span className="fm-ft2__pill">
                <span
                  className={`fm-ft2__dot ${isOpen ? "" : "is-closed"}`}
                  aria-hidden="true"
                />
                <span>
                  Rajkot IST {time || "—"} •{" "}
                  {isOpen ? "Workshop Open" : "WhatsApp Active"}
                </span>
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`fm-ft2__copy-btn ${copied ? "is-copied" : ""}`}
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    {copied ? "Copied Email ✓" : `Copy ${EMAIL}`}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <button
              type="button"
              onClick={toTop}
              className="fm-ft2__top-btn"
            >
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </div>

          {/* ============ TOP: STORY + MOSAIC ============ */}
          <div className="fm-ft2__top">
            <div className="fm-ft2__story">
              <div>
                <h2 className="fm-ft2__title">
                  About
                  <br />
                  FastMake
                </h2>

                <p className="fm-ft2__lead">Built in Rajkot since 2000.</p>

                <p className="fm-ft2__p">
                  Krishna Enterprise manufactures Electric Motors, Buff
                  Polishers, Belt Grinders, and Bench Grinders under the
                  FastMake brand. Every machine is wound with 100% copper,
                  balanced in-house, and tested for continuous industrial
                  duty.
                </p>

                <p className="fm-ft2__p">
                  Operating from Kotharia Industrial Area, Rajkot, we supply
                  dependable workshop machinery across India—backed by direct,
                  responsive support from the people who build it.
                </p>
              </div>

              <div className="fm-ft2__people">
                {CONTACTS.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="fm-ft2__person"
                    {...(c.ext
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="fm-ft2__person-name">{c.label}</span>
                    <span className="fm-ft2__person-role">{c.role}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="fm-ft2__mosaic-wrap">
              <button
                type="button"
                className="fm-ft2__mosaic"
                aria-label="FastMake gear mosaic"
                aria-pressed={solved}
                onMouseEnter={() => setSolved(true)}
                onMouseLeave={() => setSolved(false)}
                onClick={() => setSolved((s) => !s)}
              >
                {tiles.map((tileId) => (
                  <motion.div
                    key={tileId}
                    layout={!reduce}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 26,
                    }}
                    className="fm-ft2__tile"
                  >
                    <GearTile tileId={tileId} spinning={solved && !reduce} />
                  </motion.div>
                ))}
              </button>
              <span className="fm-ft2__hint">
                {solved
                  ? "Assembled • Gear Running"
                  : "Hover or tap to assemble"}
              </span>
            </div>
          </div>

          {/* ============ LINK COLUMNS ============ */}
          <div className="fm-ft2__cols">
            {COLUMNS.map((col) => (
              <div className="fm-ft2__col" key={col.heading}>
                <h3 className="fm-ft2__col-h">{col.heading}</h3>
                <ul>
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.to ? (
                        <Link to={item.to} className="fm-ft2__link">
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="fm-ft2__link"
                          {...(item.ext
                            ? {
                                target: "_blank",
                                rel: "noopener noreferrer",
                              }
                            : {})}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ============ CLOCKOUT-STYLE OUTRO + CROPPED LOCKUP ============ */}
          <div className="fm-ft2__outro">
            <div className="fm-ft2__outro-row">
              <p className="fm-ft2__tagline">
                © {new Date().getFullYear()} Krishna Enterprise (FastMake) — ISO
                9001:2015 certified industrial motors &amp; grinders, made in
                Rajkot since 2000.
              </p>

              <div className="fm-ft2__socials" aria-label="Quick contact links">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-ft2__soc-btn"
                  aria-label="WhatsApp"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </a>
                <a
                  href={`tel:${PHONE_1}`}
                  className="fm-ft2__soc-btn"
                  aria-label="Call us"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="fm-ft2__soc-btn"
                  aria-label="Email us"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fm-ft2__soc-btn"
                  aria-label="Google Maps"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="fm-ft2__lockup" aria-hidden="true">
              <div className="fm-ft2__emblem">
                <svg viewBox="0 0 240 240" fill="none">
                  <g transform="translate(120, 120)" fill="#ffffff">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <rect
                        key={deg}
                        x="-16"
                        y="-108"
                        width="32"
                        height="34"
                        rx="5"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle cx="0" cy="0" r="84" />
                    <circle cx="0" cy="0" r="52" fill="#e10600" />
                    {[0, 90].map((deg) => (
                      <rect
                        key={deg}
                        x="-10"
                        y="-56"
                        width="20"
                        height="112"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle cx="0" cy="0" r="26" fill="#ffffff" />
                    <circle cx="0" cy="0" r="11" fill="#e10600" />
                  </g>
                </svg>
              </div>
              <p className="fm-ft2__brand-big">FastMake</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default ContactCopy;
