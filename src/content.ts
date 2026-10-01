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
    "lakes",
    "scrolling reels",
    "debugging",
    "shipping side projects",
    "systems that scale",
  ],
  email: { user: "devan.m.parekh", domain: "gmail.com" },
  github: "https://github.com/dev-par",
  linkedin: "https://www.linkedin.com/in/devanparekh/",
  resume: "/resume.pdf",
} as const;

export const about: string[] = [
  "I'm a software engineer who learns best by touching things. I like digging into systems, playing around with them, and understanding why they work the way they do.",
  "I'm a junior at the University of Florida studying Computer Science and Economics.",
  "Right now I'm learning how decisions affect performance and scalability, better ways to debug across multiple layers, and how to design things that are useful and pleasant to use.",
  "Outside of class you can usually find me at the gym, on the basketball court, by a lake, or scrolling Reels.",
];

export const roles: Role[] = [
  {
    term: "Summer '26",
    company: "Gusto",
    team: "Software engineering",
    summary: "Software engineering intern for the Summer 2026 class.",
  },
  {
    term: "Winter '26",
    company: "Fifth Third Bank",
    team: "Enterprise finance apps",
    summary: "Software engineering intern building enterprise finance applications.",
  },
  {
    term: "Summer '25",
    company: "EDU Africa",
    team: "Serverless platform",
    summary:
      "Led a team of three building a serverless project management platform for a youth empowerment nonprofit, replacing Google Drive with something more secure.",
  },
  {
    term: "Spring '25",
    company: "ACM",
    team: "Discord bot",
    summary:
      "Built a Discord bot with a team of four that delivers internship postings to 2,100+ students across university communities.",
  },
  {
    term: "Spring '25",
    company: "Product Space @ UF",
    team: "Product fellowship",
    summary:
      "Competitive product management fellowship. Developed a product concept and pitched it to fellows and an external review panel.",
  },
  {
    term: "'21 – '23",
    company: "Parekh Restoration & Revival",
    team: "Founder",
    summary: "Founded a shoe restoration business and grossed $45,000 selling restored shoes.",
  },
];

export const projects: Project[] = [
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
