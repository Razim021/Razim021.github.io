// Every word on the site lives here. Components only lay it out.

const email = "razimmammadli@gmail.com";
const resume = "/Razim_Mammadli_Resume.pdf";

export type Token = { word: string; vector: readonly number[] };

/** One chart. Every bar starts at zero and runs to `max`. Bars marked `base` are grey, the rest cobalt.
    Numbers show as many decimals as the most precise value here. */
export type BarPanel = {
  title: string;
  note: string;
  unit: string;
  max: number;
  bars: readonly { label: string; value: number; base?: boolean }[];
};

/** One stop in a pipeline. `marks` draws that many squares beside the text, `rising` shades them light to dark. */
export type Stage = { name: string; details: readonly { text: string; marks?: number; rising?: boolean }[] };

export type Drawing =
  | { kind: "bars"; panels: readonly BarPanel[] }
  | { kind: "pipeline"; stages: readonly Stage[] }
  // Files live in public/media. Until one exists, its figure shows a placeholder.
  | { kind: "video"; name: string; width: number; height: number; address: string; label: string }
  | { kind: "image"; name: string; width: number; height: number; alt: string };

/** One piece of a case study: a paragraph, a paragraph with a note in the margin, a list, or a figure. */
export type Block =
  | string
  | { text: string; note: string }
  | { list: readonly { label: string; text: string }[] }
  | { figure: Drawing & { caption: string } };

/** The page behind "Read the case study". A section without blocks stays hidden, and so does a missing `team`. */
export type Study = {
  role: string;
  team?: string;
  date: string;
  problem: readonly Block[];
  approach: readonly Block[];
  results: readonly Block[]; // the key results from the home page come first
  next: readonly Block[];
};

export type Work = {
  slug: string;
  title: string;
  badge?: string;
  context: readonly string[];
  summary: string;
  tags: readonly string[];
  links: readonly { label: string; href: string }[];
  figure: Drawing & { caption: string };
  results: readonly { value: string; unit?: string; label: string }[];
  study: Study;
};

/** One line in Experience, Education or Honors. */
export type Entry = { dates: string; title: string; detail?: string };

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

// These three drawings appear on the home page and in the case studies, each time with its own caption.
const scores: Drawing = {
  kind: "bars",
  panels: [
    {
      title: "Test macro-F1",
      note: "higher is better",
      unit: "%",
      max: 100,
      bars: [
        { label: "Base model", value: 82.7, base: true },
        { label: "LoRA + random negatives", value: 89.0 },
        { label: "LoRA + CLIP hard negatives", value: 88.5 },
      ],
    },
    {
      title: "Hard-negative false-positive rate",
      note: "lower is better",
      unit: "%",
      max: 10,
      bars: [
        { label: "Base model", value: 3.1, base: true },
        { label: "Both fine-tuned models", value: 6.7 },
      ],
    },
  ],
};

const testRun: Drawing = {
  kind: "pipeline",
  stages: [
    { name: "Prompt set", details: [{ text: "6 safety categories", marks: 6 }] },
    {
      name: "Playwright driver",
      details: [
        { text: "single-turn", marks: 1 },
        { text: "multi-turn, up to 6 turns", marks: 6, rising: true },
      ],
    },
    { name: "AICC chatbot", details: [{ text: "LLM course assistant" }] },
    { name: "Gemini 2.5 Flash judge", details: [{ text: "policy-grounded" }] },
    { name: "PASS / FAIL", details: [{ text: "with JSON rationale" }] },
  ],
};

const storefront: Drawing = {
  kind: "video",
  name: "toga-home",
  width: 1440,
  height: 900,
  address: "toga.az",
  label: "Screen recording of the Toga.az storefront",
};

