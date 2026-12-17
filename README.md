# Ifadha Imran — Portfolio

Full-Stack Developer · Data Science & AI. Built with React, Three.js (React Three Fiber), GSAP, Framer Motion, Lenis and Tailwind.

## Run it

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build → /build
```

## What's inside

| Feature | Where |
| --- | --- |
| 3D neural-network hero (particles that flee the cursor, wireframe core) | `src/components/Hero/NeuralScene.jsx` |
| Buttery smooth scroll (Lenis ↔ GSAP ScrollTrigger) | `src/lib/lenis.js` |
| Pinned horizontal-scroll "Selected work" + parallax screenshots | `src/components/Projects/Projects.jsx` |
| Filterable archive with cursor-following image preview | same file |
| Project case-study modal (gallery, keyboard nav) | `src/components/Projects/ProjectModal.jsx` |
| Scroll-scrubbed About text, 3D-tilt portrait, count-up stats | `src/components/Sections/About.jsx`, `ui/ScrubText.jsx` |
| Skills marquee rows | `src/components/Sections/Skills.jsx` |
| Custom cursor, magnetic buttons, glow-follow cards | `ui/Cursor.jsx`, `ui/Magnetic.jsx` |
| Active-section nav + mobile menu | `src/components/Nav/Nav.jsx` |
| **Cmd/Ctrl + K** command palette (sections, projects, actions) | `src/components/Nav/CommandPalette.jsx` |
| Design tokens (colours, fonts, spacing) | top of `src/styles/site.css` |

## Editing content

- **Projects, skills, education:** `src/utils/data.js` (unchanged format).
  Presentation extras — category, which 4 are "featured", short taglines — live in `src/utils/projects.js`.
- **Hero copy / rotating words:** `src/components/Hero/Hero.jsx`
- **Colours:** change `--accent` / `--accent-2` in `src/styles/site.css`.
- **3D density:** particle counts in `NeuralScene.jsx` (`130` desktop / `70` mobile).

## Performance & accessibility notes

- Screenshots were converted to resized WebP in `public/img/` (≈120 MB → ≈4 MB). Image paths in `data.js` are mapped automatically.
  **You can delete the old `.png` / `.jpg` screenshots from `public/`** — nothing references them anymore (keep the logos, favicon and résumé PDF).
- The WebGL scene is lazy-loaded, pauses when off-screen, lowers particle count/pixel ratio on mobile, and renders a single static frame for `prefers-reduced-motion`.
- With reduced motion, smooth scroll, pinning and reveal animations are switched off and all content stays visible.
- The pinned horizontal scroll only runs ≥ 900 px wide; on phones it's a native swipe carousel.
- If WebGL isn't available the hero simply renders without the 3D layer.

## Removed

Unused dependencies (`swiper`, `react-slick`, `slick-carousel`, `react-scroll`, `react-router-dom`, `aos`, `@tailwindcss/vite`), the duplicate `main.jsx` entry, the CRA demo files, and the old per-section CSS.
