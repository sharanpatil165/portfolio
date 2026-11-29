export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  meta: string;
  modalMeta: string;
  description: string;
  tags: string[];
  url: string;
  liveUrl?: string;
  cta: string;
  pinned?: boolean;
  backgroundImage?: string;
  theme: "dark" | "cobalt" | "warm" | "light";
  shaderColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export interface RepoSummary {
  name: string;
  language: string;
  description: string;
  url: string;
  homepage?: string;
  pinned: boolean;
}

export interface HumanCardItem {
  id: string;
  index: string;
  emoji: string;
  title: string;
  subtitle: string;
  text: string;
  highlight: string;
}

export const PROFILE = {
  brandMark: "SP · 2025",
  name: "Sharan Patil",
  fullName: "Sharanabasappa Patil",
  nickname: "Ash",
  location: "Kalaburagi, IN",
  fullLocation: "Kalaburagi, Karnataka · India",
  college: "Poojya Doddappa Appa College of Engineering",
  degree: "BTech Computer Science & Engineering",
  degreeYears: "AUG 2025 — 2029 · SOPHOMORE",
  heroLeft: {
    bold: "Sophomore BTech CSE student",
    rest: " at Poojya Doddappa Appa College of Engineering, currently based in ",
    boldEnd: "Kalaburagi",
  },
  heroRight: {
    prefix: "Exploring ",
    bold: "systems, C, and algorithms",
    suffix: " — turning curiosity into small programs that actually run.",
  },
  githubUrl: "https://github.com/sharanpatil165",
  linkedinUrl: "https://www.linkedin.com/in/sharanabasappa-patil-a549bb385",
  instagramUrl: "https://www.instagram.com/sharan_patil65",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "pda-campus-website",
    index: "01",
    title: "PDA_CAMPUS_WEBSITE",
    meta: "JavaScript · Pinned",
    modalMeta: "01 · JavaScript · Pinned Repository",
    description:
      "Smart Campus Navigation System for PDACEK with interactive SVG map and live search.",
    tags: ["JavaScript", "SVG Map", "Live Search", "Vercel", "PDACEK"],
    url: "https://github.com/sharanpatil165/PDA_CAMPUS_WEBSITE",
    liveUrl: "https://pda-campus-website.vercel.app",
    cta: "View on GitHub ↗",
    pinned: true,
    theme: "dark",
    shaderColors: {
      primary: "#0b1320",
      secondary: "#0f766e",
      accent: "#5eead4",
    },
  },
  {
    id: "reverse-tor",
    index: "02",
    title: "reverse-tor",
    meta: "Java · Pinned",
    modalMeta: "02 · Java · Pinned Repository",
    description:
      "Multi-hop AES-128 onion router with vibe-check penalty bouncing and a live SVG network dashboard.",
    tags: ["Java", "AES-128", "Onion Routing", "SVG Dashboard", "Networking"],
    url: "https://github.com/sharanpatil165/reverse-tor",
    cta: "View on GitHub ↗",
    pinned: true,
    backgroundImage: "/images/reverse-tor-bg.jpg",
    theme: "warm",
    shaderColors: {
      primary: "#1a1118",
      secondary: "#22ce3015",
      accent: "#e879f9",
    },
  },
  {
    id: "c-practice",
    index: "03",
    title: "C-PRACTICE",
    meta: "C · Pinned",
    modalMeta: "03 · C · Pinned Repository",
    description:
      "Basic C programs — arrays, strings, matrices and algorithms.",
    tags: ["C", "Arrays", "Strings", "Matrices", "Algorithms"],
    url: "https://github.com/sharanpatil165/C-PRACTICE",
    cta: "View on GitHub ↗",
    pinned: true,
    theme: "cobalt",
    shaderColors: {
      primary: "#091426",
      secondary: "#1d4ed8",
      accent: "#93c5fd",
    },
  },
  {
    id: "mini-shell",
    index: "04",
    title: "mini-shell",
    meta: "C · Systems Programming",
    modalMeta: "04 · C · Systems Programming",
    description:
      "Interactive command-line shell built in C with custom command parsing.",
    tags: ["C", "Systems Programming", "CLI", "Command Parser", "stdio.h"],
    url: "https://github.com/sharanpatil165/mini-shell",
    cta: "View on GitHub ↗",
    pinned: false,
    theme: "light",
    shaderColors: {
      primary: "#f2f4f7",
      secondary: "#d4d8e0",
      accent: "#0b0b0c",
    },
  },
];

