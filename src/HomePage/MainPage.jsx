import { useEffect, useRef } from "react";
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
// new function1
/* Counts up to the year when it appears */
function CountUp({ to, from = 1900, delay = 1.1, duration = 1.7, reduce }) {
  const mv = useMotionValue(reduce ? to : from);
  const text = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    if (reduce) return undefined;
    const controls = animate(mv, to, { duration, delay, ease: EASE });
    return () => controls.stop();
  }, [mv, to, delay, duration, reduce]);

  return <motion.span>{text}</motion.span>;
}

function MainPage() {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);

  /* ---- scroll parallax ---- */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  /* ---- mouse parallax on the photo ---- */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * -22);
    my.set(((e.clientY - r.top) / r.height - 0.5) * -14);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const specContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.95 } },
  };
  const specItem = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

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
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {/* Background photo: intro zoom-out + scroll parallax + mouse parallax */}
        <motion.div className="hero__bg-wrap" style={reduce ? undefined : { y: bgY, scale: bgScale }}>
          <motion.img
            className="hero__bg"
            src={HeroBg}
            alt="FastMake industrial bench grinder made by Krishna Enterprise in Rajkot"
            fetchPriority="high"
            decoding="async"
            initial={reduce ? false : { scale: 1.14, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.9, ease: EASE }}
            style={reduce ? undefined : { x: sx, y: sy }}
          />
        </motion.div>

        {/* soft light sweep across the photo on load */}
        {!reduce && (
          <motion.div
            className="hero__sweep"
            aria-hidden="true"
            initial={{ x: "-120%" }}
            animate={{ x: "160%" }}
            transition={{ duration: 1.6, delay: 0.5, ease: "easeInOut" }}
          />
        )}

        {/* Copy */}
        <div className="hero__content">
          <motion.div className="hero__copy" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
            <motion.p
              className="hero__eyebrow"
              initial={reduce ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            >
              <motion.span
                className="hero__eyebrow-dot"
                animate={reduce ? undefined : { scale: [1, 1.55, 1], opacity: [1, 0.55, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              FastMake Industrial Series
            </motion.p>

            <h1 className="hero__title">
              {headlineLines.map((line, i) => (
                <span className="hero__line-mask" key={line}>
                  <motion.span
                    className="hero__line"
                    initial={reduce ? false : { y: "110%", rotate: 2.5 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ duration: 0.95, delay: 0.45 + i * 0.12, ease: EASE }}
                  >
                    {line}
                    {i === headlineLines.length - 1 && (
                      <motion.span
                        className="hero__dot"
                        initial={reduce ? false : { scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 14, delay: 1.25 }}
                      >
                        .
                      </motion.span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="hero__lead"
              initial={reduce ? false : { opacity: 0, y: 22, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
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
          initial={reduce ? false : { opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
        >
          <motion.dl
            className="hero__specs-grid"
            variants={specContainer}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            {specs.map((s) => (
              <motion.div className="hero__spec" key={s.label} variants={specItem}>
                <dt>{s.label}</dt>
                <dd>{s.count ? <CountUp to={2000} reduce={reduce} /> : s.value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Next button */}
        <motion.div
          className="hero__next"
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.35 }}
          whileHover={reduce ? undefined : { scale: 1.08 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
        >
          {!reduce && <span className="hero__next-ring" aria-hidden="true" />}
          <Link to="/Products" className="hero__next-circle" aria-label="Explore FastMake Products">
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