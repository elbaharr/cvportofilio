import React from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiGlobe, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import cv from "/cv.pdf";
import { SOCIAL_LINKS } from "../data/portfolioData";
import { fadeUpVariant, cardRevealVariant, dividerDrawVariant, VIEWPORT_CFG, SPRING_SOFT } from "../utils/motion";

function Contact() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const waLink = `https://wa.me/${SOCIAL_LINKS.whatsappNum}?text=Hi%20Abdelrahman%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`;

  const contacts = [
    { icon: <FiMail size={16} />, label: t("contact.labels.email"), value: SOCIAL_LINKS.emailAddress, link: SOCIAL_LINKS.email },
    { icon: <FiPhone size={16} />, label: t("contact.labels.phone"), value: SOCIAL_LINKS.phoneDisplay, link: SOCIAL_LINKS.phone },
    { icon: <FiLinkedin size={16} />, label: t("contact.labels.linkedin"), value: "linkedin.com/in/elbaharr", link: SOCIAL_LINKS.linkedin },
    { icon: <FiGithub size={16} />, label: t("contact.labels.github"), value: "github.com/elbaharr", link: SOCIAL_LINKS.github },
    { icon: <FiGlobe size={16} />, label: t("contact.labels.website"), value: SOCIAL_LINKS.websiteDisplay, link: SOCIAL_LINKS.website },
  ];

  return (
    <section id="contact" className="py-24 sm:py-28 bg-[var(--bg-2)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} variants={fadeUpVariant} className="mb-12 max-w-2xl">
          <span className="section-eyebrow">05 · {t("contact.tag")}</span>
          <h2 className="section-title">
            {t("contact.title")} <span>{t("contact.highlight")}</span>
          </h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CFG}
            variants={dividerDrawVariant}
            style={{ originX: isRtl ? 1 : 0 }}
            className="lux-divider mt-4"
          />
          <p className="text-[var(--text-muted)] mt-5 text-sm sm:text-base leading-relaxed">
            {t("contact.infoText")}
          </p>
        </motion.div>

        {/* Primary WhatsApp & CV Row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CFG}
          variants={cardRevealVariant}
          whileHover={{ y: -3 }}
          transition={SPRING_SOFT}
          className="lux-card p-6 sm:p-8 mb-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/[0.06] to-transparent pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-start relative z-10">
            <div className="relative flex-shrink-0">
              <motion.span
                animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0, 0.35] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-2xl bg-emerald-500/30"
              />
              <div className="lux-emerald-badge relative w-14 h-14 rounded-2xl flex items-center justify-center">
                <FaWhatsapp size={28} />
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest mb-1" style={{ color: "var(--emerald-text)" }}>
                {t("contact.fastestResponse")}
              </p>
              <h3 className="text-xl font-bold text-[var(--text)]">{t("contact.chatWhatsapp")}</h3>
              <p className="text-sm text-[var(--text-muted)] mt-0.5">{t("contact.replyTime")}</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3 flex-shrink-0 relative z-10">
            <motion.a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SOFT}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md"
            >
              {t("contact.startChat")}
              <FiArrowUpRight size={15} />
            </motion.a>

            <motion.a
              href={cv}
              download
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SOFT}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[var(--text)] bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors"
            >
              <FiDownload size={14} />
              {t("hero.downloadCV")}
            </motion.a>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {contacts.map((c, i) => (
            <motion.a
              key={i}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CFG}
              variants={cardRevealVariant}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_SOFT}
              className="lux-card p-4 flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent)] flex-shrink-0 group-hover:scale-110 transition-transform">
                {c.icon}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{c.label}</p>
                <p className="text-xs font-semibold text-[var(--text)] truncate" dir="ltr">
                  {c.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="flex justify-center sm:justify-start">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--border)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-[var(--text-soft)]">{t("contact.availability")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
