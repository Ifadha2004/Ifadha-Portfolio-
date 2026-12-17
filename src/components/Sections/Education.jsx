import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { WORK_EXPERIENCE } from "../../utils/data";
import { Reveal, SectionHead } from "../ui/Reveal";

export default function Education() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 80%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHead num="04" label="Education" title={["Academic", "journey"]} />

        <div className="tl" ref={ref}>
          <div className="tl-line"><motion.i style={{ scaleY }} /></div>
          {WORK_EXPERIENCE.map((e, i) => (
            <div className="tl-item" key={e.title}>
              <Reveal className="tl-date" y={20}>{e.date.replace(/[()]/g, "")}</Reveal>
              <Reveal delay={0.08} className="glass tl-card">
                <h3>{e.title}</h3>
                <div className="u">{e.university}</div>
                <p>{e.description}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
