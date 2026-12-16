/**
 * Single source of truth for every piece of content on the site.
 *
 * Sourced from Tulshi_Chandra_Das_Resume.docx; every external URL comes
 * from the link annotations embedded in Tulshi_Chandra_Das_Resume.Net.pdf.
 */

export const profile = {
  name: "Tulshi Chandra Das",
  shortName: "Tulshi Das",
  initials: "TD",
  role: "Principal Software Engineer",
  tagline: "Full-Stack & Cross-Platform Development",
  location: "Dhaka, Bangladesh",
  email: "tulshidas37@gmail.com",
  phone: "+8801300898151",
  /** Square portrait; the hero falls back to an initials monogram if null. */
  photo: "/assets/profile.jpg" as string | null,
  resumeFile: "/assets/Tulshi_Chandra_Das_Resume.pdf",
  summary:
    "Principal Software Engineer with 6+ years of experience designing and delivering scalable backend and full-stack systems. Author and maintainer of LithiumGit, a cross-platform desktop Git client built with React and Electron. Experienced in technical leadership — setting architecture, mentoring engineers, and running code review across distributed teams. Currently building AI agents and automation tooling into the software development lifecycle.",
  languages: [
    { label: "English", value: "Professional Speaking" },
    { label: "Bengali", value: "Native" },
  ],
};

// All three taken from the link annotations embedded in the résumé PDF.
export const socials = {
  github: "https://github.com/TulshiDas39",
  linkedin: "https://www.linkedin.com/in/tulshi-das-29b9bb125",
  stackoverflow: "https://stackoverflow.com/users/9746445/tulshi-chandra-das",
};

export const stats = [
  { value: 6, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "", label: "Products shipped" },
  { value: 40, suffix: "+", label: "Technologies used" },
  { value: 1, suffix: "", label: "Published paper" },
];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  stack: string[];
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "BJIT",
    role: "Principal Software Engineer",
    location: "Dhaka, Bangladesh",
    period: "September 2023 — Present",
    stack: [
      "TypeScript",
      "Python",
      "C#",
      "ASP.NET Core",
      "Entity Framework",
      "SQL Server",
      "Redis",
      "RabbitMQ",
      "React",
      "Azure",
      "Docker",
    ],
    highlights: [
      "Leading the AI transformation initiative — designing and building the Agent Platform, a multi-agent delivery pipeline bringing AI agents into the software development lifecycle with human approval gates on high-impact decisions.",
      "Leading the development of FEIM, an asset management system enabling maintainers of the assets to handle an asset’s physical state, acquisition information, pricing, repairing, and configuring maintenance workflow for engineers.",
      "Customizing and maintaining MyHome, a property portal featuring thousands of houses and properties to rent, parking, amenities booking with custom service management for users (service requestors) and property administrators.",
      "Maintaining IMPORTs, an enterprise property and project management system providing comprehensive CRUD operations, Excel import processing, and role-based access control across multiple entities (projects, properties, tenants, contracts, parking).",
      "Mentoring developers, designing and implementing scalable software architecture patterns, enhancing system reliability, and supporting seamless global deployments.",
    ],
  },
  {
    company: "KAZ Software",
    role: "Software Engineer",
    location: "Dhaka, Bangladesh",
    period: "January 2020 — August 2023",
    stack: [
      "TypeScript",
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "NoSQL",
      "Angular",
      "React",
      "Node.js",
      "AWS",
    ],
    highlights: [
      "Designed and developed scalable web applications deployed on AWS and Azure, cutting operational costs by 25% and improving system reliability.",
      "Modernized legacy software projects, enhancing application performance with ASP.NET Core and Docker.",
      "Optimized APIs for millions of users with load-balanced API Gateways, reducing downtime and automating deployments.",
      "Managed and mentored subordinates, reviewed code through Agile practices and technical guidance.",
    ],
  },
  {
    company: "Brainstation-23",
    role: "Internship Trainee",
    location: "Dhaka, Bangladesh",
    period: "January 2019 — June 2019",
    stack: ["C#", "JavaScript", "ElectronJS", "AngularJS"],
    highlights: [
      "Learned, built and maintained features for desktop and web applications, focusing on gaining hands-on experience in real-life software solutions.",
      "Collaborated with senior engineers to build scalable solutions for real-time activity monitoring at computer devices.",
    ],
  },
];

