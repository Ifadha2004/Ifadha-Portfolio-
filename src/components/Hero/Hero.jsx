import React, { Suspense, lazy, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Magnetic from "../ui/Magnetic";
import { scrollToTarget } from "../../lib/lenis";

const NeuralScene = lazy(() => import("./NeuralScene"));

class SceneBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(err) { console.warn("3D scene unavailable:", err); }
  render() { return this.state.failed ? null : this.props.children; }
}

const WORDS = ["intelligent products", "scalable systems", "polished interfaces", "data-driven apps"];

/** Letter-by-letter masked reveal. `grad` spreads the gradient across the whole word. */
const Chars = ({ text, delay = 0, grad = false }) => {
  const chars = text.split("");
  return chars.map((c, i) => (
    <motion.span
      key={i}
      className="ch"
      initial={{ y: "115%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.045 }}
      style={
        grad
          ? {
              backgroundImage: "var(--accent-grad)",
              backgroundSize: `${chars.length * 100}% 100%`,
              backgroundPosition: `${(i / Math.max(1, chars.length - 1)) * 100}% 0`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }
          : undefined
      }
    >
      {c}
    </motion.span>
  ));
};

export default function Hero() {
  const [w, setW] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setW((i) => (i + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  const fade = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay },
  });

  return (
    <section id="hero" className="hero">
      <SceneBoundary>
        <Suspense fallback={null}>
          <NeuralScene />
        </Suspense>
      </SceneBoundary>

      <div className="wrap hero-inner">
        <motion.div className="hero-badges" {...fade(0.1)}>
          <span className="badge">
            <img src="/img/4Z7A9620.webp" alt="" />
            <span className="live-dot" /> Available for work
          </span>
          <span className="badge no-avatar">
            <HiOutlineLocationMarker style={{ color: "var(--accent)", fontSize: "1rem" }} /> Dubai, UAE
          </span>
        </motion.div>

        <h1 className="hero-name" aria-label="Ifadha Imran">
          <span className="line" aria-hidden="true"><Chars text="Ifadha" delay={0.15} /></span>
          <span className="line" aria-hidden="true"><Chars text="Imran" delay={0.4} grad /></span>
        </h1>

        <motion.div className="hero-role" {...fade(0.9)}>
          <span>Full-Stack Developer building</span>
          <span className="swap grad-text">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={w}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {WORDS[w]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        <motion.p className="hero-desc" {...fade(1.05)}>
          MSc student in Data Science &amp; AI. I bridge complex data and elegant user
          experiences — high-performance products from database to pixel.
        </motion.p>

        <motion.div className="hero-cta" {...fade(1.2)}>
          <Magnetic>
            <button className="btn btn-primary" onClick={() => scrollToTarget("#projects")}>
              View my work <span aria-hidden="true">→</span>
            </button>
          </Magnetic>
          <Magnetic>
            <a className="btn" href="/Mohamed-Imran-Ifadha-Resume.pdf" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </Magnetic>
          <Magnetic>
            <button className="btn" onClick={() => scrollToTarget("#contact")}>Contact me</button>
          </Magnetic>
        </motion.div>
      </div>

      <motion.div className="hero-foot" {...fade(1.5)}>
        <span>25.20° N · 55.27° E</span>
        <button className="hero-scroll" onClick={() => scrollToTarget("#about")} aria-label="Scroll to About section">
          Scroll <i />
        </button>
      </motion.div>
    </section>
  );
}
