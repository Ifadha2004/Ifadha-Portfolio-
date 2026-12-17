import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToTarget, stopScroll, startScroll } from "../../lib/lenis";

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...SECTIONS.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    menu ? stopScroll() : startScroll();
    return startScroll;
  }, [menu]);

  const go = (id) => (e) => {
    e.preventDefault();
    setMenu(false);
    setTimeout(() => scrollToTarget(`#${id}`), menu ? 50 : 0);
  };

  return (
    <>
      <nav className="nav" aria-label="Primary">
        <div className="nav-pill">
          <a href="#hero" className="nav-logo" onClick={go("hero")} aria-label="Back to top">
            <i /> Ifadha
          </a>

          <ul className="nav-links">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  className={`nav-link ${active === s.id ? "is-active" : ""}`}
                >
                  {active === s.id && (
                    <motion.span layoutId="nav-bg" className="nav-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="nav-kbd"
            onClick={() => window.dispatchEvent(new Event("open-palette"))}
            aria-label="Open command palette"
          >
            <span>⌘K</span>
          </button>

          <button className="nav-burger" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {SECTIONS.map((s, i) => (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                onClick={go(s.id)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.5 }}
              >
                <span>0{i + 1}</span>{s.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
