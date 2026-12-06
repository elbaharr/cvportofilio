import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiBriefcase, FiStar, FiMapPin } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { fadeUpVariant, cardRevealVariant, dividerDrawVariant, VIEWPORT_CFG, SPRING_SOFT } from "../utils/motion";

function Experience() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const experiences = t("experience.items", { returnObjects: true }) || [];
  const activities = t("experience.activities", { returnObjects: true }) || [];

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 65%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="experience" className="py-24 sm:py-28 bg-[var(--bg)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} variants={fadeUpVariant} className="mb-14">
          <span className="section-eyebrow">04 · {t("experience.tag")}</span>
          <h2 className="section-title">
            {t("experience.title")} <span>{t("experience.highlight")}</span>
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Work Timeline */}
          <div className="md:col-span-7">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-6 flex items-center gap-2">
              <FiBriefcase size={13} style={{ color: "var(--accent)" }} /> {t("experience.workSection")}
            </h3>

            <div ref={timelineRef} className="relative ps-6 space-y-4">
              <div className="absolute top-5 bottom-5 start-0 w-px bg-[var(--border)]" />
              <motion.div
                style={{ scaleY: lineScaleY, originY: 0, background: "linear-gradient(180deg, #10b981, var(--accent))" }}
                className="absolute top-5 bottom-5 start-0 w-[1.5px]"
              />

              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  variants={cardRevealVariant}
                  whileHover={{ x: isRtl ? -4 : 4 }}
                  transition={SPRING_SOFT}
                  className="relative"
                >
                  <span
                    className={`absolute -start-[28.5px] top-5 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--bg)] ${
                      i === 0 ? "bg-emerald-500" : "bg-[var(--accent)]"
                    }`}
                  >
                    {i === 0 && <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" />}
                  </span>

                  <div className="lux-card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-[var(--accent)]">{exp.period}</span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                          <FiMapPin size={10} /> {exp.location}
                        </span>
                      )}
                    </div>
                    <h4 className="text-[15px] font-bold text-[var(--text)] leading-snug">{exp.title}</h4>
                    <p className="text-xs font-semibold text-[var(--text-soft)] mt-0.5 mb-2.5">{exp.company}</p>
                    <ul className="space-y-1">
                      {(exp.points || []).map((pt, pi) => (
                        <li key={pi} className="flex items-start gap-2 text-xs text-[var(--text-muted)] leading-relaxed">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Extracurricular & Leadership (Sticky alongside Work Experience) */}
          <div className="md:col-span-5 md:sticky md:top-24">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-6 flex items-center gap-2">
              <FiStar size={13} style={{ color: "var(--accent)" }} /> {t("experience.extracurricular")}
            </h3>

            <div className="space-y-4">
              {activities.map((act, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  variants={cardRevealVariant}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={SPRING_SOFT}
                  className="lux-card p-5"
                >
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h4 className="text-sm font-bold text-[var(--text)]">{act.title}</h4>
                    {act.period && (
                      <span className="text-[11px] font-medium text-[var(--text-muted)] flex-shrink-0">
                        {act.period}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold mb-2" style={{ color: "var(--accent)" }}>
                    {act.org}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{act.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
