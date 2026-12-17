import React from "react";
import { scrollToTarget } from "../../lib/lenis";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-word" aria-hidden="true">IFADHA</div>
        <div className="footer-row">
          <span>© {new Date().getFullYear()} Ifadha Imran · Dubai, UAE</span>
          <span>React · Three.js · GSAP · Framer Motion</span>
          <button className="btn btn-sm" onClick={() => scrollToTarget("#hero")}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
