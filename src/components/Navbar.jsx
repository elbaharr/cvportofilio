import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { LUX_EASE, SPRING_SOFT } from "../utils/motion";

const SECTION_IDS = ["home", "about", "projects", "skills", "experience", "contact"];

function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState(i18n.language);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#08080a" : "#fbfaf7");
  }, [dark]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    const next = lang === "en" ? "ar" : "en";
    i18n.changeLanguage(next);
    window.localStorage.setItem("i18nextLng", next);
    setLang(next);
  };

  const links = [
    { id: "about", name: t("navbar.about"), href: "#about" },
    { id: "projects", name: t("navbar.projects"), href: "#projects" },
    { id: "skills", name: t("navbar.skills"), href: "#skills" },
    { id: "experience", name: t("navbar.experience"), href: "#experience" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: LUX_EASE }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none"
      >
        <div
          className={`max-w-6xl mx-auto px-5 sm:px-6 py-2.5 rounded-2xl flex items-center justify-between pointer-events-auto transition-all duration-300 ${
            scrolled ? "border border-[var(--border)]" : "border border-transparent bg-transparent"
          }`}
          style={
            scrolled
              ? {
                  background: "var(--nav-bg)",
                  boxShadow: "var(--nav-shadow)",
                  backdropFilter: "blur(20px) saturate(150%)",
                  WebkitBackdropFilter: "blur(20px) saturate(150%)",
                }
              : undefined
          }
        >
          <motion.a
            href="#home"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text)]"
            dir="ltr"
          >
            ELBAHAR<span style={{ color: "var(--accent)" }}>.</span>
          </motion.a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-2 text-xs font-semibold tracking-wide rounded-xl transition-colors ${
                    isActive ? "text-[var(--text)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SOFT}
                      className="absolute inset-0 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] -z-10"
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <motion.button
              type="button"
              onClick={toggleLang}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.94 }}
              className="px-3 py-2 text-xs font-bold rounded-xl text-[var(--text-soft)] hover:text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
            >
              {lang === "en" ? "ع" : "EN"}
            </motion.button>
            <motion.button
              type="button"
              onClick={() => setDark(!dark)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors cursor-pointer overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={dark ? "sun" : "moon"}
                  initial={{ opacity: 0, rotate: -65, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 65, scale: 0.6 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex"
                >
                  {dark ? <FiSun size={15} /> : <FiMoon size={15} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            <motion.a
              href="#contact"
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="ms-1 px-5 py-2.5 text-xs font-bold rounded-xl bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity shadow-sm"
            >
              {t("navbar.contact")}
            </motion.a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="px-3 py-2 text-xs font-bold rounded-xl text-[var(--text-soft)] bg-[var(--surface)] border border-[var(--border)] cursor-pointer"
            >
              {lang === "en" ? "ع" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[var(--text-muted)] bg-[var(--surface)] border border-[var(--border)] cursor-pointer"
            >
              {dark ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="w-9 h-9 flex items-center justify-center rounded-xl text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] cursor-pointer"
            >
              {isOpen ? <FiX size={17} /> : <FiMenu size={17} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-[var(--bg)]/95 backdrop-blur-2xl"
          >
            <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
              {links.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, ease: LUX_EASE }}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-bold text-[var(--text)] hover:opacity-75 transition-opacity"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.06, ease: LUX_EASE }}
                onClick={() => setIsOpen(false)}
                className="mt-4 px-8 py-3.5 rounded-xl bg-[var(--text)] text-[var(--bg)] font-bold text-sm"
              >
                {t("navbar.contact")}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
