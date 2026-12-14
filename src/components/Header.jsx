import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import DeltaWayLogo from "../assets/logo/delta_way_logistics_logo.png";
import LanguageSwitcher from "./LanguageSwitcher";

const navigation = [
  { path: "/", label: "nav.home" },
  { path: "/about", label: "nav.about" },
  { path: "/services", label: "nav.services" },
  { path: "/network", label: "nav.network" },
  { path: "/contact", label: "nav.contact" },
];

function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 20);

  // Detect scrolling
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when navigating
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close menu using Escape
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line transition-all duration-300 ${
        scrolled ? "bg-surface/95 shadow-sm backdrop-blur-xl" : "bg-surface"
      }`}
    >
      <div className="site-container">
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-300 sm:gap-6 ${
            scrolled ? "h-17" : "h-21"
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center"
            aria-label="Delta Way Logistics — Home"
          >
            <img
              src={DeltaWayLogo}
              alt="Delta Way Logistics"
              className={`w-auto max-w-[160px] object-contain transition-all duration-300 sm:max-w-[200px] lg:max-w-[230px] ${
                scrolled ? "h-10 sm:h-11 lg:h-12" : "h-12 sm:h-13 lg:h-14"
              }`}
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 xl:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-primary" : "text-muted hover:text-primary"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {t(item.label)}

                    {isActive && (
                      <motion.span
                        layoutId="active-navigation"
                        className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-primary"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-5 xl:flex">
            <LanguageSwitcher />

            <Link to="/contact" className="btn-primary whitespace-nowrap">
              {t("common.getQuote")}
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:hidden">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={
                menuOpen ? t("common.closeMenu") : t("common.openMenu")
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line text-primary transition-colors hover:bg-canvas"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.25,
              ease: "easeInOut",
            }}
            className="overflow-hidden border-t border-line bg-surface xl:hidden"
          >
            <div className="site-container py-5">
              <nav className="flex flex-col">
                {navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `border-b border-line py-4 text-base font-medium transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-muted hover:text-primary"
                      }`
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                ))}
              </nav>

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-6 w-full"
              >
                {t("common.getQuote")}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