export const ALL_REPOSITORIES: RepoSummary[] = [
  {
    name: "PDA_CAMPUS_WEBSITE",
    language: "JavaScript",
    description:
      "Smart Campus Navigation System for PDACEK with interactive SVG map and live search",
    url: "https://github.com/sharanpatil165/PDA_CAMPUS_WEBSITE",
    homepage: "https://pda-campus-website.vercel.app",
    pinned: true,
  },
  {
    name: "reverse-tor",
    language: "Java",
    description:
      "Multi-hop AES-128 onion router with vibe-check penalty bouncing and a live SVG network dashboard",
    url: "https://github.com/sharanpatil165/reverse-tor",
    pinned: true,
  },
  {
    name: "C-PRACTICE",
    language: "C",
    description: "Basic C programs — arrays, strings, matrices and algorithms",
    url: "https://github.com/sharanpatil165/C-PRACTICE",
    pinned: true,
  },
  {
    name: "mini-shell",
    language: "C",
    description:
      "Interactive command-line shell built in C with custom command parsing",
    url: "https://github.com/sharanpatil165/mini-shell",
    pinned: false,
  },
  {
    name: "sharanpatil165",
    language: "Markdown",
    description: "GitHub profile README repository",
    url: "https://github.com/sharanpatil165/sharanpatil165",
    pinned: false,
  },
];

export const SKILLS = [
  { name: "C Programming", note: "Close to the metal" },
  { name: "Python", note: "Clean syntax & scripting" },
  { name: "Algorithms & DSA", note: "Sorting, search, recursion" },
  { name: "Linux & CLI", note: "Terminal workflows" },
  { name: "Git & GitHub", note: "Version control" },
  { name: "Problem Solving", note: "The core underneath" },
];

export const CURRENTLY = [
  { label: "Reading", value: "K&R — The C Book" },
  { label: "Learning", value: "Pointers & Memory" },
  { label: "Watching", value: "Re:Zero S3" },
  { label: "Following", value: "Virat Kohli 🏏" },
  { label: "Status", value: "Learning every day" },
];

export const STACK_BADGES = [
  "C Lang",
  "Python",
  "Linux",
  "Git",
  "DSA",
  "PDACEK",
];

export const HUMAN_CARDS: HumanCardItem[] = [
  {
    id: "anime",
    index: "01 / 04",
    emoji: "⚔️",
    title: "Anime Enthusiast",
    subtitle: "Late-night storytelling & worldbuilding",
    text: "Will passionately defend Subaru Natsuki. Following Re:Zero, Blue Lock, Bleach, and rewatching Naruto.",
    highlight: "Subaru Natsuki",
  },
  {
    id: "cricket",
    index: "02 / 04",
    emoji: "🏏",
    title: "Cricket Follower",
    subtitle: "Matchday rituals & intensity",
    text: "Virat Kohli is simply different. Watching every match and feeling things no programmer should feel about a sport.",
    highlight: "Virat Kohli",
  },
  {
    id: "curious",
    index: "03 / 04",
    emoji: "🌌",
    title: "Curious About Everything",
    subtitle: "Midnight Wikipedia rabbit holes",
    text: "Astrology, black holes, why some code feels elegant — midnight Wikipedia rabbit holes with zero regrets.",
    highlight: "zero regrets",
  },
  {
    id: "bugs",
    index: "04 / 04",
    emoji: "🐛",
    title: "Bug Introducer",
    subtitle: "The authentic engineering loop",
    text: "Write a feature, introduce three bugs, fix those, and somehow it works. Allegedly this is normal.",
    highlight: "normal",
  },
];
