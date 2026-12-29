// src/HomePage/MainPage.jsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  animate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import SEO from "../components/SEO";
import HeroBg from "./NewWp.webp";
import "./Hero.css";

const EASE = [0.22, 1, 0.36, 1];

const headlineLines = ["Innovation", "That Shapes", "Tomorrow"];

const specs = [
  { label: "Established", value: "2000", count: true },
  { label: "Standard", value: "ISO 9001:2015" },
  { label: "Winding", value: "100% Copper" },
];

/* ---- Eager module-level preload + GPU bitmap decode ---- */
let heroImageDecoded = false;
let heroPreloadPromise = null;

function warmHeroImage() {
  if (typeof window === "undefined") return Promise.resolve();
  if (heroImageDecoded) return Promise.resolve();
  if (heroPreloadPromise) return heroPreloadPromise;

  // Hint the browser's preload scanner immediately
  if (!document.querySelector(`link[rel="preload"][href="${HeroBg}"]`)) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = HeroBg;
    link.fetchPriority = "high";
    document.head.appendChild(link);
  }

  heroPreloadPromise = new Promise((resolve) => {
    const img = new Image();
    img.fetchPriority = "high";
    img.decoding = "sync";
    img.src = HeroBg;

    const finish = () => {
      heroImageDecoded = true;
      resolve();
    };

    if (typeof img.decode === "function") {
      img.decode().then(finish).catch(() => {
        if (img.complete) finish();
        else {
          img.onload = finish;
          img.onerror = finish;
        }
      });
    } else if (img.complete) {
      finish();
    } else {
      img.onload = finish;
      img.onerror = finish;
    }
  });

  return heroPreloadPromise;
}

// Kick off image fetch + decode the instant this chunk evaluates
warmHeroImage();

/* Counts up cleanly with tabular-nums once the hero is ready */
function CountUp({ to, from = 1900, delay = 0.65, duration = 1.35, reduce, ready }) {
  const mv = useMotionValue(reduce ? to : from);
  const text = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    if (reduce || !ready) return undefined;
    const controls = animate(mv, to, { duration, delay, ease: EASE });
    return () => controls.stop();
  }, [mv, to, delay, duration, reduce, ready]);

  return (
    <motion.span style={{ fontVariantNumeric: "tabular-nums" }}>
      {text}
    </motion.span>
  );
}

