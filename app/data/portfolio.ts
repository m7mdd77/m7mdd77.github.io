export type ProjectFilter = "all" | "core" | "ai";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  categoryLabel: string;
  title: string;
  summary: string;
  stack: string[];
  primaryLink: ProjectLink;
  extraLinks?: ProjectLink[];
}

export interface DooDemoItem {
  name: string;
  role: string;
  summary: string;
  href: string;
}

export const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "mohammedsalehalshajar@gmail.com",
  github: "https://github.com/m7mdd77",
  linkedin: "https://www.linkedin.com/in/mohammed-alshajar-470ab63b7/",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "liquidity-tools",
    number: "01",
    categoryLabel: "Automation",
    title: "Liquidity tools",
    summary:
      "Python bots for managing concentrated liquidity with gas reserves, transaction simulation, and rebalance alerts.",
    stack: ["Python", "Aerodrome", "Uniswap"],
    primaryLink: {
      label: "Browse repositories",
      href: "https://github.com/m7mdd77?tab=repositories&q=bot",
    },
    extraLinks: [
      { label: "Base", href: "https://github.com/m7mdd77/aerodrome-base-lp-bot" },
      { label: "Monad", href: "https://github.com/m7mdd77/monad-multi-pool-lp-bot" },
      { label: "Robinhood", href: "https://github.com/m7mdd77/robinhood-chain-stock-lp-bot" },
    ],
  },
  {
    id: "lp-dashboard",
    number: "02",
    categoryLabel: "Analytics",
    title: "LP Dashboard",
    summary:
      "Read-only dashboard for tracking wallet fees and in-range liquidity positions, separating measured fees from estimates.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    primaryLink: {
      label: "Project summary",
      href: "https://github.com/m7mdd77#selected-work",
    },
  },
  {
    id: "security-library",
    number: "03",
    categoryLabel: "Security",
    title: "A security reference library",
    summary:
      "Indexed public audit findings for studying smart-contract, API, and mobile risks. Source material, not original disclosures.",
    stack: ["Audit research", "Web APIs", "Mobile"],
    primaryLink: {
      label: "GitHub profile",
      href: "https://github.com/m7mdd77",
    },
  },
];

export const DOO_DEMOS: DooDemoItem[] = [
  {
    name: "Threshold",
    role: "Policy gate",
    summary: "Checks proposed agent actions against a versioned policy before executing or escalating.",
    href: "https://threshold-decision-engine.choggyacc.chatgpt.site/",
  },
  {
    name: "Daymark",
    role: "Multi-agent",
    summary: "Sales, production, and finance agents that route out-of-authority calls to the owner.",
    href: "https://daymark-print-studio.choggyacc.chatgpt.site/",
  },
  {
    name: "Switchyard",
    role: "Plan review",
    summary: "One screen to inspect and approve plans from multiple agents before anything runs.",
    href: "https://switchyard-control.choggyacc.chatgpt.site/",
  },
  {
    name: "Rehearse",
    role: "Dry run",
    summary: "Previews exactly which records a proposed change will affect before applying it.",
    href: "https://rehearse-change-lab.choggyacc.chatgpt.site/",
  },
];

export const SKILLS = [
  "Kali Linux",
  "Linux",
  "VMware",
  "Wireshark",
  "Python",
  "Bash",
  "Go",
  "HTML",
  "CSS",
  "JavaScript",
] as const;
