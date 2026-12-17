import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../lib/lenis";

gsap.registerPlugin(ScrollTrigger);

/** Words light up one by one as the paragraph scrolls through the viewport. */
export default function ScrubText({ text, className = "" }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current.querySelectorAll(".w"),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.2,
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 55%", scrub: 0.6 },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <p ref={ref} className={`scrub ${className}`}>
      {text.split(" ").map((w, i) => (
        <span className="w" key={i}>{w}</span>
      ))}
    </p>
  );
}