export type Project = {
  name: string;
  role: string;
  org: string;
  link: string | null;
  linkLabel: string | null;
  description: string;
  tags: string[];
  featured?: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    name: "LithiumGit",
    role: "Author & Developer",
    org: "Personal project",
    link: "https://lithiumgit.com",
    linkLabel: "lithiumgit.com",
    description:
      "A clean, fast Git client that makes everyday version-control tasks simple and visual. The interactive graph explains history at a glance — inspect any commit and run merge, rebase, cherry-pick or branch creation right in context. Origin-independent: it works with GitHub, GitLab, Bitbucket, Gerrit or any other Git remote, and uses the Git you already have installed. No registration, no sign-in. Free to use.",
    tags: ["Electron", "React", "TypeScript", "Free to use"],
    featured: true,
  },
  {
    name: "Agent Platform",
    role: "Principal Software Engineer",
    org: "BJIT",
    link: null,
    linkLabel: null,
    status: "In development",
    description:
      "An internal platform that brings AI agents into the software development lifecycle — specialised agents coordinate across planning, implementation and review, with human approval gates on the high-impact decisions.",
    tags: ["AI Agents", "TypeScript", "Python", "Azure"],
  },
  {
    name: "MyHome",
    role: "Senior Developer",
    org: "BJIT",
    link: null,
    linkLabel: null,
    description:
      "A service maintenance system for residents featuring thousands of houses and properties to rent, parking, and amenities booking with custom service management.",
    tags: ["ASP.NET Core", "MVC", "MongoDB", "Azure"],
  },
  {
    name: "FEIM",
    role: "Senior Developer",
    org: "BJIT",
    link: null,
    linkLabel: null,
    status: "In development",
    description:
      "An asset management system enabling maintainers of the assets to handle an asset’s physical state, acquisition information, pricing, repairing, and configuring maintenance workflow for engineers.",
    tags: ["ASP.NET Core", "MVC", "Entity Framework", "SQL Server"],
  },
  {
    name: "NRW",
    role: "Senior Developer",
    org: "BJIT",
    link: null,
    linkLabel: null,
    description:
      "A service maintenance system for residents featuring thousands of houses and properties to rent, parking, and amenities booking with custom service management.",
    tags: ["ASP.NET Core", "SQL Server", "Redis", "RabbitMQ", "React", "Docker"],
  },
  {
    name: "BIS",
    role: "Senior Developer",
    org: "BJIT",
    link: null,
    linkLabel: null,
    description:
      "Bridge Inspection System — a Windows application running on engineers’ tablets that manages faults of bridges, pairing captured images with detailed inspection information.",
    tags: ["C#", "WinForms", "SQLite", "Field tooling"],
  },
  {
    name: "Reganalytics",
    role: "Developer",
    org: "KAZ Software",
    link: "https://www.reganalytics.com",
    linkLabel: "reganalytics.com",
    description:
      "A compliance platform providing real-time updates on global trade regulations. Upgraded its technology and framework for a measurable performance improvement across the application.",
    tags: ["ASP.NET Core", "React", "SQL Server", "AWS"],
  },
  {
    name: "WebEvv",
    role: "Developer",
    org: "KAZ Software",
    link: "https://www.webevv.com",
    linkLabel: "webevv.com",
    description:
      "A cloud-based EVV platform with real-time tracking and automated workflows, raising operational efficiency for care providers.",
    tags: ["ASP.NET Core", "React", "AWS", "DynamoDB"],
  },
  {
    name: "Devensoft",
    role: "Software Engineer",
    org: "KAZ Software",
    link: "https://www.devensoft.com",
    linkLabel: "devensoft.com",
    description:
      "A merger and acquisition platform serving millions of users with seamless and reliable services.",
    tags: ["C#", "ASP.NET", "MVC", "SQL Server"],
  },
  {
    name: "P1ston",
    role: "Software Engineer",
    org: "KAZ Software",
    link: "https://p1ston.com",
    linkLabel: "p1ston.com",
    description:
      "A supply chain workflow solution whose scalable ERP module enables automated purchase order management, real-time supplier coordination, and complete supply chain traceability.",
    tags: ["ASP.NET Core", "TypeScript", "React", "AWS", "DynamoDB"],
  },
  {
    name: "Intellifriend",
    role: "Trainee Software Engineer",
    org: "Brainstation-23",
    link: null,
    linkLabel: null,
    description:
      "A real-time activity monitoring system that tracks a user’s activity on a computer device (Windows, Linux, Mac) and analyzes the data to generate comprehensive productivity insight for employees.",
    tags: ["ElectronJS", "AngularJS", "C#", "JavaScript"],
  },
];

