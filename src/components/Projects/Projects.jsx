import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { FEATURED, PROJECTS, CATEGORIES } from "../../utils/projects";
import ProjectModal from "./ProjectModal";
import { SectionHead } from "../ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

/* ---- pinned horizontal scroller (desktop) / swipe carousel (mobile) ------ */
function FeaturedScroller({ onOpen }) {
  const pin = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const counter = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
      const tween = gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.current.style.transform = `scaleX(${self.progress})`;
            const idx = Math.min(FEATURED.length - 1, Math.round(self.progress * (FEATURED.length - 1)));
            counter.current.textContent = String(idx + 1).padStart(2, "0");
          },
        },
      });
      // image parallax inside each card, driven by the horizontal tween
      gsap.utils.toArray(".work-media img", track.current).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".work-card"),
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={pin} className="work-pin">
      <div className="wrap" style={{ width: "100%" }}>
        <div className="work-head">
          <div>
            <div className="eyebrow">05 — Projects</div>
            <h2 className="h2">Selected <span className="grad-text">work</span></h2>
          </div>
          <div className="work-counter">
            <b ref={counter}>01</b> / {String(FEATURED.length).padStart(2, "0")}
          </div>
        </div>
      </div>

      <div ref={track} className="work-track">
        {FEATURED.map((p) => (
          <article key={p.id} className="glass work-card">
            <div className="work-media" data-cursor="View" onClick={() => onOpen(p)}>
              <img src={p.images[0]} alt={`${p.title} screenshot`} loading="lazy" draggable="false" />
            </div>
            <div className="work-info">
              <div className="work-top"><span>{p.index} / {p.category}</span></div>
              <h3>{p.title}</h3>
              {p.subtitle && <div className="sub">{p.subtitle}</div>}
              <p>{p.tagline}</p>
              <div className="work-tech">
                {p.tech.slice(0, 6).map((t) => <span className="chip" key={t}>{t}</span>)}
                {p.tech.length > 6 && <span className="chip">+{p.tech.length - 6}</span>}
              </div>
              <div className="work-actions">
                <button className="btn btn-primary btn-sm" onClick={() => onOpen(p)}>Case study <FiArrowUpRight /></button>
                {p.demo && <a className="btn btn-sm" href={p.demo} target="_blank" rel="noreferrer">Live <FiArrowUpRight /></a>}
                {p.github && <a className="btn btn-sm" href={p.github} target="_blank" rel="noreferrer"><FiGithub /> Code</a>}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="work-bar"><i ref={bar} /></div>
    </div>
  );
}

/* ---- filterable index with cursor-following preview ---------------------- */
function ProjectIndex({ onOpen }) {
  const [cat, setCat] = useState("All");
  const [hover, setHover] = useState(null);
  const preview = useRef(null);
  const xy = useRef({});
  const placed = useRef(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    xy.current.x = gsap.quickTo(preview.current, "x", { duration: 0.5, ease: "power3" });
    xy.current.y = gsap.quickTo(preview.current, "y", { duration: 0.5, ease: "power3" });
  }, []);

  const track = (e) => {
    if (!xy.current.x) return;
    if (!placed.current) {
      // first hover: jump straight to the cursor instead of flying in from the corner
      gsap.set(preview.current, { x: e.clientX + 28, y: e.clientY - 110 });
      placed.current = true;
      return;
    }
    xy.current.x(e.clientX + 28);
    xy.current.y(e.clientY - 110);
  };

  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);

  return (
    <div className="wrap" style={{ paddingTop: "clamp(4rem, 9vw, 7rem)" }}>
      <SectionHead
        num="06"
        label="Archive"
        title={["All", "projects"]}
        right={
          <div className="filters" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={`filter ${cat === c ? "is-active" : ""}`} onClick={() => setCat(c)}>
                {cat === c && <motion.i layoutId="filter-bg" className="f-bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span>{c}</span>
              </button>
            ))}
          </div>
        }
      />

      <div className="plist" onPointerMove={track} onPointerLeave={() => { setHover(null); placed.current = false; }}>
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p) => (
            <motion.button
              layout
              key={p.id}
              className="prow"
              data-cursor="Open"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              onClick={() => onOpen(p)}
              onPointerEnter={(e) => { track(e); setHover(p); }}
            >
              <span className="i">{p.index}</span>
              <span className="t">{p.title}</span>
              <span className="c">{p.category}</span>
              <span className="s">{p.tech.slice(0, 3).join(" · ")}</span>
              <span className="a"><FiArrowUpRight /></span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <div ref={preview} className={`hover-preview ${hover && placed.current ? "on" : ""}`} aria-hidden="true">
        {hover && <img src={hover.images[0]} alt="" />}
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const open = (e) => setSelected(PROJECTS[e.detail.id] || null);
    window.addEventListener("open-project", open);
    // images/fonts settle → recalc pin distances
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 600);
    return () => {
      window.removeEventListener("open-project", open);
      window.removeEventListener("load", refresh);
      clearTimeout(t);
    };
  }, []);

  return (
    <section id="projects" className="work">
      <FeaturedScroller onOpen={setSelected} />
      <ProjectIndex onOpen={setSelected} />
      <div style={{ height: "clamp(4rem, 9vw, 7rem)" }} />
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
