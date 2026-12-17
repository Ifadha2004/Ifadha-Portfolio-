import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

/** Fade + rise on enter (plays once). */
export function Reveal({ children, delay = 0, y = 36, className = "", as = "div", ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Masked line reveal for big headlines. The heading itself is observed (not the clipped lines)
 *  and each line slides up from below its mask via inherited variants. */
export function LineReveal({ lines, className = "", gradientLast = false, delay = 0, as = "h2" }) {
  const Tag = motion[as] || motion.h2;
  const parent = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: delay } } };
  const child = { hidden: { y: "115%" }, show: { y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } };
  return (
    <Tag
      className={className}
      aria-label={lines.join(" ")}
      variants={parent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
    >
      {lines.map((l, i) => (
        <span className="line" key={i} aria-hidden="true">
          <motion.span
            variants={child}
            className={gradientLast && i === lines.length - 1 ? "grad-text" : ""}
            style={{ display: "inline-block" }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Counts up to `to` when scrolled into view. */
export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export function SectionHead({ num, label, title, lead, right }) {
  return (
    <div className="section-head">
      <div>
        <Reveal><div className="eyebrow">{num} — {label}</div></Reveal>
        <LineReveal className="h2" lines={title} gradientLast />
        {lead && <Reveal delay={0.2}><p className="lead" style={{ marginTop: "1.4rem" }}>{lead}</p></Reveal>}
      </div>
      {right}
    </div>
  );
}
