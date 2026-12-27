import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import "./navbar/Navbar.css";

const NAV_LINKS = [
  { name: "Home", path: "/home" },
  { name: "Projects", path: "/projects" },
  { name: "Gallery", path: "/gallery" },
  { name: "Skills", path: "/skills" },
  { name: "Certificates", path: "/certificates" },
  { name: "Resume", path: "/resume" },
  { name: "About Me", path: "/about" },
];

const CONTACT_ITEM = { name: "Contact", path: "/contact" };

function Navbar() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [openForPath, setOpenForPath] = useState(null);
  const menuOpen = openForPath === location.pathname;

  const shellRef = useRef(null);
  const burgerRef = useRef(null);

  const isActive = (path) =>
    path === "/home"
      ? location.pathname === "/" || location.pathname === "/home"
      : location.pathname === path;

  const contactActive = isActive(CONTACT_ITEM.path);

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () =>
    setOpenForPath((prev) =>
      prev === location.pathname ? null : location.pathname
    );

  // Close dropdown on Escape key or click outside
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        burgerRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (shellRef.current && !shellRef.current.contains(event.target)) {
        setOpenForPath(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={shellRef} className="pf-nav-shell">
      <nav className="pf-nav-bar" aria-label="Primary navigation">
        {/* LEFT: Brand Monogram + Name */}
        <Link
          to="/home"
          className="pf-nav-brand"
          aria-label="Prabhav Deshpande — Go to Home"
          onClick={closeMenu}
        >
          <span className="pf-nav-monogram" aria-hidden="true">
            PD
          </span>
          <span className="pf-nav-brand-text">
            <span className="pf-nav-name">Prabhav Deshpande</span>
            <span className="pf-nav-subtitle">Developer · AI &amp; ML</span>
          </span>
        </Link>

        {/* CENTER: Desktop Nav Links */}
        <div className="pf-nav-links">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`pf-nav-link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <Motion.span
                    layoutId={shouldReduceMotion ? undefined : "pf-nav-active-pill"}
                    className="pf-nav-active-pill"
                    aria-hidden="true"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}
                <span className="pf-nav-link-label">{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* RIGHT: Contact CTA + Mobile Hamburger */}
        <div className="pf-nav-actions">
          <Link
            to={CONTACT_ITEM.path}
            className={`pf-nav-cta pf-nav-cta-desktop${
              contactActive ? " is-active" : ""
            }`}
            aria-current={contactActive ? "page" : undefined}
          >
            {contactActive && (
              <span className="pf-nav-cta-dot" aria-hidden="true" />
            )}
            <span>{CONTACT_ITEM.name}</span>
          </Link>

          <button
            ref={burgerRef}
            type="button"
            className={`pf-nav-burger${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="pf-mobile-nav-menu"
            onClick={toggleMenu}
          >
            <span className="pf-nav-burger-box" aria-hidden="true">
              <span className="pf-nav-burger-line" />
              <span className="pf-nav-burger-line" />
              <span className="pf-nav-burger-line" />
            </span>
          </button>
        </div>
      </nav>

      {/* MOBILE & TABLET DROPDOWN MENU */}
      <AnimatePresence>
        {menuOpen && (
          <Motion.div
            id="pf-mobile-nav-menu"
            className="pf-nav-dropdown"
            role="region"
            aria-label="Mobile navigation menu"
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`pf-nav-mobile-link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                >
                  <span>{item.name}</span>
                  {active && (
                    <span className="pf-nav-mobile-dot" aria-hidden="true" />
                  )}
                </Link>
              );
            })}

            <div className="pf-nav-mobile-cta-wrap">
              <Link
                to={CONTACT_ITEM.path}
                className={`pf-nav-cta pf-nav-mobile-cta${
                  contactActive ? " is-active" : ""
                }`}
                aria-current={contactActive ? "page" : undefined}
                onClick={closeMenu}
              >
                {contactActive && (
                  <span className="pf-nav-cta-dot" aria-hidden="true" />
                )}
                <span>{CONTACT_ITEM.name}</span>
              </Link>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
