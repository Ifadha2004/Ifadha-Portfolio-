import React, { useRef } from "react";
import ScrubText from "../ui/ScrubText";
import { Reveal, Counter } from "../ui/Reveal";
import { PROJECTS } from "../../utils/projects";

const TECH_COUNT = new Set(PROJECTS.flatMap((p) => p.tech.map((t) => t.toLowerCase()))).size;

const STATS = [
  { n: 2, s: "+", label: "years as a full-stack dev" },
  { n: 14, s: "", label: "projects in this portfolio" },
  { n: 4, s: "", label: "qualifications, MSc in progress" },
  { n: TECH_COUNT, s: "", label: "technologies used across projects" },
];

/** Portrait that tilts in 3D toward the cursor. */
function Portrait() {
  const frame = useRef(null);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.current.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  const leave = () => (frame.current.style.transform = "rotateY(0) rotateX(0)");
  return (
    <Reveal className="portrait" y={50}>
      <div onPointerMove={move} onPointerLeave={leave}>
        <div className="portrait-frame" ref={frame}>
          <img src="/img/Me.webp" alt="Portrait of Ifadha Imran" loading="lazy" />
          <div className="portrait-tag">
            <b>Dubai, UAE</b><br />MSc Data Science &amp; AI
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="about-grid">
          <Portrait />

          <div>
            <Reveal><div className="eyebrow">01 — About</div></Reveal>
            <ScrubText text="I’m Ifadha — a software engineer with two years of hands-on experience as a full-stack developer, now going deep on data science and AI. I turn complex ideas and messy data into clean, scalable, human-friendly products." />

            <Reveal delay={0.1} className="about-body">
              <p>
                I completed my BEng (Hons) in Software Engineering at London Metropolitan
                University and I’m currently pursuing an MSc in Data Science and Artificial
                Intelligence at Middlesex University Dubai. My toolbox spans Java, Python, C#,
                JavaScript, React, SQL and the modern web stack.
              </p>
              <p>
                My focus is continuous improvement, hands-on learning and building projects that
                matter — from front-end detail to back-end logic and the data underneath. Let’s
                build something meaningful together.
              </p>
            </Reveal>

            <div className="stats">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="glass stat">
                  <b className="grad-text"><Counter to={s.n} suffix={s.s} /></b>
                  <span>{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
