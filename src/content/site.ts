// Every word on the site lives here. Components only lay it out.

const email = "razimmammadli@gmail.com";

export type Token = { word: string; vector: readonly number[] };

// The tagline, one entry per word. The hero grid is the softmax of these vectors' dot products.
// The four numbers mean: learning, shipping, making, connecting. Change them to change the pattern.
const tagline: readonly Token[] = [
  { word: "I", vector: [0.3, 0.3, 0.7, 1.1] },
  { word: "build", vector: [0.8, 0.9, 1.2, 0.1] },
  { word: "machine", vector: [1.7, 0.1, 0.2, 0] },
  { word: "learning", vector: [1.8, 0, 0.5, 0.1] },
  { word: "models", vector: [1.6, 0.4, 0.4, 0] },
  { word: "and", vector: [0.2, 0.2, 0.1, 1.5] },
  { word: "ship", vector: [0.1, 1.5, 1.1, 0.1] },
  { word: "production", vector: [0.2, 1.8, 0.2, 0.1] },
  { word: "software.", vector: [0.5, 1.6, 0.4, 0] },
];

export const site = {
  name: "Razim Mammadli",
  url: "https://razim021.github.io",
  seo: {
    title: "Razim Mammadli — Machine Learning Engineer",
    description:
      "M.Eng student in ECE (ML/AI) at Duke University. I build machine learning models and ship production software. Seeking Summer 2027 internships.",
  },
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "About", href: "/#about" },
    { label: "Résumé", href: "/Razim_Mammadli_Resume.pdf" },
    { label: "Email", href: `mailto:${email}` },
  ],
  meta: [
    { label: "Affiliation", value: "Duke University, M.Eng ECE (ML/AI)" },
    { label: "Focus", value: "ML engineering, LLMs, multimodal models" },
    { label: "Seeking", value: "Summer 2027 internships" },
  ],
  contact: { label: "Contact", email, copy: "copy", copied: "copied" },
  tagline,
  ui: {
    skip: "Skip to content",
    nav: "Main",
    map: "Highlighted word",
  },
};
