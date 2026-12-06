import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import TiltFrame from "./TiltFrame";
import { PROJECTS_META } from "../data/portfolioData";
import {
  fadeUpVariant,
  cardRevealVariant,
  dividerDrawVariant,
  chipStaggerContainer,
  chipItemVariant,
  VIEWPORT_CFG,
  SPRING_SOFT,
} from "../utils/motion";

function Projects() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const translatedItems = t("projects.items", { returnObjects: true }) || [];

  return (
    <section id="projects" className="py-24 sm:py-28 bg-[var(--bg)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} variants={fadeUpVariant} className="mb-14">
          <span className="section-eyebrow">02 · {t("projects.tag")}</span>
          <h2 className="section-title">
            {t("projects.title")} <span>{t("projects.highlight")}</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS_META.map((meta, i) => {
            const item = translatedItems[i] || {};
            const domain = meta.link.replace(/^https?:\/\//, "").replace(/\/$/, "");
            return (
              <motion.article
                key={meta.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CFG}
                variants={cardRevealVariant}
                whileHover={{ y: -6 }}
                transition={SPRING_SOFT}
                className="flex"
              >
                <TiltFrame maxTilt={2.6} className="lux-card overflow-hidden flex flex-col group h-full w-full">
                  {/* Minimal browser frame header */}
                  <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-between gap-3" dir="ltr">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-muted)]/30 group-hover:bg-rose-400/80 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-muted)]/30 group-hover:bg-amber-400/80 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--text-muted)]/30 group-hover:bg-emerald-500/80 transition-colors" />
                      </div>
                      <span className="text-[10px] font-bold tracking-widest opacity-65" style={{ color: "var(--accent)" }}>
                        0{i + 1}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-[var(--text-muted)] truncate">{domain}</span>
                    <a
                      href={meta.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.title}
                      className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                    >
                      <FiArrowUpRight size={14} />
                    </a>
                  </div>

                  {/* Screenshot with hover sheen + floating live pill */}
                  <a
                    href={meta.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative aspect-[16/10] overflow-hidden block"
                    style={{ backgroundColor: "var(--frame-bg)" }}
                  >
                    <img
                      src={meta.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/18 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
                      {t("projects.viewProject")} <FiArrowUpRight size={12} />
                    </span>
                  </a>

                  {/* Details */}
                  <div className="p-6 sm:p-7 flex flex-col flex-grow">
                    <p className="text-xs font-semibold mb-1.5" style={{ color: "var(--accent)" }}>
                      {item.role}
                    </p>
                    <h3 className="text-lg font-bold text-[var(--text)] mb-2.5">{item.title}</h3>
                    <p className="text-[var(--text-muted)] text-sm leading-relaxed flex-grow">
                      {item.desc}
                    </p>

                    <motion.div
                      variants={chipStaggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={VIEWPORT_CFG}
                      className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-[var(--border)]"
                    >
                      {(item.tags || []).map((tag, j) => (
                        <motion.span
                          key={j}
                          variants={chipItemVariant}
                          whileHover={{ y: -2 }}
                          className="lux-chip text-[11px]"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>

                    <a
                      href={meta.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text)] hover:text-[var(--accent)] transition-colors w-fit group/link"
                    >
                      {t("projects.viewProject")}
                      <FiArrowUpRight size={14} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </div>
                </TiltFrame>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
