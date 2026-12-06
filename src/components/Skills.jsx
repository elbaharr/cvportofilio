import React from "react";
import { motion } from "framer-motion";
import { FiLayout, FiCode, FiUsers, FiZap, FiGlobe, FiAward, FiArrowUpRight, FiDatabase } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { CERT_LINKS } from "../data/portfolioData";
import {
  fadeUpVariant,
  cardRevealVariant,
  dividerDrawVariant,
  chipStaggerContainer,
  chipItemVariant,
  VIEWPORT_CFG,
  LUX_EASE,
  SPRING_SOFT,
} from "../utils/motion";

const categoryMeta = [
  { key: "frontend", listKey: "skills.frontendList", icon: <FiLayout size={17} /> },
  { key: "tools", listKey: "skills.toolsList", icon: <FiCode size={17} /> },
  { key: "soft", listKey: "skills.softList", icon: <FiUsers size={17} /> },
  { key: "aitools", listKey: "skills.aitoolsList", icon: <FiZap size={17} /> },
];

function Skills() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const certItems = t("skills.certItems", { returnObjects: true }) || [];
  const erpItems = t("skills.erpItems", { returnObjects: true }) || [];
  const erpTags = t("skills.erpTags", { returnObjects: true }) || [];

  const languages = [
    { lang: t("skills.langArabic"), level: t("skills.langArabicLevel"), pct: 100 },
    { lang: t("skills.langEnglish"), level: t("skills.langEnglishLevel"), pct: 65 },
  ];

  return (
    <section id="skills" className="py-24 sm:py-28 bg-[var(--bg-2)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} variants={fadeUpVariant} className="mb-14">
          <span className="section-eyebrow">03 · {t("skills.tag")}</span>
          <h2 className="section-title">
            {t("skills.title")} <span>{t("skills.highlight")}</span>
          </h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CFG}
            variants={dividerDrawVariant}
            style={{ originX: isRtl ? 1 : 0 }}
            className="lux-divider mt-4"
          />
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {categoryMeta.map((cat, i) => {
            const list = t(cat.listKey, { returnObjects: true }) || [];
            return (
              <motion.div
                key={cat.key}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CFG}
                variants={cardRevealVariant}
                whileHover={{ y: -6 }}
                transition={SPRING_SOFT}
                className="lux-card p-6 flex flex-col group"
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={SPRING_SOFT}
                  className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent)] mb-4"
                >
                  {cat.icon}
                </motion.div>
                <h3 className="text-sm font-bold text-[var(--text)] mb-3.5">{t(`skills.${cat.key}`)}</h3>
                <motion.div
                  variants={chipStaggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  className="flex flex-wrap gap-1.5"
                >
                  {list.map((sk, j) => (
                    <motion.span
                      key={j}
                      variants={chipItemVariant}
                      whileHover={{ y: -2, scale: 1.05 }}
                      transition={SPRING_SOFT}
                      className="lux-chip text-[11px]"
                    >
                      {sk}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ERP Systems + Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* ERP Systems Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CFG}
            variants={cardRevealVariant}
            whileHover={{ y: -4 }}
            transition={SPRING_SOFT}
            className="lux-card p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent)]">
                    <FiDatabase size={15} />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--text)]">{t("skills.erpTitle")}</h3>
                </div>
                <span className="lux-emerald-badge text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                  {t("skills.erpBadge")}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {erpItems.map((erp, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -2 }}
                    transition={SPRING_SOFT}
                    className="p-3.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]"
                  >
                    <p className="text-xs sm:text-sm font-bold text-[var(--text)]">{erp.name}</p>
                    <p className="text-[11px] font-semibold mt-0.5" style={{ color: "var(--accent)" }}>
                      {erp.exp}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              variants={chipStaggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CFG}
              className="flex flex-wrap gap-1.5"
            >
              {erpTags.map((tag, idx) => (
                <motion.span
                  key={idx}
                  variants={chipItemVariant}
                  whileHover={{ y: -2, scale: 1.04 }}
                  transition={SPRING_SOFT}
                  className="lux-chip text-[11px]"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CFG}
            variants={cardRevealVariant}
            whileHover={{ y: -4 }}
            transition={SPRING_SOFT}
            className="lux-card p-6 sm:p-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent)]">
                <FiGlobe size={15} />
              </div>
              <h3 className="text-sm font-bold text-[var(--text)]">{t("skills.languages")}</h3>
            </div>
            <div className="space-y-5">
              {languages.map((lang, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-[var(--text)]">{lang.lang}</span>
                    <span className="text-xs text-[var(--text-muted)]">{lang.level}</span>
                  </div>
                  <div className="h-2 bg-[var(--surface-2)] border border-[var(--border)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.pct}%` }}
                      transition={{ duration: 1.15, delay: i * 0.15, ease: LUX_EASE }}
                      viewport={VIEWPORT_CFG}
                      className="h-full rounded-full relative overflow-hidden"
                      style={{ background: "linear-gradient(90deg, var(--accent), var(--text))" }}
                    >
                      <motion.span
                        animate={{ x: ["-100%", "240%"] }}
                        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-center text-[var(--accent)]">
            <FiAward size={15} />
          </div>
          <h3 className="text-base font-bold text-[var(--text)]">{t("skills.certifications")}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certItems.map((cert, i) => {
            const link = CERT_LINKS[i];
            return (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CFG}
                variants={cardRevealVariant}
                whileHover={{ y: -5, scale: 1.01 }}
                transition={SPRING_SOFT}
                className="lux-card p-6 flex flex-col group"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-sm font-bold text-[var(--text)] leading-snug">{cert.title}</h4>
                  <span className="flex-shrink-0 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]">
                    {t(`skills.certTypes.${cert.type}`, cert.type)}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[var(--text-soft)] mb-2">{cert.issuer}</p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed flex-grow">{cert.desc}</p>
                {link && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:underline w-fit group/cert"
                  >
                    {t("skills.viewCertificate")}
                    <FiArrowUpRight size={13} className="transition-transform group-hover/cert:translate-x-0.5 group-hover/cert:-translate-y-0.5" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
