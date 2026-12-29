// FILE: src/HomePage/IndustriesCarousel.jsx
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const DRAG_THRESHOLD = 5;

const DEFAULT_ITEMS = [
  {
    title: "Automobile",
    machines: "Belt grinders, bench grinders, electric motors",
    image:
      "https://images.pexels.com/photos/5158155/pexels-photo-5158155.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Textile",
    machines: "AC electric motors, bench grinders",
    image:
      "https://images.pexels.com/photos/16176408/pexels-photo-16176408.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Switchgear",
    machines: "Bench grinders, belt sanders, electric motors",
    image:
      "https://images.pexels.com/photos/35573433/pexels-photo-35573433.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Steel",
    machines: "Heavy belt grinders, four-bearing grinders",
    image:
      "https://images.pexels.com/photos/34083297/pexels-photo-34083297.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Hardware",
    machines: "Buff polishers, bench grinders, belt grinders",
    image:
      "https://images.pexels.com/photos/16515/pexels-photo-16515.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Bathware",
    machines: "Buff polishers, grinder-cum-polishers",
    image:
      "https://images.pexels.com/photos/30560253/pexels-photo-30560253.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Shipping",
    machines: "Heavy grinders, electric motors",
    image:
      "https://images.pexels.com/photos/4940270/pexels-photo-4940270.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Railways",
    machines: "Heavy bench grinders, electric motors",
    image:
      "https://images.pexels.com/photos/27617769/pexels-photo-27617769.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Power Generation",
    machines: "AC electric motors, heavy bench grinders",
    image:
      "https://images.pexels.com/photos/10165700/pexels-photo-10165700.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Oil",
    machines: "AC electric motors, heavy belt grinders",
    image:
      "https://images.pexels.com/photos/36594202/pexels-photo-36594202.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Iron",
    machines: "Extra heavy grinders, abrasive belt grinders",
    image:
      "https://images.pexels.com/photos/27084613/pexels-photo-27084613.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Gas Industry",
    machines: "AC electric motors, bench grinders",
    image:
      "https://images.pexels.com/photos/38601485/pexels-photo-38601485.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
  {
    title: "Fertilizer",
    machines: "AC electric motors, flexible grinders",
    image:
      "https://images.pexels.com/photos/13565263/pexels-photo-13565263.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000",
  },
];

const HEADER_VARIANTS = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const MASK_LINE_VARIANTS = {
  hidden: { y: "112%" },
  show: {
    y: "0%",
    transition: { duration: 0.95, ease: EASE },
  },
};

const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

const TRACK_VARIANTS = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

const STYLES = `
.fm-ind {
  --fm-ind-bg: #ededeb;
  --fm-ind-ink: #0b0b0b;
  --fm-ind-red: #e10600;
  --fm-ind-surface: #f7f6f3;
  --fm-ind-hairline: rgba(11, 11, 11, 0.11);
  --fm-ind-muted: rgba(11, 11, 11, 0.66);
  --fm-ind-white: #fff;
  --fm-ind-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --fm-ind-pad: 1.25rem;
  --fm-ind-gap: 0.9rem;

  width: 100%;
  background: var(--fm-ind-bg);
  color: var(--fm-ind-ink);
  padding: 5rem 0;
  overflow-x: clip;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Inter", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.fm-ind *,
.fm-ind *::before,
.fm-ind *::after {
  box-sizing: border-box;
}

:where(.fm-ind a) {
  color: inherit;
  text-decoration: none;
}

:where(.fm-ind button) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
}

:where(.fm-ind h2, .fm-ind h3, .fm-ind p) {
  margin: 0;
}

.fm-ind__header {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto 2.5rem;
  padding: 0 var(--fm-ind-pad);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.fm-ind__header-left {
  min-width: 0;
}

.fm-ind__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.17em;
  color: var(--fm-ind-red);
}

.fm-ind__eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--fm-ind-red);
  flex-shrink: 0;
}

.fm-ind__title {
  font-size: clamp(2.25rem, 5vw, 4.25rem);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 0.98;
  color: var(--fm-ind-ink);
}

.fm-ind__mask {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
}

.fm-ind__mask-inner {
  display: block;
}

.fm-ind__dot {
  color: var(--fm-ind-red);
}

.fm-ind__intro {
  margin-top: 1.25rem;
  max-width: 30rem;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--fm-ind-muted);
}

.fm-ind__controls {
  display: none;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.fm-ind__btn-group {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}

.fm-ind__btn {
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  border: 1px solid var(--fm-ind-hairline);
  background: var(--fm-ind-white);
  color: var(--fm-ind-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.25s var(--fm-ind-ease), color 0.25s var(--fm-ind-ease), border-color 0.25s var(--fm-ind-ease), opacity 0.25s var(--fm-ind-ease);
}

.fm-ind__btn:disabled {
  opacity: 0.35;
  pointer-events: none;
}

.fm-ind__btn:focus-visible {
  outline: 2px solid var(--fm-ind-red);
  outline-offset: 3px;
}

.fm-ind__counter {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--fm-ind-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fm-ind__track {
  display: flex;
  gap: var(--fm-ind-gap);
  width: 100%;
  overflow-x: auto;
  overflow-y: visible;
  scroll-snap-type: x mandatory;
  scroll-padding-left: var(--fm-ind-pad);
  padding: 10px var(--fm-ind-pad) 34px;
  scrollbar-width: none;
  -ms-overflow-style: none;
  overscroll-behavior-x: contain;
  user-select: none;
  -webkit-user-select: none;
}

.fm-ind__track::-webkit-scrollbar {
  display: none;
}

.fm-ind__track:focus-visible {
  outline: 2px solid var(--fm-ind-red);
  outline-offset: -2px;
}

.fm-ind__track.is-dragging {
  scroll-snap-type: none;
  cursor: grabbing;
}

.fm-ind__track.is-dragging * {
  cursor: grabbing;
}

.fm-ind__slide {
  flex: 0 0 min(78vw, 20rem);
  min-width: 0;
  scroll-snap-align: start;
}

.fm-ind__card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 1.25rem;
  border-radius: 24px;
  background: var(--fm-ind-surface);
  overflow: hidden;
  box-shadow: 0 22px 40px -28px rgba(11, 11, 11, 0.3);
  transition: transform 0.45s var(--fm-ind-ease);
}

.fm-ind__card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(to bottom, transparent 45%, rgba(11, 11, 11, 0.72) 100%);
  pointer-events: none;
}

.fm-ind__card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(11, 11, 11, 0.1);
  pointer-events: none;
}

.fm-ind__card:focus-visible {
  outline: 2px solid var(--fm-ind-red);
  outline-offset: 3px;
}

.fm-ind__img {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
  transition: transform 0.9s var(--fm-ind-ease);
}

.fm-ind__card-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.fm-ind__index {
  display: inline-flex;
  align-items: center;
  padding: 0.34rem 0.68rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: var(--fm-ind-ink);
  font-size: 0.66rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.12em;
  font-variant-numeric: tabular-nums;
}

.fm-ind__arrow {
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 999px;
  background: var(--fm-ind-white);
  color: var(--fm-ind-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.35s var(--fm-ind-ease), color 0.35s var(--fm-ind-ease);
}

.fm-ind__arrow svg {
  display: block;
  transition: transform 0.35s var(--fm-ind-ease);
}

.fm-ind__card-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
  min-width: 0;
}

.fm-ind__card-title {
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--fm-ind-white);
}

.fm-ind__card-machines {
  font-size: 0.78rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.7);
}

.fm-ind__progress-wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 var(--fm-ind-pad);
}

.fm-ind__progress-track {
  position: relative;
  width: 100%;
  height: 2px;
  background: var(--fm-ind-hairline);
  border-radius: 999px;
  overflow: hidden;
}

.fm-ind__progress-thumb {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--fm-ind-ink);
  border-radius: 999px;
  transform-origin: 0 50%;
}

.fm-ind--reduced .fm-ind__btn,
.fm-ind--reduced .fm-ind__card,
.fm-ind--reduced .fm-ind__img,
.fm-ind--reduced .fm-ind__arrow,
.fm-ind--reduced .fm-ind__arrow svg {
  transition: none;
}

@media (hover: hover) and (pointer: fine) {
  .fm-ind__track {
    cursor: grab;
  }

  .fm-ind__btn:not(:disabled):hover {
    background: var(--fm-ind-ink);
    border-color: var(--fm-ind-ink);
    color: var(--fm-ind-white);
  }

  .fm-ind:not(.fm-ind--reduced) .fm-ind__card:hover {
    transform: translateY(-6px);
  }

  .fm-ind:not(.fm-ind--reduced) .fm-ind__card:hover .fm-ind__img {
    transform: scale(1.06);
  }

  .fm-ind__card:hover .fm-ind__arrow {
    background: var(--fm-ind-red);
    color: var(--fm-ind-white);
  }

  .fm-ind:not(.fm-ind--reduced) .fm-ind__card:hover .fm-ind__arrow svg {
    transform: rotate(45deg);
  }
}

@media (min-width: 960px) {
  .fm-ind {
    --fm-ind-pad: 3rem;
    --fm-ind-gap: 1.25rem;
    padding: 7rem 0;
  }

  .fm-ind__header {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    margin-bottom: 3rem;
  }

  .fm-ind__controls {
    display: flex;
  }

  .fm-ind__track {
    padding-left: max(var(--fm-ind-pad), calc((100% - 1360px) / 2 + var(--fm-ind-pad)));
    padding-right: var(--fm-ind-pad);
    scroll-padding-left: max(var(--fm-ind-pad), calc((100% - 1360px) / 2 + var(--fm-ind-pad)));
  }

  .fm-ind__slide {
    flex: 0 0 clamp(15rem, 23vw, 21rem);
  }

  .fm-ind__card {
    padding: 1.35rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fm-ind__btn,
  .fm-ind__card,
  .fm-ind__img,
  .fm-ind__arrow,
  .fm-ind__arrow svg {
    transition: none;
  }

  .fm-ind__card:hover {
    transform: none;
  }

  .fm-ind__card:hover .fm-ind__img {
    transform: none;
  }

  .fm-ind__card:hover .fm-ind__arrow svg {
    transform: none;
  }
}
`;

function formatIndex(num) {
  return String(num).padStart(2, "0");
}

function IndustriesCarousel({
  eyebrow = "Industries",
  title = "Industries we serve.",
  intro = "From hardware and bathware finishing to steel, rail, power and heavy industry, FastMake machines run wherever metal is ground, polished or driven.",
  items = DEFAULT_ITEMS,
}) {
  const titleId = useId();
  const reduce = Boolean(useReducedMotion());

  const trackRef = useRef(null);
  const progressTrackRef = useRef(null);
  const rafRef = useRef(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    captured: false,
    pointerId: null,
    startX: 0,
    startScrollLeft: 0,
  });
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef(null);

  const thumbX = useMotionValue(0);
  const thumbScale = useMotionValue(1);

  const [navState, setNavState] = useState({
    index: 0,
    canPrev: false,
    canNext: items.length > 1,
  });

  const total = items.length;
  const cleanTitle = typeof title === "string" ? title.replace(/\.+$/, "") : title;

  const updateMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const visibleFraction = scrollWidth > 0 ? Math.min(1, clientWidth / scrollWidth) : 1;
    const progressWidth = progressTrackRef.current?.clientWidth ?? clientWidth;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollLeft / maxScroll)) : 0;

    thumbScale.set(visibleFraction);
    thumbX.set(progress * progressWidth * (1 - visibleFraction));

    const slides = track.querySelectorAll("[data-ind-slide]");
    let firstVisible = 0;

    if (slides.length > 0) {
      const trackRect = track.getBoundingClientRect();
      let found = -1;
      let fallbackIndex = 0;
      let fallbackDist = Infinity;

      for (let i = 0; i < slides.length; i += 1) {
        const rect = slides[i].getBoundingClientRect();
        if (rect.left >= trackRect.left - 2 && rect.right <= trackRect.right + 2) {
          found = i;
          break;
        }
        const dist = Math.abs(rect.left - trackRect.left);
        if (dist < fallbackDist) {
          fallbackDist = dist;
          fallbackIndex = i;
        }
      }

      firstVisible = found >= 0 ? found : fallbackIndex;
    }

    const nextCanPrev = scrollLeft > 2;
    const nextCanNext = scrollLeft < maxScroll - 2;

    setNavState((prev) =>
      prev.index === firstVisible &&
      prev.canPrev === nextCanPrev &&
      prev.canNext === nextCanNext
        ? prev
        : {
            index: firstVisible,
            canPrev: nextCanPrev,
            canNext: nextCanNext,
          }
    );
  }, [thumbScale, thumbX]);

  const scheduleMetrics = useCallback(() => {
    if (rafRef.current != null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateMetrics();
    });
  }, [updateMetrics]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    updateMetrics();

    const onScroll = () => {
      scheduleMetrics();
    };

    track.addEventListener("scroll", onScroll, { passive: true });

    let observer;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        scheduleMetrics();
      });
      observer.observe(track);
      if (progressTrackRef.current) {
        observer.observe(progressTrackRef.current);
      }
    } else {
      window.addEventListener("resize", scheduleMetrics);
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      if (observer) {
        observer.disconnect();
      } else {
        window.removeEventListener("resize", scheduleMetrics);
      }
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (suppressTimerRef.current != null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
    };
  }, [scheduleMetrics, updateMetrics, total]);

  const getStep = () => {
    const track = trackRef.current;
    if (!track) return 0;

    const slides = track.querySelectorAll("[data-ind-slide]");
    if (slides.length >= 2) {
      return slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    }
    if (slides.length === 1) {
      const gap = parseFloat(window.getComputedStyle(track).columnGap || "0");
      return slides[0].getBoundingClientRect().width + gap;
    }
    return 0;
  };

  const scrollByStep = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStep();
    if (!step) return;
    track.scrollBy({
      left: direction * step,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const handleTrackKeyDown = (e) => {
    const track = trackRef.current;
    if (!track || e.altKey || e.ctrlKey || e.metaKey) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByStep(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      track.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
    } else if (e.key === "End") {
      e.preventDefault();
      track.scrollTo({ left: track.scrollWidth, behavior: reduce ? "auto" : "smooth" });
    }
  };

  const endDrag = () => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!drag.active) return;

    if (track && drag.captured && drag.pointerId != null) {
      try {
        if (track.hasPointerCapture?.(drag.pointerId)) {
          track.releasePointerCapture(drag.pointerId);
        }
      } catch {
        // Ignore capture release errors if pointer is already gone
      }
    }

    if (track) {
      track.classList.remove("is-dragging");
    }

    if (drag.moved) {
      suppressClickRef.current = true;
      if (suppressTimerRef.current != null) {
        window.clearTimeout(suppressTimerRef.current);
      }
      suppressTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
        suppressTimerRef.current = null;
      }, 0);
    }

    dragRef.current = {
      active: false,
      moved: false,
      captured: false,
      pointerId: null,
      startX: 0,
      startScrollLeft: 0,
    };
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    dragRef.current = {
      active: true,
      moved: false,
      captured: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.active || e.pointerType !== "mouse" || e.pointerId !== drag.pointerId) return;

    const track = trackRef.current;
    if (!track) return;

    const deltaX = e.clientX - drag.startX;

    if (!drag.moved) {
      if (Math.abs(deltaX) <= DRAG_THRESHOLD) return;
      drag.moved = true;
      track.classList.add("is-dragging");
      try {
        track.setPointerCapture?.(e.pointerId);
        drag.captured = true;
      } catch {
        drag.captured = false;
      }
    }

    track.scrollLeft = drag.startScrollLeft - deltaX;
  };

  const handleClickCapture = (e) => {
    if (!suppressClickRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    suppressClickRef.current = false;
    if (suppressTimerRef.current != null) {
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = null;
    }
  };

  if (total === 0) return null;

  return (
    <section
      className={`fm-ind${reduce ? " fm-ind--reduced" : ""}`}
      aria-roledescription="carousel"
      aria-labelledby={titleId}
    >
      <style>{STYLES}</style>

      <motion.div
        className="fm-ind__header"
        variants={reduce ? undefined : HEADER_VARIANTS}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="fm-ind__header-left">
          <motion.p
            className="fm-ind__eyebrow"
            variants={reduce ? undefined : FADE_UP_VARIANTS}
          >
            <span className="fm-ind__eyebrow-dot" aria-hidden="true" />
            <span>{eyebrow}</span>
          </motion.p>

          <h2 id={titleId} className="fm-ind__title">
            <span className="fm-ind__mask">
              <motion.span
                className="fm-ind__mask-inner"
                variants={reduce ? undefined : MASK_LINE_VARIANTS}
              >
                {cleanTitle}
                <span className="fm-ind__dot">.</span>
              </motion.span>
            </span>
          </h2>

          <motion.p
            className="fm-ind__intro"
            variants={reduce ? undefined : FADE_UP_VARIANTS}
          >
            {intro}
          </motion.p>
        </div>

        <motion.div
          className="fm-ind__controls"
          variants={reduce ? undefined : FADE_UP_VARIANTS}
        >
          <div className="fm-ind__btn-group">
            <button
              type="button"
              className="fm-ind__btn"
              aria-label="Previous industries"
              disabled={!navState.canPrev}
              onClick={() => scrollByStep(-1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3L5 8L10 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="fm-ind__btn"
              aria-label="Next industries"
              disabled={!navState.canNext}
              onClick={() => scrollByStep(1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3L11 8L6 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <span
            className="fm-ind__counter"
            aria-label={`Showing industry ${navState.index + 1} of ${total}`}
          >
            {formatIndex(navState.index + 1)} / {formatIndex(total)}
          </span>
        </motion.div>
      </motion.div>

      <motion.div
        ref={trackRef}
        className="fm-ind__track"
        tabIndex={0}
        aria-label="Industries served slides"
        variants={reduce ? undefined : TRACK_VARIANTS}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.1 }}
        onKeyDown={handleTrackKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onClickCapture={handleClickCapture}
      >
        {items.map((item, idx) => (
          <motion.div
            key={`${item.image}-${idx}`}
            data-ind-slide=""
            className="fm-ind__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${total}: ${item.title}`}
            variants={reduce ? undefined : CARD_VARIANTS}
          >
            <Link to="/Products" className="fm-ind__card" draggable={false}>
              <img
                src={item.image}
                alt={`${item.title} in Rajkot, Gujarat - FastMake machines`}
                width={800}
                height={1000}
                loading={idx < 2 ? "eager" : "lazy"}
                decoding={idx < 2 ? "sync" : "async"}
                draggable={false}
                className="fm-ind__img"
              />

              <span className="fm-ind__card-top">
                <span className="fm-ind__index">{formatIndex(idx + 1)}</span>
                <span className="fm-ind__arrow" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>

              <span className="fm-ind__card-body">
                <h3 className="fm-ind__card-title">{item.title}</h3>
                <p className="fm-ind__card-machines">{item.machines}</p>
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <div className="fm-ind__progress-wrap" aria-hidden="true">
        <div ref={progressTrackRef} className="fm-ind__progress-track">
          <motion.div
            className="fm-ind__progress-thumb"
            style={{ x: thumbX, scaleX: thumbScale }}
          />
        </div>
      </div>
    </section>
  );
}

export default IndustriesCarousel;
