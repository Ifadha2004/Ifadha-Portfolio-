import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "../../utils/projects";
import { SECTIONS } from "./Nav";
import { scrollToTarget, stopScroll, startScroll } from "../../lib/lenis";

const EMAIL = "ifadhaimran04@gmail.com";

/** Cmd/Ctrl + K — jump to any section, project or action. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const close = () => setOpen(false);

  const items = useMemo(() => {
    const go = (id) => () => scrollToTarget(`#${id}`);
    return [
      ...SECTIONS.map((s) => ({ group: "Navigate", label: s.label, hint: `#${s.id}`, run: go(s.id) })),
      { group: "Actions", label: "Download CV", hint: "PDF", run: () => window.open("/Mohamed-Imran-Ifadha-Resume.pdf", "_blank") },
      {
        group: "Actions", label: "Copy email address", hint: EMAIL,
        run: () => navigator.clipboard?.writeText(EMAIL).then(() => window.dispatchEvent(new CustomEvent("toast", { detail: "Email copied" }))),
      },
      { group: "Actions", label: "Open GitHub", hint: "↗", run: () => window.open("https://github.com/Ifadha2004", "_blank") },
      { group: "Actions", label: "Open LinkedIn", hint: "↗", run: () => window.open("https://www.linkedin.com/in/ifadha-imran-016291369", "_blank") },
      ...PROJECTS.map((p) => ({
        group: "Projects", label: p.title, hint: p.category,
        run: () => window.dispatchEvent(new CustomEvent("open-project", { detail: { id: p.id } })),
      })),
    ];
  }, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(s)) : items;
  }, [q, items]);

  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") close();
    };
    const openIt = () => setOpen(true);
    window.addEventListener("keydown", key);
    window.addEventListener("open-palette", openIt);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("open-palette", openIt);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ(""); setSel(0); stopScroll();
      setTimeout(() => inputRef.current?.focus(), 30);
    } else startScroll();
    return startScroll;
  }, [open]);

  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => {
    listRef.current?.querySelector(".is-sel")?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const run = (item) => {
    if (!item) return;
    close();
    setTimeout(item.run, 120);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(results[sel]); }
  };

  let lastGroup = null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            className="cmdk"
            role="dialog"
            aria-label="Command palette"
            initial={{ y: -16, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Jump to a section, project or action…"
              aria-label="Search commands"
            />
            <div className="cmdk-list" ref={listRef} data-lenis-prevent>
              {results.length === 0 && <div className="cmdk-empty">No results for “{q}”</div>}
              {results.map((it, i) => {
                const header = it.group !== lastGroup ? <div className="cmdk-group" key={`g${it.group}`}>{it.group}</div> : null;
                lastGroup = it.group;
                return (
                  <React.Fragment key={`${it.group}-${it.label}`}>
                    {header}
                    <button
                      className={`cmdk-item ${i === sel ? "is-sel" : ""}`}
                      onMouseMove={() => setSel(i)}
                      onClick={() => run(it)}
                    >
                      <span>{it.label}</span>
                      <small>{it.hint}</small>
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
            <div className="cmdk-foot"><span>↑↓ navigate</span><span>↵ select</span><span>esc close</span></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
