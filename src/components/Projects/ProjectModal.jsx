import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiChevronLeft, FiChevronRight, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { stopScroll, startScroll } from "../../lib/lenis";

export default function ProjectModal({ project, onClose }) {
  const [i, setI] = useState(0);
  const n = project?.images.length || 0;

  useEffect(() => { setI(0); }, [project]);

  useEffect(() => {
    if (!project) return;
    stopScroll();
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); startScroll(); };
  }, [project, n, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="pm-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="pm"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={project.fullName}
            initial={{ y: 50, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
          >
            <button className="pm-close" onClick={onClose} aria-label="Close project"><FiX /></button>

            <div className="pm-body">
              <div className="pm-gallery">
                <div className="pm-stage">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={project.images[i]}
                      src={project.images[i]}
                      alt={`${project.title} screenshot ${i + 1}`}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </AnimatePresence>
                  {n > 1 && (
                    <>
                      <button className="pm-nav prev" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Previous image"><FiChevronLeft /></button>
                      <button className="pm-nav next" onClick={() => setI((x) => (x + 1) % n)} aria-label="Next image"><FiChevronRight /></button>
                    </>
                  )}
                </div>
                {n > 1 && (
                  <div className="pm-thumbs">
                    {project.images.map((src, k) => (
                      <button key={src} className={`pm-thumb ${k === i ? "on" : ""}`} onClick={() => setI(k)} aria-label={`Screenshot ${k + 1}`}>
                        <img src={src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="pm-info">
                <span className="cat">{project.index} / {project.category}</span>
                <h2>{project.title}</h2>
                {project.subtitle && <div className="sub">{project.subtitle}</div>}
                <p>{project.description}</p>
                <h4>Tech stack</h4>
                <div className="pm-tech">{project.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                <div className="pm-actions">
                  {project.demo && <a className="btn btn-primary btn-sm" href={project.demo} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a>}
                  {project.github && <a className="btn btn-sm" href={project.github} target="_blank" rel="noreferrer"><FiGithub /> Source</a>}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
