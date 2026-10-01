export interface Role {
  term: string;
  company: string;
  team: string;
  summary: string;
}

export interface Project {
  title: string;
  href: string;
  linkLabel: string;
  stack: string[];
  summary: string;
  image: string;
}

export const profile = {
  name: "Devan Parekh",
  tagline: "I build things and I love",
  phrases: [
    "lifting",
    "basketball",
    "being on the water",
    "scrolling reels",
    "movies",
    "cooking",
  ],
  email: { user: "devan.m.parekh", domain: "gmail.com" },
  github: "https://github.com/dev-par",
  linkedin: "https://www.linkedin.com/in/devanparekh/",
  resume: "/resume.pdf",
} as const;

export const about: string[] = [
  "I enjoy building things that people actually use.",
  "Right now I'm interested in large scale systems, performance and scalability, and designing products that feel simple to use.",
  "I'm currently a computer science and economics student at the University of Florida.",
  "In my free time I love lifting, playing basketball, sitting by a lake, and scrolling Reels.",
];

export const roles: Role[] = [
  {
    term: "Summer '26",
    company: "Gusto",
    team: "Payments Engineering",
    summary: "Integrated PayPal payments from scratch. $80M+ payment volume.",
  },
  {
    term: "Winter '26",
    company: "Fifth Third Bank",
    team: "Voice Banking",
    summary: "Dabbled in feature flags and REST API's inside call systems",
  },
  {
    term: "Summer '25",
    company: "EDU Africa",
    team: "Management Platform",
    summary: "Led a team of three on a serverless project platform for a nonprofit.",
  },
  {
    term: "'21 – '23",
    company: "Parekh Restoration & Revival",
    team: "Founder",
    summary: "Built and ran a sneaker restoration/resale operation in high school; Over $80k in sales",
  },
];

export const projects: Project[] = [
  {
    title: "Bearcat Subleasing",
    href: "https://bearcatsubleasing.com",
    linkLabel: "Live",
    stack: ["Next.js", "Tailwind", "Better Auth"],
    summary:
      "Subleasing made simpler. Filter listings to your situation, all posted by other students",
    image: "/projects/bearcat-subleasing.jpg",
  },
  {
    title: "EditAI",
    href: "https://editwithai.vercel.app/",
    linkLabel: "Live",
    stack: ["Next.js", "React", "Convex", "Tailwind"],
    summary: "Photo editing made a breeze. Get your photos Insta-ready in seconds.",
    image: "/projects/editai.jpg",
  },
  {
    title: "ACM Connect",
    href: "https://acm-connect.vercel.app/",
    linkLabel: "Live",
    stack: ["Python", "Discord.py", "AWS S3"],
    summary:
      "Opportunities delivered straight to your server. A Discord bot that pulls internship postings and posts them daily.",
    image: "/projects/acm-connect.jpg",
  },
];
