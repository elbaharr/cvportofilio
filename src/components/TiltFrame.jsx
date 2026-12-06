import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export default function TiltFrame({ children, className = "", maxTilt = 4.5 }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rx, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 24 });
  const smoothGx = useSpring(gx, { stiffness: 200, damping: 26 });
  const smoothGy = useSpring(gy, { stiffness: 200, damping: 26 });
  const smoothGlare = useSpring(glareOpacity, { stiffness: 220, damping: 26 });

  const glareBg = useMotionTemplate`radial-gradient(circle 280px at ${smoothGx}% ${smoothGy}%, rgba(255,255,255,0.16), transparent 72%)`;

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set(-(py - 0.5) * maxTilt * 2);
    gx.set(px * 100);
    gy.set(py * 100);
    glareOpacity.set(1);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg, opacity: smoothGlare }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
        />
      </motion.div>
    </div>
  );
}
