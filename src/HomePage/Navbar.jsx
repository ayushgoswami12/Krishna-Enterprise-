// src/HomePage/Navbar.jsx
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Logo from "./Newlogo.png";
import "./Navbar.css";

const EASE = [0.22, 1, 0.36, 1];
const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/Products", label: "Products", hasMega: true },
  { to: "/About", label: "About" },
  { to: "/Contact", label: "Contact Us" },
];

const PRODUCT_MENU = [
  {
    category: "Electric Motors",
    items: [
      { label: "AC ELECTRIC MOTOR", to: "/product/3" },
    ],
  },
  {
    category: "Bench & Pipe Grinders",
    items: [
      { label: "HEAVY DUTY BENCH GRINDERS", to: "/product/13" },
      { label: "PIPE TYPE BENCH GRINDER", to: "/product/9" },
      { label: "EXTRA HEAVY FOUR BEARING GRINDER", to: "/product/1" },
      { label: "FLEXIBLE GRINDER", to: "/product/15" },
    ],
  },
  {
    category: "Belt Grinders",
    items: [
      { label: "DOUBLE SIDE BELT GRINDER", to: "/product/2" },
      { label: "HEAVY DUTY DOUBLE SIDE ABRASIVE BELT GRINDER", to: "/product/16" },
      { label: "ABRASIVE BELT GRINDER MACHINE", to: "/product/6" },
    ],
  },
  {
    category: "Polishers & Combos",
    items: [
      { label: "BENCH POLISHER", to: "/product/10" },
      { label: "HEAVY FOUR BEARING POLISHER", to: "/product/11" },
      { label: "GRINDER CUM POLISHER", to: "/product/14" },
      { label: "GRINDER CUM ABRASIVE BELT GRINDER", to: "/product/5" },
    ],
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef(null);
  const megaTriggerRef = useRef(null);
  const megaRef = useRef(null);
  const chevronBtnRef = useRef(null);
  const burgerBtnRef = useRef(null);
  const aboutLinkRef = useRef(null);
  const chevronPointerTypeRef = useRef(null);
  const focusWithinRef = useRef(false);
  const lastY = useRef(0);
  const closeTimer = useRef(null);

  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const isHome = pathname === "/";

  /* Close all menus on route change */
  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
    setMobileProductsOpen(false);
    setHoveredPath(null);
    setHidden(false);
    setScrolled(window.scrollY > 30);
    lastY.current = window.scrollY;
  }, [pathname]);

  /* Close mobile drawer when crossing desktop breakpoint */
  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onChange = (e) => {
      if (e.matches) {
        setOpen(false);
        setMobileProductsOpen(false);
      }
    };
    if (mql.matches) {
      setOpen(false);
      setMobileProductsOpen(false);
    }
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  /* Escape key & click-outside to close menus */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (open) {
        setOpen(false);
        setMobileProductsOpen(false);
        setMegaOpen(false);
        setHoveredPath(null);
        burgerBtnRef.current?.focus();
      } else if (megaOpen) {
        setMegaOpen(false);
        setHoveredPath(null);
        chevronBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMegaOpen(false);
        setOpen(false);
        setMobileProductsOpen(false);
        setHoveredPath(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [open, megaOpen]);

  /* Lock body scroll when mobile drawer is open */
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  /* Hide on scroll down, show on scroll up (never hide while focus is inside) */
  useMotionValueEvent(scrollY, "change", (latest) => {
    const diff = latest - lastY.current;

    if (latest <= 30) {
      setScrolled(false);
      setHidden(false);
      lastY.current = latest;
      return;
    }

    setScrolled(true);

    if (Math.abs(diff) < 8) return;

    if (diff > 0 && !open && !megaOpen && !focusWithinRef.current) {
      setHidden(true);
    } else if (diff < 0) {
      setHidden(false);
    }

    lastY.current = latest;
  });

  const cancelCloseMega = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMega = () => {
    cancelCloseMega();
    setMegaOpen(true);
    setHoveredPath("/products");
  };

  const closeMegaImmediate = () => {
    cancelCloseMega();
    setMegaOpen(false);
    setHoveredPath(null);
  };

  const scheduleCloseMega = () => {
    cancelCloseMega();
    closeTimer.current = setTimeout(() => {
      setMegaOpen(false);
      setHoveredPath(null);
    }, 160);
  };

  const closeAll = () => {
    cancelCloseMega();
    setMegaOpen(false);
    setOpen(false);
    setMobileProductsOpen(false);
    setHoveredPath(null);
  };

  const handleMegaBlur = (e) => {
    const next = e.relatedTarget;
    if (
      next &&
      (megaTriggerRef.current?.contains(next) || megaRef.current?.contains(next))
    ) {
      return;
    }
    closeMegaImmediate();
  };

  const getMegaFocusables = () => {
    if (!megaRef.current) return [];
    return Array.from(
      megaRef.current.querySelectorAll('a[href], button:not([disabled])')
    );
  };

  const handleChevronKeyDown = (e) => {
    if (e.key === "Tab" && !e.shiftKey && megaOpen) {
      const focusables = getMegaFocusables();
      if (focusables.length > 0) {
        e.preventDefault();
        focusables[0].focus();
      }
    }
  };

  const handleMegaKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const focusables = getMegaFocusables();
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      closeMegaImmediate();
      aboutLinkRef.current?.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      chevronBtnRef.current?.focus();
    }
  };

  const handleAboutKeyDown = (e) => {
    if (e.key === "Tab" && e.shiftKey && megaOpen) {
      const focusables = getMegaFocusables();
      if (focusables.length > 0) {
        e.preventDefault();
        focusables[focusables.length - 1].focus();
      }
    }
  };

  const activeUnderlineTarget =
    hoveredPath ??
    (pathname.toLowerCase().startsWith("/product")
      ? "/products"
      : pathname.toLowerCase());

  const headerClass = [
    "fm-nav",
    isHome ? "fm-nav--dark" : "fm-nav--light",
    scrolled || megaOpen || open ? "is-scrolled" : "",
    hidden ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <motion.header
      ref={navRef}
      className={headerClass}
      onFocus={() => {
        focusWithinRef.current = true;
        setHidden(false);
      }}
      onBlur={(e) => {
        if (!navRef.current?.contains(e.relatedTarget)) {
          focusWithinRef.current = false;
        }
      }}
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={{
        opacity: hidden ? 0 : 1,
        y: hidden ? "-100%" : "0%",
      }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {/* Runtime white-box knockout for logo */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute", pointerEvents: "none" }}
        aria-hidden="true"
        focusable="false"
      >
        <filter
          id="fm-logo-knockout"
          x="0"
          y="0"
          width="1"
          height="1"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodColor="#ffffff" floodOpacity="1" result="white" />
          <feComposite in="SourceGraphic" in2="white" operator="over" result="onWhite" />
          <feColorMatrix
            in="onWhite"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2.2 -2.2 -2.2 0 6.4"
          />
        </filter>
      </svg>

      <div className="fm-nav__inner">
        {/* Logo */}
        <Link
          to="/"
          className="fm-nav__logo"
          aria-label="Krishna Enterprise Home"
          onClick={closeAll}
        >
          <img src={Logo} alt="FastMake" />
        </Link>

        {/* Desktop Links */}
        <ul
          className="fm-nav__links"
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse" && !megaOpen) setHoveredPath(null);
          }}
        >
          {LINKS.map((l) => {
            const targetPath = l.to.toLowerCase();
            const isActive =
              targetPath === "/products"
                ? pathname.toLowerCase().startsWith("/product")
                : pathname.toLowerCase() === targetPath;
            const isUnderlined = activeUnderlineTarget === targetPath;

            if (l.hasMega) {
              return (
                <li
                  key={l.to}
                  ref={megaTriggerRef}
                  className="fm-nav__item fm-nav__item--mega"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") openMega();
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") scheduleCloseMega();
                  }}
                  onBlur={handleMegaBlur}
                >
                  <div className="fm-nav__mega-trigger">
                    <Link
                      to={l.to}
                      className={`fm-nav__link ${isActive || megaOpen ? "is-active" : ""}`}
                      onClick={closeAll}
                    >
                      <span>{l.label}</span>
                    </Link>

                    <button
                      ref={chevronBtnRef}
                      type="button"
                      className={`fm-nav__chevron-btn ${megaOpen ? "is-open" : ""}`}
                      aria-label="Toggle products menu"
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onPointerDown={(e) => {
                        chevronPointerTypeRef.current = e.pointerType;
                      }}
                      onClick={() => {
                        const pointerType = chevronPointerTypeRef.current;
                        chevronPointerTypeRef.current = null;
                        cancelCloseMega();
                        if (pointerType === "mouse") {
                          openMega();
                        } else if (megaOpen) {
                          closeMegaImmediate();
                        } else {
                          openMega();
                        }
                      }}
                      onKeyDown={handleChevronKeyDown}
                    >
                      <svg
                        className={`fm-nav__chevron ${megaOpen ? "is-open" : ""}`}
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2.5 4.5L6 8L9.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {isUnderlined && (
                      <motion.span
                        layoutId="fm-nav-line"
                        className="fm-nav__line"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </div>
                </li>
              );
            }

            return (
              <li
                key={l.to}
                className="fm-nav__item"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  cancelCloseMega();
                  setMegaOpen(false);
                  setHoveredPath(targetPath);
                }}
              >
                <Link
                  ref={targetPath === "/about" ? aboutLinkRef : undefined}
                  to={l.to}
                  className={`fm-nav__link ${isActive ? "is-active" : ""}`}
                  onClick={closeAll}
                  onKeyDown={targetPath === "/about" ? handleAboutKeyDown : undefined}
                >
                  <span>{l.label}</span>
                  {isUnderlined && (
                    <motion.span
                      layoutId="fm-nav-line"
                      className="fm-nav__line"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Burger */}
        <div className="fm-nav__right">
          <Link to="/Contact" className="fm-nav__cta" onClick={closeAll}>
            <span>Get A Quote</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <button
            ref={burgerBtnRef}
            type="button"
            className={`fm-nav__burger ${open ? "is-open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => {
              setOpen((prev) => {
                if (prev) setMobileProductsOpen(false);
                return !prev;
              });
            }}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            ref={megaRef}
            className="fm-nav__mega-wrap"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") openMega();
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") scheduleCloseMega();
            }}
            onBlur={handleMegaBlur}
            onKeyDown={handleMegaKeyDown}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <div className="fm-nav__mega">
              <div className="fm-nav__mega-grid">
                {PRODUCT_MENU.map((group) => (
                  <div className="fm-nav__mega-col" key={group.category}>
                    <p className="fm-nav__mega-heading">{group.category}</p>
                    <ul className="fm-nav__mega-list">
                      {group.items.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className="fm-nav__mega-link"
                            onClick={closeAll}
                          >
                            <span>{item.label}</span>
                            <span className="fm-nav__mega-arrow" aria-hidden="true">
                              ↗
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="fm-nav__mega-foot">
                <span className="fm-nav__mega-badge">
                  <span className="fm-nav__mega-dot" aria-hidden="true" />
                  ISO 9001:2015 • 100% Copper Winding • Made in Rajkot
                </span>
                <Link
                  to="/Products"
                  className="fm-nav__mega-all"
                  onClick={closeAll}
                >
                  View Full Catalogue <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fm-nav__mobile"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={reduce ? { duration: 0 } : { duration: 0.22, ease: EASE }}
          >
            <ul>
              {LINKS.map((l, i) => {
                const isActive =
                  l.to.toLowerCase() === "/products"
                    ? pathname.toLowerCase().startsWith("/product")
                    : pathname.toLowerCase() === l.to.toLowerCase();

                if (l.hasMega) {
                  return (
                    <li key={l.to}>
                      <div className="fm-nav__mobile-prod-row">
                        <Link
                          to={l.to}
                          className={isActive ? "is-active" : ""}
                          onClick={closeAll}
                        >
                          <span>{l.label}</span>
                        </Link>
                        <button
                          type="button"
                          className="fm-nav__mobile-toggle"
                          aria-label="Toggle product categories"
                          aria-expanded={mobileProductsOpen}
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                        >
                          <svg
                            className={`fm-nav__chevron ${mobileProductsOpen ? "is-open" : ""}`}
                            width="14"
                            height="14"
                            viewBox="0 0 12 12"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M2.5 4.5L6 8L9.5 4.5"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {mobileProductsOpen && (
                          <motion.div
                            className="fm-nav__mobile-sub"
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                            transition={reduce ? { duration: 0 } : { duration: 0.24, ease: EASE }}
                          >
                            {PRODUCT_MENU.map((group) => (
                              <div className="fm-nav__mobile-group" key={group.category}>
                                <p className="fm-nav__mobile-cat">{group.category}</p>
                                {group.items.map((item) => (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    className="fm-nav__mobile-sublink"
                                    onClick={closeAll}
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className={isActive ? "is-active" : ""}
                      onClick={closeAll}
                    >
                      <span>{l.label}</span>
                      <span className="fm-nav__mobile-num">0{i + 1}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link to="/Contact" className="fm-nav__mobile-cta" onClick={closeAll}>
              Get A Quote ↗
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
