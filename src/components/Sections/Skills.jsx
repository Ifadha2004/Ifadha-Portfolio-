import React, { useMemo } from "react";
import { SKILLS } from "../../utils/data";
import { PROJECTS } from "../../utils/projects";
import Marquee from "../ui/Marquee";
import { Reveal, SectionHead } from "../ui/Reveal";

const uniq = (arr) => {
  const seen = new Set();
  return arr.filter((x) => {
    const k = x.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

const pill = (t) => <span className="tech-pill">{t}</span>;

export default function Skills() {
  const { rowA, rowB } = useMemo(() => {
    const core = uniq(SKILLS.slice(0, 2).flatMap((c) => c.skills.map((s) => s.skills)));
    const coreSet = new Set(core.map((c) => c.toLowerCase()));
    const fromProjects = uniq(PROJECTS.flatMap((p) => p.tech)).filter((t) => !coreSet.has(t.toLowerCase()));
    return { rowA: core, rowB: fromProjects };
  }, []);

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead
          num="02"
          label="Skills"
          title={["Technical", "proficiency"]}
          lead="A full-stack toolkit sharpened across 14 projects — with a growing focus on machine learning and data."
        />
      </div>

      <Reveal>
        <Marquee items={rowA} render={pill} />
        <Marquee items={rowB} reverse render={pill} />
      </Reveal>

      <div className="wrap">
        <div className="skill-cards">
          {SKILLS.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.title} delay={i * 0.08} className="glass skill-card">
                <span className="ico"><Icon /></span>
                <h3>{cat.title}</h3>
                <ul>
                  {uniq(cat.skills.map((s) => s.skills)).map((s) => (
                    <li key={s}><span className="chip">{s}</span></li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
