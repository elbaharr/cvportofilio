import React from "react";
import { motion } from "framer-motion";
import { FiHeart, FiArrowUp } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { SOCIAL_LINKS } from "../data/portfolioData";
import { SPRING_SOFT } from "../utils/motion";

function Footer() {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)]">{t("footer.copyright")}</p>

        <div className="flex items-center gap-5">
          <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            {t("footer.designedBy")}
            <FiHeart size={12} style={{ color: "var(--accent)" }} />
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text)] hover:text-[var(--accent)] transition-colors font-semibold"
            >
              {t("footer.author")}
            </a>
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING_SOFT}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-soft)] hover:text-[var(--text)] px-3 py-1.5 rounded-lg border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors cursor-pointer"
          >
            <span>{t("footer.backToTop")}</span>
            <FiArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
