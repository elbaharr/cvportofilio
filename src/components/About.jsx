import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { FiBookOpen, FiUser, FiCalendar, FiMapPin, FiShield, FiCode, FiLayers } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import {
  fadeUpVariant,
  cardRevealVariant,
  lineDrawVariant,
  dividerDrawVariant,
  VIEWPORT_CFG,
  SPRING_SOFT,
  LUX_EASE,
} from "../utils/motion";

function AnimatedMetricValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = /^([+]?)(\d+)([+]?)$/.exec(String(value).trim());
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || !match) return;
    const prefix = match[1] || "";
    const target = parseInt(match[2], 10);
    const suffix = match[3] || "";
    const startVal = target > 100 ? target - 12 : 0;

    const controls = animate(startVal, target, {
      duration: 1.2,
      ease: LUX_EASE,
      onUpdate: (latest) => {
        setDisplay(`${prefix}${Math.round(latest)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, value]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {display}
    </span>
  );
}

function About() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const infoItems = [
    { icon: <FiCalendar size={15} />, label: t("about.born") },
    { icon: <FiMapPin size={15} />, label: t("about.location") },
    { icon: <FiShield size={15} />, label: t("about.militaryStatus") },
    { icon: <FiCode size={15} />, label: t("about.eduBadge") },
  ];

  const highlights = t("about.highlights", { returnObjects: true }) || [];
  const pillars = t("about.pillars", { returnObjects: true }) || [];

  return (
    <section id="about" className="py-24 sm:py-28 bg-[var(--bg-2)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} variants={fadeUpVariant} className="mb-14">
          <span className="section-eyebrow">01 · {t("about.tag")}</span>
          <h2 className="section-title">
            {t("about.title")} <span>{t("about.highlight")}</span>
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

        {/* Snapshot Metrics with Animated Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CFG}
              variants={cardRevealVariant}
              whileHover={{ y: -5, scale: 1.015 }}
              transition={SPRING_SOFT}
              className="lux-card p-5 sm:p-6 relative overflow-hidden group"
            >
              <div className="absolute top-0 inset-x-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: "var(--accent)" }} dir="ltr">
                <AnimatedMetricValue value={item.value} />
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 font-medium">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          {/* Left: Expanded Story & Quick Info */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} custom={0} variants={cardRevealVariant}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <div className="lux-card p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]">
                    <FiUser size={16} />
                  </div>
                  <h3 className="text-base font-bold text-[var(--text)]">{t("about.personalProfile")}</h3>
                </div>
                <div className="space-y-4 text-[var(--text-muted)] leading-relaxed text-[0.94rem]">
                  <p>{t("about.profileText")}</p>
                  <p>{t("about.profileText2")}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {infoItems.map((info, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  variants={fadeUpVariant}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={SPRING_SOFT}
                  className="lux-card px-5 py-4 flex items-center gap-3"
                >
                  <span className="text-[var(--accent)] flex-shrink-0">{info.icon}</span>
                  <span className="text-[var(--text-soft)] text-xs sm:text-sm font-medium">{info.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Animated Education Timeline */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={VIEWPORT_CFG} custom={1} variants={cardRevealVariant}
            className="lg:col-span-6"
          >
            <div className="lux-card p-7 sm:p-8 h-full">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]">
                  <FiBookOpen size={16} />
                </div>
                <h3 className="text-base font-bold text-[var(--text)]">{t("about.education")}</h3>
              </div>

              <div className="relative ps-6 space-y-8">
                {/* Animated vertical timeline rule */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  variants={lineDrawVariant}
                  style={{ originY: 0 }}
                  className="absolute top-1.5 bottom-1.5 start-0 w-px bg-[var(--border)]"
                />

                {/* Postgraduate Diploma at Capital University */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  custom={0}
                  variants={fadeUpVariant}
                  className="relative"
                >
                  <span className="absolute -start-[28.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-[var(--bg-2)]">
                    <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" />
                  </span>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="lux-emerald-badge inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {t("about.diploma.status")}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">{t("about.diploma.period")}</span>
                  </div>
                  <h4 className="text-base font-bold text-[var(--text)] leading-snug">
                    {t("about.diploma.degree")}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-[var(--accent)] mt-1">
                    {t("about.diploma.university")}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-500 flex-shrink-0" />
                      {t("about.diploma.point1")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-500 flex-shrink-0" />
                      {t("about.diploma.point2")}
                    </li>
                  </ul>
                </motion.div>

                {/* Bachelor's Degree */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CFG}
                  custom={1}
                  variants={fadeUpVariant}
                  className="relative"
                >
                  <span className="absolute -start-[28.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-2)]" />
                  <p className="text-xs font-medium text-[var(--text-muted)] mb-1">{t("about.grade")}</p>
                  <h4 className="text-base font-bold text-[var(--text)] leading-snug">
                    {t("about.degree")}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-[var(--accent)] mt-1">
                    {t("about.university")}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                    {["about.eduPoint1", "about.eduPoint2", "about.eduPoint3"].map((key, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--text-muted)] flex-shrink-0" />
                        {t(key)}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Pillars */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <FiLayers size={14} style={{ color: "var(--accent)" }} />
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
              {t("about.pillarsTitle")}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CFG}
                variants={cardRevealVariant}
                whileHover={{ y: -6 }}
                transition={SPRING_SOFT}
                className="lux-card p-6 relative overflow-hidden group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-widest" style={{ color: "var(--accent)" }}>
                    0{i + 1}
                  </span>
                  <span className="w-6 h-px bg-[var(--border)] group-hover:w-12 group-hover:bg-[var(--accent)] transition-all duration-300" />
                </div>
                <h4 className="text-sm sm:text-base font-bold text-[var(--text)] mt-3 mb-2">{pillar.title}</h4>
                <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
