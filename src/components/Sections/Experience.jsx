import React from "react";
import { FiCpu, FiDatabase, FiShield } from "react-icons/fi";
import { Reveal, SectionHead } from "../ui/Reveal";

const ACHIEVEMENTS = [
  "Contributed across both front-end and back-end layers of production-grade ERP systems, spanning procurement, finance, inventory and core business operations.",
  "Worked cross-functionally to translate business requirements into scalable, maintainable technical solutions.",
  "Applied a strong problem-solving mindset to resolve critical bugs and improve reliability under production conditions.",
  "Consistently met project deadlines while balancing feature delivery with code quality and architectural consistency.",
];

const CARDS = [
  {
    icon: <FiCpu />,
    title: "Backend Development",
    meta: "Node.js • REST APIs",
    text: "Designed scalable backend services, implemented RESTful APIs, handled authentication, business logic and secure communication between frontend and database layers.",
    tags: ["Node.js", "Express", "JWT"],
  },
  {
    icon: <FiDatabase />,
    title: "Database Engineering",
    meta: "MySQL",
    text: "Optimized SQL queries, improved database performance, designed efficient schemas and ensured reliable data integrity across enterprise ERP modules.",
    tags: ["MySQL", "SQL", "Performance"],
  },
  {
    icon: <FiShield />,
    title: "Code Quality & Collaboration",
    meta: "Production Ready",
    text: "Maintained clean, maintainable code through Git workflows, peer reviews, debugging, validation and continuous improvement across production systems.",
    tags: ["Git", "Clean Code", "Debugging"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead
          num="03"
          label="Experience"
          title={["Professional", "experience"]}
          lead="Designing and building scalable, production-ready ERP solutions with a focus on efficiency and clean architecture."
        />

        <div className="xp-grid">
          <Reveal className="glass xp-main">
            <div>
              <div className="xp-meta">
                <span className="chip">Oct 2023 – Dec 2025</span>
                <span className="chip">2+ years</span>
              </div>
              <h3>Full-Stack Developer</h3>
              <div className="co">VisualSoft (Pvt) Ltd</div>
              <p className="d">
                Designed, developed and maintained enterprise ERP applications used across
                procurement, finance, inventory and business operations — collaborating with
                cross-functional teams to ship scalable solutions with production stability.
              </p>
              <div className="tags">
                {["React", "Node.js", "Express", "MySQL", "REST APIs", "Git", "ERP"].map((t) => (
                  <span className="chip" key={t}>{t}</span>
                ))}
              </div>
            </div>
            <ul className="ach">
              {ACHIEVEMENTS.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </Reveal>

          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className="glass xp-card">
              <span className="ico">{c.icon}</span>
              <h4>{c.title}</h4>
              <span className="m">{c.meta}</span>
              <p>{c.text}</p>
              <div className="tags">{c.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