function MainPage() {
  const reduce = Boolean(useReducedMotion());
  const heroRef = useRef(null);
  const [ready, setReady] = useState(() => reduce || heroImageDecoded);

  /* Gate intro choreography on decoded image (850ms cap so slow 3G never stalls) */
  useEffect(() => {
    if (reduce || ready) return undefined;
    let active = true;

    const fallbackTimer = window.setTimeout(() => {
      if (active) setReady(true);
    }, 850);

    warmHeroImage().then(() => {
      if (active) {
        window.clearTimeout(fallbackTimer);
        setReady(true);
      }
    });

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
    };
  }, [reduce, ready]);

  /* ---- scroll parallax ---- */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-26%"]);

  /* ---- mouse-only parallax on the photo ---- */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 20, mass: 0.55 });
  const sy = useSpring(my, { stiffness: 55, damping: 20, mass: 0.55 });

  /* ---- subtle magnetic pull on the circular CTA ---- */
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const sBtnX = useSpring(btnX, { stiffness: 260, damping: 20, mass: 0.4 });
  const sBtnY = useSpring(btnY, { stiffness: 260, damping: 20, mass: 0.4 });

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -20);
    my.set(((e.clientY - r.top) / r.height - 0.5) * -12);
  };

  const onLeave = (e) => {
    if (e.pointerType !== "mouse") return;
    mx.set(0);
    my.set(0);
  };

  const onBtnMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    btnX.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    btnY.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };

  const onBtnLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  const specContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } },
  };
  const specItem = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  const animState = ready ? "show" : "hidden";

  return (
    <>
      <SEO
        title="Krishna Enterprise Rajkot | Electric Motors, Buff Polishers & Grinders (FastMake)"
        description="Krishna Enterprise (FastMake) — Manufacturer of Electric Motors, Buff Polishers, Belt Grinders & Bench Grinders in Rajkot, Gujarat."
        keywords="Krishna Enterprise Rajkot, FastMake, Electric Motors Rajkot, Buff Polishers, Belt Grinders, Bench Grinders"
        path="/"
      />

      <section
        ref={heroRef}
        className="hero"
        aria-label="Krishna Enterprise hero"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {/* Background photo: decoded first, then smooth zoom-out + parallax */}
        <motion.div
          className="hero__bg-wrap"
          style={
            reduce
              ? undefined
              : { y: bgY, scale: bgScale, willChange: "transform" }
          }
        >
          <motion.img
            className="hero__bg"
            src={HeroBg}
            alt="FastMake industrial bench grinder made by Krishna Enterprise in Rajkot"
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            onLoad={() => {
              heroImageDecoded = true;
              setReady(true);
            }}
            initial={reduce ? false : { scale: 1.09, opacity: 0 }}
            animate={
              ready ? { scale: 1, opacity: 1 } : { scale: 1.09, opacity: 0 }
            }
            transition={{ duration: 1.35, ease: EASE }}
            style={
              reduce
                ? undefined
                : { x: sx, y: sy, willChange: "transform, opacity" }
            }
          />
        </motion.div>

        {/* Specular light sweep timed to cross the freshly revealed machine */}
        {!reduce && (
          <motion.div
            className="hero__sweep"
            aria-hidden="true"
            initial={{ x: "-120%", opacity: 0 }}
            animate={
              ready
                ? { x: "160%", opacity: [0, 1, 1, 0] }
                : { x: "-120%", opacity: 0 }
            }
            transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          />
        )}

        {/* Copy */}
        <div className="hero__content">
          <motion.div
            className="hero__copy"
            style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
          >
            <motion.p
              className="hero__eyebrow"
              initial={reduce ? false : { opacity: 0, x: -14 }}
              animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            >
              <motion.span
                className="hero__eyebrow-dot"
                animate={
                  reduce || !ready
                    ? undefined
                    : { scale: [1, 1.5, 1], opacity: [1, 0.55, 1] }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              FastMake Industrial Series
            </motion.p>

            <h1 className="hero__title">
              {headlineLines.map((line, i) => (
                <span className="hero__line-mask" key={line}>
                  <motion.span
                    className="hero__line"
                    initial={reduce ? false : { y: "108%", rotate: 1.8 }}
                    animate={
                      ready
                        ? { y: "0%", rotate: 0 }
                        : { y: "108%", rotate: 1.8 }
                    }
                    transition={{
                      duration: 0.85,
                      delay: 0.2 + i * 0.09,
                      ease: EASE,
                    }}
                  >
                    {line}
                    {i === headlineLines.length - 1 && (
                      <motion.span
                        className="hero__dot"
                        initial={reduce ? false : { scale: 0, opacity: 0 }}
                        animate={
                          ready
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0, opacity: 0 }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 16,
                          delay: 0.78,
                        }}
                      >
                        .
                      </motion.span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Pure transform + opacity (no GPU-stuttering blur filter) */}
            <motion.p
              className="hero__lead"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
            >
              Electric motors, buff polishers, and heavy-duty grinders engineered by
              Krishna Enterprise for continuous workshop performance.
            </motion.p>
          </motion.div>
        </div>

        {/* Spec card */}
        <motion.div
          className="hero__specs"
          style={reduce ? undefined : { y: cardY }}
          initial={reduce ? false : { opacity: 0, x: -36 }}
          animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
          transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
        >
          <motion.dl
            className="hero__specs-grid"
            variants={specContainer}
            initial={reduce ? false : "hidden"}
            animate={animState}
          >
            {specs.map((s) => (
              <motion.div className="hero__spec" key={s.label} variants={specItem}>
                <dt>{s.label}</dt>
                <dd>
                  {s.count ? (
                    <CountUp to={2000} reduce={reduce} ready={ready} />
                  ) : (
                    s.value
                  )}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Magnetic Next button */}
        <motion.div
          className="hero__next"
          style={reduce ? undefined : { x: sBtnX, y: sBtnY }}
          onPointerMove={onBtnMove}
          onPointerLeave={onBtnLeave}
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.88 }}
          whileHover={reduce ? undefined : { scale: 1.07 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
        >
          {!reduce && <span className="hero__next-ring" aria-hidden="true" />}
          <Link
            to="/Products"
            className="hero__next-circle"
            aria-label="Explore FastMake Products"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 5L16 12L9 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>
      </section>
    </>
  );
}

export default MainPage;
