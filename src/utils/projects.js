import { MY_PROJECTS } from "./data";

// Screenshots were converted to resized WebP in /public/img (see README).
const toWebp = (src = "") => {
  const base = src.split("/").pop().replace(/\.(png|jpe?g)$/i, "").trim().replace(/\s+/g, "-");
  return `/img/${base}.webp`;
};

const isUrl = (v) => typeof v === "string" && /^https?:\/\//i.test(v);

// Presentation metadata layered on top of the content in data.js.
const META = [
  { key: "AnatomiQ", category: "AI & Data", featured: true, tagline: "Identifies 10 anatomical classes across X-ray, CT and MRI with calibrated, uncertainty-aware confidence." },
  { key: "Amara Voss", category: "Web", featured: true, tagline: "Photography gallery and event booking with Stripe Checkout, verified webhooks and capacity management." },
  { key: "Global Metabolic", category: "AI & Data", featured: true, tagline: "Global obesity, diabetes and blood-pressure trends explored with clustering, PCA and forecasting." },
  { key: "Mulaan", category: "Web", featured: true, tagline: "Editorial luxury modest-wear storefront with variant selection and WhatsApp ordering." },
  { key: "Ideal Factory", category: "Web" },
  { key: "MealMinder", category: "AI & Data" },
  { key: "FinBuddy", category: "AI & Data" },
  { key: "GasByGas", category: "Full-Stack" },
  { key: "DreamDay", category: "Full-Stack" },
  { key: "TravelMate", category: "AI & Data" },
  { key: "BookHaven", category: "Full-Stack" },
  { key: "Blogs ByIfi", category: "Web" },
  { key: "Earth Savior", category: "Web" },
  { key: "Full-Stack Task", category: "Full-Stack" },
];

const firstSentence = (t = "") => {
  const s = t.split(/(?<=[.!?])\s/)[0] || t;
  return s.length > 150 ? s.slice(0, 147).trimEnd() + "…" : s;
};

export const PROJECTS = MY_PROJECTS.map((p, i) => {
  const [title, subtitle] = p.Pname.split(" — ");
  const meta = META.find((m) => p.Pname.startsWith(m.key)) || {};
  return {
    id: i,
    index: String(i + 1).padStart(2, "0"),
    title: title.trim(),
    subtitle: subtitle ? subtitle.trim() : "",
    fullName: p.Pname,
    description: p.Pdescription,
    tagline: meta.tagline || firstSentence(p.Pdescription),
    category: meta.category || "Web",
    featured: !!meta.featured,
    tech: p.tech || [],
    images: (p.images || []).map(toWebp),
    github: isUrl(p.github) ? p.github : "",
    demo: isUrl(p.demo) ? p.demo : "",
  };
});

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const CATEGORIES = ["All", "AI & Data", "Web", "Full-Stack"];
