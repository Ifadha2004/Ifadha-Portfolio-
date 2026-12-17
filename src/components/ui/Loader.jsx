import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/** Intro: counter 0→100 with progress line, then the curtain lifts (exit is handled by AnimatePresence). */
export default function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone?.();
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const DURATION = 2100;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="loader-top">
        <span>Ifadha Imran — Portfolio</span>
        <button className="loader-skip" onClick={finish}>Skip</button>
      </div>

      <div style={{ position: "relative" }}>
        <div className="loader-count">{n}<small>%</small></div>
        <div className="loader-bar"><i style={{ transform: `scaleX(${n / 100})` }} /></div>
      </div>

      <div className="loader-bottom">
        <span>Full-Stack · Data &amp; AI</span>
        <span>Dubai, UAE</span>
      </div>
    </motion.div>
  );
}
