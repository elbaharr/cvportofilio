export const LUX_EASE = [0.22, 1, 0.36, 1];

export const SPRING_SOFT = {
  type: "spring",
  stiffness: 240,
  damping: 24,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 380,
  damping: 26,
};

export const VIEWPORT_CFG = { once: true, amount: 0.12 };

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.08,
      ease: LUX_EASE,
    },
  }),
};

export const cardRevealVariant = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: i * 0.08,
      ease: LUX_EASE,
    },
  }),
};

export const lineDrawVariant = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 0.95, ease: LUX_EASE },
  },
};

export const dividerDrawVariant = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.75, delay: 0.12, ease: LUX_EASE },
  },
};

export const chipStaggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

export const chipItemVariant = {
  hidden: { opacity: 0, y: 10, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: LUX_EASE },
  },
};