export type SkillIcon =
  | "code"
  | "layers"
  | "monitor"
  | "network"
  | "database"
  | "messaging"
  | "principles"
  | "cloud"
  | "settings"
  | "sparkles"
  | "wrench"
  | "users";

export type SkillGroup = { title: string; icon: SkillIcon; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    items: ["JavaScript/TypeScript (Proficient)", "C#", "Python", "C", "C++"],
  },
  {
    title: "Frameworks",
    icon: "layers",
    items: [
      "ASP.NET Core",
      "Node.js (NestJS)",
      "NextJS",
      "ElectronJS",
    ],
  },
  {
    title: "Front-End Technologies",
    icon: "monitor",
    items: ["React", "Angular", "Redux", "Bootstrap"],
  },
  {
    title: "Architectures",
    icon: "network",
    items: [
      "CQRS",
      "Domain Driven Design",
      "Microservices",
      "Client-Server",
      "Event-Driven",
      "Serverless",
    ],
  },
  {
    title: "Paradigms & Principles",
    icon: "principles",
    items: ["OOP", "SOLID Principles", "Functional Programming"],
  },
  {
    title: "Databases",
    icon: "database",
    items: [
      "SQL Server (Proficient)",
      "MongoDB",
      "MySQL",
      "DynamoDB",
      "Azure Cosmos DB",
      "SQLite",
    ],
  },
  {
    title: "Messaging & Caching",
    icon: "messaging",
    items: ["Redis", "RabbitMQ"],
  },
  {
    title: "Cloud Platforms",
    icon: "cloud",
    items: [
      "AWS — IAM, EC2, Lambda, S3, SNS, SQS",
      "Azure — DevOps, App Services, Container Apps",
    ],
  },
  {
    title: "DevOps & Tools",
    icon: "settings",
    items: [
      "Git",
      "Linux",
      "Docker",
      "Jenkins",
      "CI/CD",
      "Jira",
      "Azure DevOps",
      "Visual Studio",
      "Rider",
    ],
  },
  {
    title: "AI Tools & Technologies",
    icon: "sparkles",
    items: [
      "GitHub Copilot",
      "Claude Code",
      "ChatGPT",
      "AI Prompt Engineering",
      "Google Gemini AI",
    ],
  },
  {
    title: "Other Skills",
    icon: "wrench",
    items: [
      "Entity Framework Core",
      "REST",
      "LINQ",
      "Test Driven Development (TDD)",
      "NUnit",
      "xUnit",
      "Moq",
    ],
  },
  {
    title: "Agile Methodologies",
    icon: "users",
    items: ["Scrum", "Kanban"],
  },
];

/** Core technologies for the marquee strip beneath the hero. */
export const coreTech = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Electron",
  "C#",
  ".NET",
  "ASP.NET Core",
  "Entity Framework",
  "Angular",
  "SQL Server",
  "MongoDB",
  "AWS",
  "Azure",
  "Docker",
  "Python",
  "Microservices",
  "CQRS",
  "DDD",
];

export type Credential = {
  kind: "Certification" | "Publication" | "Achievement";
  title: string;
  issuer: string;
  meta: string;
  link: string | null;
  linkLabel: string;
};

export const credentials: Credential[] = [
  {
    kind: "Certification",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    meta: "AWS Certified",
    link: "https://www.credly.com/badges/f12f4946-162b-437e-93b6-fefc82edc62b",
    linkLabel: "View badge",
  },
  {
    kind: "Publication",
    title:
      "Analyzing Golang Projects’ Architecture Using Code Metrics and Code Smell",
    issuer: "Conference paper · Springer",
    meta: "26 June 2021",
    link: "https://link.springer.com/chapter/10.1007/978-981-16-1045-5_5",
    linkLabel: "Read the paper",
  },
  {
    kind: "Achievement",
    title: "Best Performer Award",
    issuer: "BJIT",
    meta: "Fiscal year 2024–25",
    link: "https://github.com/TulshiDas39/files/releases/download/v1.0.0/Best_Performer_Certificate.pdf",
    linkLabel: "View certificate",
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  school: "University of Dhaka",
  location: "Dhaka, Bangladesh",
  period: "2015 — 2019",
  link: "https://du.ac.bd",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];
