import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Custom cursor (dot + trailing ring) for fine pointers only.
 * - Grows over links/buttons
 * - Shows a label over elements with data-cursor="Label"
 * - Also drives the --mx/--my glow on every `.glass` card
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const glow = (e) => {
      const card = e.target.closest && e.target.closest(".glass");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", glow, { passive: true });

    if (!fine) return () => window.removeEventListener("pointermove", glow);

    root.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const ringEl = ring.current;

    const last = { x: -100, y: -100 };
    const paint = (el) => {
      const t = el && el.closest && el.closest("[data-cursor], a, button, input, textarea, label");
      const label = t && t.getAttribute("data-cursor");
      ringEl.classList.toggle("is-hover", !!t && !label);
      ringEl.classList.toggle("is-label", !!label);
      ringEl.textContent = label || "";
    };
    const move = (e) => {
      root.classList.add("cursor-on");
      last.x = e.clientX; last.y = e.clientY;
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      paint(e.target);
    };
    // Content moves under a still cursor (scrolling, modals, filtering) — re-evaluate what's beneath it.
    let raf = 0;
    const recheck = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => paint(document.elementFromPoint(last.x, last.y)));
    };
    const clickRecheck = () => setTimeout(recheck, 80);
    window.addEventListener("scroll", recheck, { passive: true });
    window.addEventListener("click", clickRecheck);
    const leave = () => root.classList.remove("cursor-on");
    const down = () => ringEl.classList.add("is-down");
    const up = () => ringEl.classList.remove("is-down");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      root.classList.remove("has-cursor", "cursor-on");
      window.removeEventListener("pointermove", glow);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", recheck);
      window.removeEventListener("click", clickRecheck);
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
