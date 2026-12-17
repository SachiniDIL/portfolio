import type { StaticImageData } from "next/image";

export interface ProjectCount {
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface ProjectStat {
  label: string;
  desc: string;
  count: ProjectCount;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectScreenshot {
  src: StaticImageData;
  alt: string;
  caption: string;
}

export interface FeaturedProject {
  name: string;
  sub: string;
  meta: string;
  paragraphs: string[];
  stats: ProjectStat[];
  screenshots: ProjectScreenshot[];
  stack: string;
  repo: ProjectLink;
}

export interface CaseStudy {
  num: string;
  name: string;
  sub: string;
  meta: string;
  summary: string;
  paragraphs: string[];
  stats?: ProjectStat[];
  stack: string;
  repo: ProjectLink;
}

export interface PracticeBuild {
  name: string;
  sub: string;
  desc: string;
  stack: string;
  repo?: ProjectLink;
}

export interface ExperienceRole {
  title: string;
  meta: string;
  did: string;
}

export interface ExperienceSkillGroup {
  label: string;
  items: string[];
}

export interface Client {
  name: string;
  url: string;
}
