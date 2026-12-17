import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { initLenis, destroyLenis } from "./lib/lenis";
import Loader from "./components/ui/Loader";
import Cursor from "./components/ui/Cursor";
import ScrollProgress from "./components/ui/ScrollProgress";
import Marquee from "./components/ui/Marquee";
import Nav from "./components/Nav/Nav";
import CommandPalette from "./components/Nav/CommandPalette";
import Hero from "./components/Hero/Hero";
import About from "./components/Sections/About";
import Skills from "./components/Sections/Skills";
import Experience from "./components/Sections/Experience";
import Education from "./components/Sections/Education";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Sections/Contact";
import Footer from "./components/Sections/Footer";

const STRIP = ["Full-Stack Development", "Data Science", "Machine Learning", "Product Engineering", "UI Craft"];

const App = () => {
  // Intro plays once per browser session
  const [loading, setLoading] = useState(() => {
    try { return !sessionStorage.getItem("seen-intro"); } catch { return true; }
  });
  const [ready, setReady] = useState(!loading);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    initLenis();
    return destroyLenis;
  }, []);

  // Content mounts once the intro finishes, so entrance animations are seen.
  const finishIntro = () => {
    try { sessionStorage.setItem("seen-intro", "1"); } catch { /* private mode */ }
    setLoading(false);
    setReady(true);
    setTimeout(() => ScrollTrigger.refresh(), 200);
  };

  return (
    <>
      <div className="bg-fx" aria-hidden="true" />
      <Cursor />

      <AnimatePresence>{loading && <Loader key="loader" onDone={finishIntro} />}</AnimatePresence>

      {ready && (
        <>
          <ScrollProgress />
          <Nav />
          <CommandPalette />

          <main>
            <Hero />
            <div className="strip">
              <Marquee
                items={STRIP}
                render={(t, i) => <span className={`strip-item ${i % 2 ? "outline" : ""}`}>{t}</span>}
              />
            </div>
            <About />
            <Skills />
            <Experience />
            <Education />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
};

export default App;
