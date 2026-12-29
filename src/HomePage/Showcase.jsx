import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import motorImg from "./motor.webp";
import grinderImg from "./grinder.webp";
import beltImg from "./belt.webp";
import polisherImg from "./polisher.webp";
import "./Showcase.css";

const EASE = [0.22, 1, 0.36, 1];

const CARDS = [
  {
    key: "motors",
    code: "Motors",
    title: "Induction Motors",
    subtitle: "E-Class, A-Class & Flange Mount",
    description:
      "Copper-wound motors engineered for steady torque, low heat rise, and continuous workshop duty.",
    image: motorImg,
    w: 694,
    h: 646,
    to: "/Products",
  },
  {
    key: "grinders",
    code: "Grinders",
    title: "Bench, Pipe & Shaft Grinders",
    subtitle: "Two & Four Bearing Models",
    description:
      "Heavy cast housings and balanced spindles built for accurate grinding and clean workshop operation.",
    image: grinderImg,
    w: 923,
    h: 605,
    to: "/Products",
  },
  {
    key: "belt",
    code: "Belt line",
    title: "Abrasive Belt & Sanders",
    subtitle: "Single & Double Side Units",
    description:
      "Stable belt tracking and rugged frames for fast stock removal, deburring, and surface prep.",
    image: beltImg,
    w: 1073,
    h: 391,
    to: "/Products",
  },
  {
    key: "polishers",
    code: "Polishers",
    title: "Buff Polishers & Combos",
    subtitle: "Single, Two & Three Phase",
    description:
      "Smooth high-speed finishing for hardware, sanitaryware, and industrial metal fabrication.",
    image: polisherImg,
    w: 1080,
    h: 559,
    to: "/Products",
  },
];

const STATS = [
  { end: 1996, suffix: "", format: false, label: "Established in Rajkot" },
  { end: 3000, suffix: "+", format: true, label: "Projects completed" },
  { end: 50, suffix: "+", format: true, label: "Expert workers" },
  { end: 60000, suffix: "+", format: true, label: "Happy clients" },
];

/* Counts up once, when it scrolls into view */
function CountUp({ to, format, delay = 0, reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(reduce ? to : 0);
  const text = useTransform(mv, (v) => {
    const n = Math.round(v);
    return format ? n.toLocaleString("en-IN") : String(n);
  });

  useEffect(() => {
    if (reduce || !inView) return undefined;
    const controls = animate(mv, to, { duration: 2.2, delay, ease: EASE });
    return () => controls.stop();
  }, [inView, mv, to, delay, reduce]);

  return (
    <span ref={ref}>
      <motion.span>{text}</motion.span>
    </span>
  );
}

/* One bento card: cursor-follow glow + product that drifts with the mouse */
function BentoCard({ card, index, reduce }) {
  const ref = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 110, damping: 16, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 110, damping: 16, mass: 0.6 });
  const x = useTransform(sx, [-1, 1], [-16, 16]);
  const y = useTransform(sy, [-1, 1], [-10, 10]);
  const rotate = useTransform(sx, [-1, 1], [-2.2, 2.2]);

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--mx", `${nx * 100}%`);
    ref.current.style.setProperty("--my", `${ny * 100}%`);
    px.set((nx - 0.5) * 2);
    py.set((ny - 0.5) * 2);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      className={`fm-sc__cell fm-sc__cell--${card.key}`}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: index * 0.09, ease: EASE }}
    >
      <Link
        ref={ref}
        to={card.to}
        className="fm-sc__card"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-label={`${card.title}: view products`}
      >
        <span className="fm-sc__glow" aria-hidden="true" />

        <div className="fm-sc__card-head">
          <span className="fm-sc__code">{card.code}</span>
          <span className="fm-sc__arrow" aria-hidden="true">↗</span>
        </div>

        <div className="fm-sc__card-text">
          <h3 className="fm-sc__card-title">{card.title}</h3>
          <p className="fm-sc__card-sub">{card.subtitle}</p>
          <p className="fm-sc__card-desc">{card.description}</p>
        </div>

        <motion.img
          className="fm-sc__card-img"
          src={card.image}
          alt={`${card.title} by FastMake`}
          width={card.w}
          height={card.h}
          loading="lazy"
          decoding="async"
          style={reduce ? undefined : { x, y, rotate }}
        />
      </Link>
    </motion.div>
  );
}

function Showcase() {
  const reduce = useReducedMotion();

  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <section className="fm-sc" aria-label="Krishna Fast Make showcase">
      <div className="fm-sc__inner">
        {/* ---------- Header ---------- */}
        <div className="fm-sc__head">
          <motion.div {...rise()}>
            <div className="fm-sc__tag">
              <span className="fm-sc__pulse" aria-hidden="true" />
              <span>Krishna Enterprise • Rajkot</span>
            </div>
            <h2 className="fm-sc__heading">
              Built for heavy
              <br />
              shop floors<span className="fm-sc__red">.</span>
            </h2>
          </motion.div>

          <motion.div className="fm-sc__head-side" {...rise(0.1)}>
            <p className="fm-sc__copy">
               <strong>FastMake </strong> manufactures
              electric motors, buff polishers, belt grinders, and bench grinders
              from Kotharia Industrial Area, Rajkot, tested for long service life
              across India.
            </p>
            <div className="fm-sc__btns">
              <Link to="/Products" className="fm-sc__btn">
                <span>View all products</span>
                <span className="fm-sc__btn-ico" aria-hidden="true">↗</span>
              </Link>
              <Link to="/Contact" className="fm-sc__link">Request a quote</Link>
            </div>
          </motion.div>
        </div>

        {/* ---------- Bento grid (swipeable row on phones) ---------- */}
        <div className="fm-sc__bento">
          {CARDS.map((card, i) => (
            <BentoCard key={card.key} card={card} index={i} reduce={reduce} />
          ))}
        </div>

        {/* ---------- Stats ---------- */}
        <motion.div className="fm-sc__stats" {...rise()}>
          {STATS.map((item, idx) => (
            <div className="fm-sc__stat" key={item.label}>
              <div className="fm-sc__stat-num">
                <CountUp to={item.end} format={item.format} delay={idx * 0.1} reduce={reduce} />
                {item.suffix && <span className="fm-sc__red">{item.suffix}</span>}
              </div>
              <p className="fm-sc__stat-label">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Showcase;