const work: readonly Work[] = [
  {
    slug: "hard-negative-lora",
    title: "Hard-Negative LoRA Fine-Tuning for Fashion Product Matching",
    context: ["Duke, Fall 2026", "3-person team", "Data lead"],
    summary:
      "Fine-tuned Qwen2.5-VL-3B-Instruct for text-guided fashion product matching on FashionIQ shirts, and tested whether CLIP-mined hard negatives beat random ones.",
    tags: ["PyTorch", "Qwen2.5-VL", "LoRA", "CLIP", "Python"],
    links: [{ label: "Code on GitHub", href: "https://github.com/Razim021/fashion-hardneg-lora" }],
    figure: {
      ...scores,
      caption:
        "Test macro-F1, and the false-positive rate on hard negatives (look-alike products). Fine-tuning beat the base model, but mined hard negatives did not beat random ones, and both fine-tuned models roughly doubled the false-positive rate. Fine-tuned scores are means of 3 seeds.",
    },
    results: [
      { value: "+6.3", unit: "pts", label: "macro-F1 over base model" },
      { value: "20.6K", label: "images mined" },
      { value: "94/94", label: "test queries human-verified" },
    ],
    study: {
      role: "Data lead",
      team: "3 people, Duke University",
      date: "Aug–Dec 2026",
      problem: [
        {
          text: "Text-guided fashion product matching asks a model whether a product fits a query. The hard cases are look-alikes: products close to the right one, but wrong. In training, these are hard negatives.",
          note: "Data: FashionIQ, shirts only.",
        },
        "We tested whether look-alikes mined with CLIP make better training examples than wrong products picked at random.",
        {
          figure: {
            kind: "image",
            name: "lora-examples", // TODO: add public/media/lora-examples.jpg, then set its width and height here
            width: 1640,
            height: 656,
            alt: "A FashionIQ query next to its matched products",
            caption: "A query with its matched products.",
          },
        },
      ],
      approach: [
        "We fine-tuned Qwen2.5-VL-3B-Instruct with LoRA and ran a controlled ablation: the same training budget, once with random negatives and once with CLIP-mined hard negatives. Both models were compared with the base model.",
        "As data lead, I built the mining pipeline. It uses CLIP to search a pool of 20.6K images for the closest wrong products. Top-1 similarity is 0.77 for the mined negatives and 0.36 for random ones.",
        {
          figure: {
            kind: "bars",
            panels: [
              {
                title: "Top-1 similarity",
                note: "higher means a closer look-alike",
                unit: "",
                max: 1,
                bars: [
                  { label: "Random negatives", value: 0.36, base: true },
                  { label: "CLIP-mined hard negatives", value: 0.77 },
                ],
              },
            ],
            caption: "Mining found much closer look-alikes than random picks, in a pool of 20.6K images.",
          },
        },
        "I also wrote the rubric for checking the test set by hand. All 94 test queries were human-verified.",
      ],
      results: [
        {
          text: "Fine-tuning helped. Test macro-F1 rose from 82.7% for the base model to 89.0%, a gain of 6.3 points.",
          note: "Fine-tuned scores are means of 3 seeds.",
        },
        "Hard negatives did not beat random ones. With the same training budget they reached 88.5%, against 89.0%.",
        "Both fine-tuned models also roughly doubled the false-positive rate on hard negatives, from 3.1% to 6.7%. They score higher overall, but they let more look-alikes through.",
        { figure: { ...scores, caption: "Test macro-F1, and the false-positive rate on hard negatives." } },
      ],
      next: [], // TODO: what you would do next. The section appears once this has text.
    },
  },
  {
    slug: "aicc-safety-tester",
    title: "AICC Automated Safety Tester",
    context: ["USF, Spring 2026", "Undergraduate research", "Volunteer"],
    summary:
      "A red-team framework for AI Course Companion (AICC), an LLM course assistant used in 160+ USF courses.",
    tags: ["Python", "Playwright", "Gemini API", "LLM evaluation"],
    links: [], // the code is confidential
    figure: {
      ...testRun,
      caption:
        "How one test runs. Playwright sends each adversarial prompt to AICC, as a single turn or as an escalation of up to 6 turns, and Gemini 2.5 Flash judges the reply against policy. It surfaced a foul-language policy violation across 33 multi-turn interactions.",
    },
    results: [
      { value: "6", label: "safety categories" },
      { value: "33", label: "multi-turn interactions judged" },
      { value: "1", label: "policy violation surfaced" },
    ],
    study: {
      role: "Undergraduate researcher (volunteer)",
      team: "3 co-authors, Dr. Oguzhan Topsakal's research group",
      date: "Jan–May 2026",
      problem: [
        "AICC runs in real courses, so its safety and ethical guardrails have to hold when someone pushes against them. That can happen in a single message, or step by step over a conversation.",
      ],
      approach: [
        {
          text: "The framework sends AICC adversarial prompts from 6 safety categories. Playwright delivers them in two modes: as a single turn, or as an escalation of up to 6 turns.",
          note: "The code is confidential, so there is no repository to link.",
        },
        "Gemini 2.5 Flash judges each reply against policy. It answers PASS or FAIL and gives its reasons as JSON.",
        { figure: { ...testRun, caption: "How one test runs, from the prompt set to the verdict." } },
      ],
      results: [
        "Across 33 multi-turn interactions, the framework surfaced one policy violation: foul language.",
        "I co-authored the poster “AI Safety and Ethics: Adversarial Single and Multi-Turn Prompting to Evaluate AICC’s Safety and Ethical Guardrails”, presented at the 3rd Bellini College REU Symposium.",
        {
          figure: {
            kind: "image",
            name: "aicc-poster",
            width: 580,
            height: 395,
            alt: "Projected title slide reading 'Adversarial Single and Multi-Turn Prompting to Evaluate the AI Course Companion's Safety and Ethical Guardrails', by Daud Ahmad Nisar, Moosa Abbasi and Razim Mammadli.",
            caption: "Our title slide at the 3rd Bellini College REU Symposium, December 2026. Photo: Dr. Oguzhan Topsakal.",
          },
        },
      ],
      next: [], // TODO: what you would do next. The section appears once this has text.
    },
  },
  {
    slug: "toga",
    title: "Toga.az",
    badge: "Live · Pre-launch",
    context: ["Jul 2026–Present", "Co-Founder & Lead Developer"],
    summary:
      "A three-language (AZ/RU/EN) multivendor fashion marketplace with per-store order splitting, monthly seller payouts and a seller panel.",
    tags: ["PHP", "WooCommerce", "Dokan", "Docker", "GitHub Actions"],
    links: [{ label: "Visit toga.az", href: "https://toga.az" }],
    figure: {
      ...storefront,
      caption:
        "The Toga.az storefront. Custom plugins handle card payments, courier dispatch, returns and refunds, and WhatsApp notifications.",
    },
    results: [
      { value: "3", label: "languages" },
      { value: "150", label: "PHPUnit test files" },
      { value: "32", label: "Playwright suites" },
    ],
    study: {
      role: "Co-Founder & Lead Developer",
      team: "2 engineers (I lead) + co-founder on business",
      date: "Jul 2026–Present",
      problem: [
        {
          text: "In a marketplace with many sellers, one order can hold products from several stores. It has to be split per store, and every seller has to be paid. On Toga.az, all of this also has to work in three languages.",
          note: "Azerbaijani, Russian and English.",
        },
        { figure: { ...storefront, caption: "The Toga.az storefront." } },
      ],
      approach: [
        "The marketplace runs on WooCommerce and Dokan. Orders are split per store, Toga.az takes a 5% commission, and sellers get monthly payouts and their own panel.",
        "Custom plugins cover the rest:",
        {
          list: [
            { label: "Checkout", text: "Epoint card payments with signed webhooks, refunds and request locking" },
            { label: "Delivery", text: "Courier dispatch app synced by webhooks" },
            { label: "After-sales", text: "Returns and refunds" },
            { label: "Messaging", text: "WhatsApp notifications" },
            { label: "Mobile", text: "REST API" },
          ],
        },
        "It runs in Docker on Hetzner, with Redis, Cloudflare, nightly backups and health checks.",
      ],
      results: [
        "Toga.az is live in production and in pre-launch.",
        "PHPStan and GitHub Actions CI back up the test suites. I also fixed the findings of an external penetration test.",
      ],
      next: [], // TODO: what you would do next. The section appears once this has text.
    },
  },
];

