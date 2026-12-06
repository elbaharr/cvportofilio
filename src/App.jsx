import React, { useEffect } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    document.documentElement.classList.remove("dive-locked");
    document.body.classList.remove("dive-locked");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[100] origin-left"
        style={{ scaleX, background: "linear-gradient(90deg, var(--accent), var(--text))" }}
      />

      <main className="bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  );
}

export default App;
