/**
 * DEFAULT CONTENT.
 *
 * Everything here is the fallback. Live text is stored in the database and
 * edited from /studio, then merged over these defaults at runtime. Editing this
 * file changes the fallback; editing /studio changes the site.
 */

export interface SiteContent {
  profile: {
    name: string;
    role: string;
    tagline: string;
    statusLabel: string;
    company: string;
    companyUrl: string;
    since: string;
    location: string;
    focus: string;
    email: string;
    githubUser: string;
    letterboxdUser: string;
    lastfmUser: string;
  };
  positioning: string[];
  bio: string[];
  quickFacts: string[];
  education: {
    school: string;
    degree: string;
    detail: string;
    period: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: {
    growth: SkillColumn;
    engineering: SkillColumn;
  };
  sharpening: string;
  favouriteFilms: FavouriteFilm[];
  filmsIntro: string;
  musicIntro: string;
  writingIntro: string;
  writing: WritingEntry[];
  notes: Note[];
  resumes: Resume[];
  guestbookIntro: string;
}

/**
 * One card in the home page photo stack. Drop more files into
 * packages/web/public/images/ and append them here (or in /studio) to grow the
 * deck. The first entry is the card on top.
 */
export interface Photo {
  src: string;
  alt?: string;
  /** Zoom into the photo, 1 = as shot. Avatars zoom further on their own. */
  zoom?: number;
  /** CSS transform-origin for the zoom, ideally on the face. */
  focus?: string;
}

/**
 * Proof of work attached to a job: dashboards, post screenshots, charts.
 * Upload them from /studio, which writes the storage path in here. They render
 * as a thumbnail strip under the bullets and open full size in a lightbox.
 */
export interface Shot {
  src: string;
  caption?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  kind: "growth" | "engineering" | "community";
  points: string[];
  stack?: string[];
  shots?: Shot[];
}

export interface Project {
  name: string;
  repo?: string;
  blurb: string;
  detail: string;
  stack: string[];
}

export interface SkillColumn {
  label: string;
  groups: { title: string; items: string[] }[];
}

export interface FavouriteFilm {
  title: string;
  year: string;
  director: string;
  note: string;
  poster: string;
  url: string;
}

/**
 * A published post, shown as an embedded note on the Notes & Likes tab: its
 * real cover, title and subtitle, linking out to the post itself. Covers
 * live in packages/web/public/images/notes/.
 */
export interface Note {
  title: string;
  subtitle: string;
  publication: string;
  date: string;
  minutes: number;
  cover: string;
  url: string;
}

export interface WritingEntry {
  name: string;
  handle: string;
  url: string;
  icon: string;
  blurb: string;
  topics: string[];
}

/**
 * A downloadable CV.
 *
 * ORDER IS MEANING: the first entry is the main CV and gets the prominent
 * treatment everywhere it appears. Everything after it is a secondary cut,
 * offered quietly for the people who want that angle instead. Reorder from
 * /studio to change which one leads.
 *
 * `href` is either a file in packages/web/public/files/ or an /api/files/...
 * path once a PDF has been uploaded from the studio.
 */
export interface Resume {
  label: string;
  note: string;
  href: string;
}

export const defaultContent: SiteContent = {
  profile: {
    name: "Aryan",
    role: "Founding Growth Team",
    tagline: "growth engineer. distribution first.",
    statusLabel: "Founding Growth Team",
    company: "minimi",
    companyUrl: "https://projectminimi.com",
    since: "23 Sep 2026",
    location: "Bengaluru",
    focus: "growth engineering",
    email: "aryangrajput13@gmail.com",
    githubUser: "aryqn13",
    letterboxdUser: "aryqn13",
    lastfmUser: "aryan_91",
  },

  photos: [{ src: "/images/avatar.png", alt: "Aryan", zoom: 1.45, focus: "41% 50%" }],

  positioning: ["growth engineer. i find where a product's users already are, and build the systems that bring them in."],

  /**
   * Wrap a phrase in **double asterisks** to render it in the accent colour.
   * Works here and in /studio. Keep it to a few phrases per paragraph.
   */
  bio: [
    "growth engineer on the **founding team at minimi**. i wear a lot of hats: building dashboards and web apps that help us analyze our content, chatting with Claude about our PostHog data, helping the founder with content, and figuring out which growth experiments to run next.",
    "outside work, films and music keep me sane. bring up either one and you'll get me talking.",
  ],

  quickFacts: [],

  education: {
    school: "Sardar Vallabhbhai Patel Institute of Technology",
    degree: "Bachelor of Engineering in Computer Science and Design",
    detail: "CGPA 8.19 / 10, Gujarat Technological University",
    period: "Aug 2022 to Jul 2026",
  },

  experience: [
    {
      company: "minimi",
      role: "Founding Growth Team",
      period: "Sep 2026 to present",
      location: "",
      current: true,
      kind: "growth",
      points: [],
    },
    {
      company: "Runable",
      role: "Growth Engineer Intern",
      period: "Jul 2026 to Sep 2026",
      location: "Bengaluru",
      kind: "growth",
      points: [
        "ran **Reddit growth** for an AI workspace product: organic, community first, non promotional.",
        "turned it into a **content ops** workflow other contributors could run without supervision.",
      ],
      stack: ["Reddit", "Content Ops", "Community-Led Growth"],
    },
    {
      company: "Horizontal Integration India",
      role: "SDE / DX Intern",
      period: "Jan 2026 to May 2026",
      location: "Vadodara",
      kind: "engineering",
      points: [
        "built the frontend of an enterprise training portal: **25+ reusable components**, 10+ routed views.",
        "JSON driven rendering replaced hardcoded content, cutting UI duplication by around 30 percent.",
      ],
      stack: ["React", "TypeScript", "Tailwind"],
    },
    {
      company: "B-Leaf Music Community",
      role: "Community Admin",
      period: "Oct 2024 to Apr 2026",
      location: "Discord",
      kind: "community",
      points: ["grew a fan community for an independent musician to **200+ members**, with live sessions of 15 to 40."],
      stack: ["Discord", "Community"],
    },
  ],

  projects: [
    {
      name: "Gradcore",
      repo: "gradcore",
      blurb: "a scalar autograd engine, built from nothing.",
      detail: "backprop written by hand in plain Python and NumPy.",
      stack: ["Python", "NumPy"],
    },
    {
      name: "ML Paper Reproductions",
      blurb: "foundational architectures rebuilt from the papers.",
      detail: "including the full Transformer from Attention Is All You Need.",
      stack: ["PyTorch", "NumPy"],
    },
    {
      name: "AddStack",
      repo: "addstack",
      blurb: "a REST backend with 15+ endpoints.",
      detail: "FastAPI, PostgreSQL, JWT auth and Alembic migrations.",
      stack: ["FastAPI", "PostgreSQL"],
    },
  ],

  skills: {
    growth: {
      label: "growth",
      groups: [
        {
          title: "growth",
          items: [
            "Reddit marketing",
            "community-led growth",
            "content operations",
            "organic product distribution",
            "workflow design",
            "audience research",
          ],
        },
      ],
    },
    engineering: {
      label: "engineering",
      groups: [
        {
          title: "engineering",
          items: ["Claude Code", "TypeScript", "React", "Python", "PostgreSQL"],
        },
      ],
    },
  },

  sharpening: "",

  favouriteFilms: [
    {
      title: "Pyaasa",
      year: "1957",
      director: "Guru Dutt",
      note: "nobody has framed loneliness that beautifully since.",
      poster: "/images/films/pyaasa.jpg",
      url: "https://letterboxd.com/film/pyaasa/",
    },
    {
      title: "Fallen Angels",
      year: "1995",
      director: "Wong Kar-wai",
      note: "Doyle shooting neon like it owes him money.",
      poster: "/images/films/fallen-angels.jpg",
      url: "https://letterboxd.com/film/fallen-angels/",
    },
    {
      title: "Rashomon",
      year: "1950",
      director: "Akira Kurosawa",
      note: "four people, one crime, zero reliable narrators.",
      poster: "/images/films/rashomon.jpg",
      url: "https://letterboxd.com/film/rashomon/",
    },
    {
      title: "No Other Choice",
      year: "2025",
      director: "Park Chan-wook",
      note: "job market so bad, bro had to eliminate his competition.",
      poster: "/images/films/no-other-choice.jpg",
      url: "https://letterboxd.com/film/no-other-choice-2025/",
    },
  ],

  filmsIntro: "a film a week, live from Letterboxd.",

  musicIntro: "Indian hip hop and film scores, mostly.",

  writingIntro: "growth on Substack, older technical notes on Medium.",

  writing: [
    {
      name: "Substack",
      handle: "@aryqn",
      url: "https://substack.com/@aryqn",
      icon: "substack",
      blurb: "growth systems and distribution.",
      topics: ["growth", "distribution"],
    },
    {
      name: "Medium",
      handle: "@aryangrajput13",
      url: "https://medium.com/@aryangrajput13",
      icon: "medium",
      blurb: "machine learning and backend notes.",
      topics: ["ML", "backend"],
    },
  ],

  notes: [
    {
      title: "Building a Palate",
      subtitle: "taste isn't something you're born with. here's how mine got built, in five stages.",
      publication: "Aryan's Semantic Drift",
      date: "10 November 2026",
      minutes: 7,
      cover: "/images/notes/building-a-palate.jpg",
      url: "https://aryqn.substack.com/p/building-a-palate",
    },
    {
      title: "Raw thots",
      subtitle: "wrapped up the last written exam of my bachelor's degree.",
      publication: "Aryan's Semantic Drift",
      date: "1 December 2025",
      minutes: 4,
      cover: "/images/notes/raw-thots.jpg",
      url: "https://aryqn.substack.com/p/raw-thots",
    },
  ],

  resumes: [
    {
      label: "growth",
      note: "distribution, content ops, community",
      href: "/files/Aryan-Rajput-Growth-GTM.pdf",
    },
  ],

  guestbookIntro: "no login. leave a note.",
};

/** `tab` is the page's name on the profile tabs, in the 2009 vocabulary. */
export const pages = [
  { path: "/", label: "Home", tab: "profile", index: "01" },
  { path: "/work", label: "Work", tab: "work", index: "03" },
  { path: "/notes", label: "Notes", tab: "notes & likes", index: "04" },
  { path: "/elsewhere", label: "Elsewhere", tab: "network", index: "06" },
];