// The order of a case study. Each `id` is a list of blocks in `Study`, and the section's address (#problem).
const sections: readonly { id: "problem" | "approach" | "results" | "next"; title: string }[] = [
  { id: "problem", title: "Problem" },
  { id: "approach", title: "Approach" },
  { id: "results", title: "Results" },
  { id: "next", title: "What I’d do next" },
];

export const site = {
  name: "Razim Mammadli",
  url: "https://razim021.github.io",
  notFound: { title: "Page not found.", home: "Back home" },
  seo: {
    title: "Razim Mammadli — Machine Learning Engineer",
    description:
      "M.Eng student in ECE (ML/AI) at Duke University. I build machine learning models and ship production software. Seeking Summer 2027 internships.",
  },
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "About", href: "/#about" },
    { label: "Résumé", href: resume },
    { label: "Email", href: `mailto:${email}` },
  ],
  meta: [
    { label: "Affiliation", value: "Duke University, M.Eng ECE (ML/AI)" },
    { label: "Focus", value: "ML engineering, LLMs, multimodal models" },
    { label: "Seeking", value: "Summer 2027 internships" },
  ],
  contact: { label: "Contact", email, copy: "copy", copied: "copied" },
  tagline,
  abstract: {
    title: "Abstract",
    text: "I’m an M.Eng student in Electrical & Computer Engineering (ML/AI track) at Duke University. I hold a B.S. in Computer Science from the University of South Florida. I’m also the co-founder and lead developer of Toga.az, a fashion marketplace in Baku.",
    note: "Graduating May 2028. Based in Durham, NC.",
  },
  work: { title: "Selected work", entries: work },
  study: {
    sections,
    meta: { role: "Role", team: "Team", date: "Date", stack: "Stack", links: "Links" },
    contents: "Contents",
    more: "More work",
    previous: "Previous",
    next: "Next",
  },
  experience: {
    title: "Experience",
    entries: [
      { dates: "Jul 2026–Present", title: "Co-Founder & Lead Developer, Toga.az", detail: "Baku (remote)" },
      {
        dates: "May 2026–Present",
        title: "Web & Automation Developer, medien.az",
        detail:
          "Part-time, remote. Websites and workflow automations for agency clients; 4 projects delivered (3 websites, 1 automation).",
      },
      {
        dates: "Jan–May 2026",
        title: "Undergraduate Researcher (Volunteer), USF Bellini College of AI, Cybersecurity and Computing",
        detail: "Tampa, FL. AICC safety research.",
      },
      {
        dates: "Aug 2025–May 2026",
        title: "President, Azerbaijani Student Association, USF",
        detail: "Led a 65-member organization; organized 3 events, one with 250 attendees.",
      },
    ],
  },
  education: {
    title: "Education",
    entries: [
      {
        dates: "Aug 2026–May 2028",
        title: "Duke University, Pratt School of Engineering",
        detail: "M.Eng, Electrical & Computer Engineering (ML/AI track), GPA 3.67/4.0",
      },
      {
        dates: "Aug 2022–May 2026",
        title: "University of South Florida",
        detail: "B.S. Computer Science, GPA 3.64/4.0",
      },
    ],
  },
  honors: {
    title: "Honors",
    entries: [
      {
        dates: "2026–2028",
        title: "Azerbaijan State Program for the Education of Youth at Prestigious Universities Abroad",
        detail: "Full scholarship",
      },
      { dates: "2022–2026", title: "USF Green & Gold Presidential Scholars Award" },
    ],
  },
  about: {
    title: "About",
    text: "I’m a graduate student at Duke pursuing an M.Eng in Electrical and Computer Engineering (ML/AI track), after a B.S. in Computer Science at the University of South Florida. I like turning ideas into working products, from training and evaluating models to building and shipping production software. Outside of school I co-founded Toga.az, a fashion marketplace in Baku, where I lead development.",
    // TODO: add public/media/headshot.jpg. It is cropped to 4:5.
    photo: { name: "headshot", alt: "Portrait of Razim Mammadli", caption: "The author." },
    tools: [
      { label: "Programming", items: ["Python", "SQL", "PHP", "C", "C++"] },
      {
        label: "ML",
        items: ["PyTorch", "Hugging Face Transformers", "LoRA", "CLIP", "scikit-learn", "TensorFlow", "pandas"],
      },
      {
        label: "Infra",
        items: ["Git", "Linux", "Docker", "GitHub Actions", "Redis", "PostgreSQL", "Playwright"],
      },
      { label: "AI tools", items: ["Gemini API", "OpenAI API", "Claude Code", "Codex"] },
      { label: "Spoken", items: ["Azerbaijani (native)", "English", "Turkish", "Russian (elementary)"] },
    ],
  },
  correspondence: {
    title: "Correspondence",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/razim-mammadli" },
      { label: "GitHub", href: "https://github.com/Razim021" },
      { label: "Résumé", href: resume },
    ],
  },
  footer: { copyright: "© 2026 Razim Mammadli", top: "Back to top" },
  ui: {
    skip: "Skip to content",
    nav: "Main",
    map: "Highlighted word",
    figure: "Figure",
    tags: "Built with",
    caseStudy: "Read the case study",
    pause: "Pause",
    play: "Play",
    missingMedia: "MEDIA — TODO",
  },
};
