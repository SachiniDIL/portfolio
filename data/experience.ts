import type { Client, ExperienceRole, ExperienceSkillGroup } from "./types";

export const roles = [
  {
    title: "Associate Software Engineer",
    meta: "Cloud-eDesign · Aug 2025 — Apr 2026",
    did: "Shipped production work across a wider set of client projects than the sites listed below — owning some end-to-end and collaborating on others — spanning Next.js frontends, API routes with HTTP-only cookie auth and Google OAuth, PayHere & Genie payment integrations, AWS S3, and Vercel deployments.",
  },
  {
    title: "Software Engineer Intern",
    meta: "Cloud-eDesign · Feb 2025 — Aug 2025",
    did: "Built and shipped features on the same production client codebases in Agile sprints with Git and Jira; promoted to Associate Software Engineer after six months.",
  },
] satisfies ExperienceRole[];

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "Next.js 15 (App Router)",
      "TypeScript",
      "Tailwind CSS (incl. v4)",
      "React",
      "Redux",
      "Responsive design",
      "TipTap & TinyMCE",
      "HTML-to-JSX converter",
      "SVG filters & animation",
      "Accessibility (WCAG)",
    ],
  },
  {
    label: "Backend & Auth",
    items: [
      "Next.js API routes",
      "JWT Auth",
      "HTTP-only cookie auth",
      "Google OAuth",
      "Flask (Python) with OCR",
      "Spring Boot",
    ],
  },
  {
    label: "Data",
    items: ["MongoDB", "MySQL with SQLAlchemy", "PostgreSQL", "Firebase"],
  },
  {
    label: "Cloud & Integrations",
    items: ["AWS S3", "PayHere & Genie payments (sandbox → production)"],
  },
  {
    label: "Deployment",
    items: ["Vercel — incl. working around its lack of static IPs for payment gateways"],
  },
  {
    label: "Ways of Working",
    items: ["Git", "Jira", "Agile ceremonies"],
  },
] satisfies ExperienceSkillGroup[];

export const clients = [
  { name: "MyMed.lk", url: "https://www.mymed.lk/" },
  { name: "EcoPlus", url: "https://www.ecoplusonline.lk/" },
  { name: "Avant Signature Builds", url: "https://www.avantsignaturebuilds.lk/" },
  { name: "Montclair Consulting", url: "https://www.montclairconsulting.ca/" },
  { name: "E9 Cargo", url: "https://www.e9cargo.lk/" },
  { name: "EXSOL", url: "https://exsol.lk/" },
  { name: "Ascension IT", url: "https://www.ascension.lk/" },
  { name: "Charts.lk", url: "https://charts.lk/" },
  { name: "Agromax", url: "https://agromax.lk/" },
  { name: "Skinovec", url: "https://skinovec.vercel.app/" },
  { name: "ENERG1", url: "https://www.energ1.lk/" },
] satisfies Client[];
