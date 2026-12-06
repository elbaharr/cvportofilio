import React, { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import TiltFrame from "./TiltFrame";
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiDownload, FiGlobe, FiArrowUpRight, FiArrowDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import profile from "/profile.jpg";
import cv from "/cv.pdf";
import { useTranslation } from "react-i18next";
import { SOCIAL_LINKS } from "../data/portfolioData";
import { fadeUpVariant, LUX_EASE, SPRING_SOFT } from "../utils/motion";

const socials = [
  { icon: <FiGithub size={16} />, link: SOCIAL_LINKS.github, label: "GitHub" },
  { icon: <FiLinkedin size={16} />, link: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  { icon: <FiMail size={16} />, link: SOCIAL_LINKS.email, label: "Email" },
  { icon: <FiPhone size={16} />, link: SOCIAL_LINKS.phone, label: "Phone" },
  { icon: <FiGlobe size={16} />, link: SOCIAL_LINKS.website, label: "Website" },
];

const marqueeStack = [
  "React",
  "Node.js",
  "Express.js",
  "Supabase",
  "Tailwind CSS",
  "Al-Ameen Soft ERP (5+ yrs)",
  "Odoo ERP",
  "SQL / MySQL",
  "JWT & RBAC",
  "Google Gemini AI",
  "Business Information Systems",
];

function Hero() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const roles = t("hero.roles", { returnObjects: true }) || [t("hero.role1")];
  const [roleIdx, setRoleIdx] = useState(0);

  const heroRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [roles.length]);

  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(e.clientX - rect.left - rect.width / 2);
    pointerY.set(e.clientY - rect.top - rect.height / 2);
  };

  const activeRole = roles[roleIdx % roles.length] || t("hero.role1");

  return (
    <div
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col bg-[var(--bg)] overflow-hidden transition-colors duration-300"
    >
      {/* Interactive Cursor-Tracking Spotlight (Adapts to Dark & Light) */}
      <motion.div
        style={{ x: smoothX, y: smoothY, background: "var(--hero-glow)" }}
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full blur-[120px] opacity-85"
      />

      {/* Ambient Breathing Glow */}
      <motion.div
        animate={{ scale: [1, 1.09, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[920px] h-[540px] rounded-full blur-[130px]"
        style={{ background: "var(--hero-glow)" }}
      />

      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 pt-28 sm:pt-32 pb-12 relative z-10">
        {/* Start: Editorial Copy */}
        <section className="flex-1 w-full text-center lg:text-start space-y-6">
          <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUpVariant} className="flex justify-center lg:justify-start">
            <motion.span
              whileHover={{ scale: 1.03 }}
              transition={SPRING_SOFT}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-medium text-[var(--text-soft)] bg-[var(--surface)] border border-[var(--border)] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {t("hero.statusTag")}
            </motion.span>
          </motion.div>

          <motion.div initial="hidden" animate="visible" custom={1} variants={fadeUpVariant} className="space-y-3">
            <p className="text-sm sm:text-base font-medium text-[var(--text-muted)]">
              {t("hero.hello")}
            </p>
            <h1
              className="text-[clamp(2.65rem,6.4vw,4.9rem)] font-extrabold text-[var(--text)] leading-[1.02] tracking-tight"
              style={{ fontFamily: isRtl ? "'Tajawal', sans-serif" : "'Inter Tight', sans-serif" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: LUX_EASE }}
                className="inline-block"
              >
                {t("hero.name")}
              </motion.span>{" "}
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: LUX_EASE }}
                style={{ color: "var(--accent)" }}
                className="inline-block"
              >
                {t("hero.surname")}
              </motion.span>
            </h1>

            {/* Animated Role Switcher */}
            <div className="h-7 flex items-center justify-center lg:justify-start overflow-hidden pt-0.5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${i18n.language}-${roleIdx}`}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.38, ease: LUX_EASE }}
                  className="text-sm sm:text-base font-semibold text-[var(--text-soft)] flex items-center gap-2.5"
                >
                  <span className="w-5 h-px bg-[var(--accent)] inline-block" />
                  {activeRole}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial="hidden" animate="visible" custom={2} variants={fadeUpVariant}
            className="text-[var(--text-muted)] text-base sm:text-[1.05rem] leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            initial="hidden" animate="visible" custom={3} variants={fadeUpVariant}
            className="flex flex-wrap justify-center lg:justify-start items-center gap-3 pt-1"
          >
            <motion.a
              href={cv}
              download
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SOFT}
              className="inline-flex items-center gap-2 bg-[var(--text)] text-[var(--bg)] hover:opacity-90 px-6 py-3.5 rounded-xl font-bold text-sm transition-opacity shadow-md"
            >
              <FiDownload size={15} />
              {t("hero.downloadCV")}
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SOFT}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors shadow-sm"
            >
              {t("hero.viewWork")}
              <FiArrowUpRight size={15} />
            </motion.a>

            <motion.a
              href={`https://wa.me/${SOCIAL_LINKS.whatsappNum}?text=Hi%20Abdelrahman!`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SOFT}
              className="lux-emerald-badge inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
            >
              <FaWhatsapp size={16} />
              {t("hero.whatsapp")}
            </motion.a>
          </motion.div>

          <motion.div
            initial="hidden" animate="visible" custom={4} variants={fadeUpVariant}
            className="flex justify-center lg:justify-start items-center gap-2.5 pt-2"
          >
            {socials.map((s, i) => (
              <motion.a
                key={i}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_SOFT}
                className="w-10 h-10 flex items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors shadow-xs"
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>
        </section>

        {/* End: 3D Tilt Portrait Card with Dual Orbital Rings */}
        <motion.figure
          style={{ y: portraitScrollY, scale: portraitScale }}
          className="relative flex-shrink-0 w-full max-w-[340px] sm:max-w-[370px] lg:w-[380px]"
        >
          {/* Outer dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-7 rounded-full border border-dashed border-[var(--accent)]/25 hidden sm:block"
          />

          {/* Inner counter-rotating subtle ring with orbit dot */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-3.5 rounded-full border border-[var(--accent)]/15 hidden sm:block"
          >
            <span
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{ background: "var(--accent)", boxShadow: "0 0 12px var(--accent)" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: LUX_EASE }}
          >
            <TiltFrame maxTilt={5} className="rounded-3xl overflow-hidden border border-[var(--border)] hover:border-[var(--border-hover)] bg-[var(--surface)] shadow-[var(--shadow-card)] group transition-colors duration-300">
              <div className="aspect-[4/4.6] overflow-hidden relative">
                <img
                  src={profile}
                  alt="Abdelrahman Elbahar"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.44, ease: LUX_EASE }}
                className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              >
                <motion.div
                  animate={{ y: [0, -2.5, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="px-4 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3 text-white"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-white/95 truncate">{t("hero.cardCaption")}</p>
                    <p className="text-[10px] text-white/70 truncate">{t("about.location")}</p>
                  </div>
                  <span className="flex-shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-white border border-white/20">
                    {t("hero.cardProjects")}
                  </span>
                </motion.div>
              </motion.div>
            </TiltFrame>
          </motion.div>
        </motion.figure>
      </main>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.78 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text)] mx-auto pb-6 transition-colors relative z-10"
      >
        <span>{t("hero.scroll")}</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiArrowDown size={13} />
        </motion.span>
      </motion.a>

      {/* Smooth Infinite Tech Stack Marquee */}
      <div className="lux-marquee border-t border-[var(--border)] bg-[var(--bg-2)] py-3.5 overflow-hidden relative z-10" dir="ltr">
        <div className="lux-marquee-track">
          {[...marqueeStack, ...marqueeStack].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-4 px-5 text-xs font-semibold tracking-wider uppercase text-[var(--text-muted)] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;
