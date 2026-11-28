"use client";

import { useState } from "react";
import Image from "next/image";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import liveAiFeedback from "@/public/smartlms/live-ai-feedback.png";
import similarityReport from "@/public/smartlms/similarity-report.png";
import versionHistory from "@/public/smartlms/version-history.png";
import versionDiff from "@/public/smartlms/version-diff.png";
import gradingOverride from "@/public/smartlms/grading-override.png";

const screenshots = [
  {
    src: liveAiFeedback,
    alt: "SmartLMS answer editor with a live AI feedback panel scoring grammar, clarity, completeness and relevance, alongside similarity detection",
    caption: "Live AI feedback & similarity detection",
  },
  {
    src: similarityReport,
    alt: "SmartLMS plagiarism report listing ten matched sources with confidence levels, match percentages and the matching text in the answer",
    caption: "Plagiarism report — matched sources",
  },
  {
    src: versionHistory,
    alt: "SmartLMS version history showing six submission versions with AI score, plagiarism percentage, AI grade and word count per version",
    caption: "Version-controlled submissions",
  },
  {
    src: versionDiff,
    alt: "SmartLMS side-by-side diff of two submission versions with per-question word, mark and plagiarism changes",
    caption: "Side-by-side version diff",
  },
  {
    src: gradingOverride,
    alt: "SmartLMS lecturer grading view with an immutable AI-generated mark and an override mark and feedback form",
    caption: "AI-suggested marks with instructor override",
  },
];

const stats = [
  {
    label: "True-positive rate",
    desc: "Ensemble plagiarism-detection engine — TF-IDF, Jaccard similarity and N-gram Dice coefficient — at an 8% false-positive rate, with real-time WebSocket risk alerts.",
    count: { to: 91, suffix: "%" },
  },
  {
    label: "Feedback latency",
    desc: "Average response time for LLM-powered, real-time essay feedback.",
    count: { to: 5, prefix: "<", suffix: "s" },
  },
  {
    label: "Contradictions",
    desc: "Feedback contradictions cut by a purpose-built consistency-enforcement engine.",
    count: { from: 23, to: 6, prefix: "23→", suffix: "%" },
  },
  {
    label: "Grading time",
    desc: "Instructor grading time reduced through AI-assisted grading.",
    count: { to: 35, prefix: "−", suffix: "%" },
  },
];

type PracticeBuild = {
  name: string;
  sub: string;
  desc: string;
  stack: string;
  repo?: { label: string; href: string };
};

const practiceBuilds: PracticeBuild[] = [
  {
    name: "DevPing",
    sub: "url uptime monitor",
    desc: "Built to practice a full industrial dev workflow end-to-end: GitHub branch protection with PR templates, CI/CD via GitHub Actions, continuous deployment on Vercel, TanStack Query with polling and optimistic updates, ~95–100% component coverage with React Testing Library, and Docker multi-stage builds with docker-compose.",
    stack: "Next.js · TanStack Query · GitHub Actions · React Testing Library · Docker",
  },
  {
    name: "TanStack Query Learning App",
    sub: "ssr & caching deep-dive",
    desc: "A from-scratch build covering the TanStack Query v5 mental model with the Next.js App Router: SSR patterns (prefetchQuery + dehydrate + HydrationBoundary), useQuery / useMutation / useQueries, dependent queries, and the two-cache system, backed by MongoDB Atlas.",
    stack: "Next.js App Router · TanStack Query v5 · MongoDB Atlas",
  },
  {
    name: "Task Manager",
    sub: "full-stack task management app",
    desc: "A full-stack task management application built with NestJS and Next.js. The backend provides REST APIs for creating, viewing, updating and deleting tasks, with request validation and SQLite persistence managed through TypeORM migrations. The responsive frontend includes task status filtering, due-date sorting, create/edit dialogs, delete confirmation, loading and error states, and toast notifications. Docker Compose makes it possible to run both applications together, with persistent database storage.",
    stack: "NestJS · Next.js · TypeScript · SQLite · TypeORM · Tailwind CSS · shadcn/ui · Docker Compose",
    repo: {
      label: "github repo",
      href: "https://github.com/SachiniDIL/task-manager",
    },
  },
];

const repoLinkClasses =
  "mt-4 inline-block w-fit border-b border-line pb-1.5 font-mono text-[13px] text-paper transition-all duration-200 hover:translate-x-1 hover:border-crimson hover:text-crimson";

type CaseFile = {
  num: string;
  name: string;
  sub: string;
  meta: string;
  paragraphs: string[];
  stats?: {
    label: string;
    desc: string;
    count: { to: number; from?: number; prefix?: string; suffix?: string; decimals?: number };
  }[];
  stack: string;
  repo: { label: string; href: string };
};

const caseFiles: CaseFile[] = [
  {
    num: "02",
    name: "GreenRoute",
    sub: "intelligent waste management",
    meta: "Flutter mobile app — Android & iOS · Sep — Oct 2024",
    paragraphs: [
      "A Flutter mobile app for an intelligent waste-management system built to optimise garbage-collection routes, serving three roles from one codebase. Residents log garbage bags for collection, request special event pickups, report emergencies and track collection schedules; truck drivers get live collection routes drawn through the Google Maps Directions API with real-time location tracking, calendar schedules and QR-based fuel tracking; disposal officers record and review disposals.",
      "Firebase handles authentication and real-time data sync across Firestore and the Realtime Database, while a Cloud Functions backend pushes FCM notifications — alerting drivers ahead of route starts — to improve efficiency and cut fuel consumption.",
    ],
    stack:
      "Flutter · Dart · Firebase Auth · Firestore · Realtime Database · Cloud Functions · FCM · Google Maps & Directions API · QR",
    repo: {
      label: "github repo",
      href: "https://github.com/SachiniDIL/greenroute",
    },
  },
  {
    num: "03",
    name: "Villa Management System",
    sub: "villa operations management",
    meta: "Group project — 8-person team · Feb — May 2024",
    paragraphs: [
      "A web platform managing the day-to-day operations of a villa resort — room reservations and guest check-ins, service requests and customer support, staff scheduling and employee management, plus restaurant, events, transport and billing modules — deployed as a WAR on Apache Tomcat.",
      "Second-highest contributor of eight: I built large parts of the core domain layer (the JPA entities, repositories and services behind reservations, rooms, staff, events and payments), the villa packages module, and much of the JSP frontend.",
    ],
    stack: "Java 21 · Spring Boot 3 · Spring Data JPA · MySQL · JSP · HTML/CSS/JS · Apache Tomcat",
    repo: {
      label: "github repo",
      href: "https://github.com/Silverviles/Ruby",
    },
  },
  {
    num: "04",
    name: "simple-RAG",
    sub: "retrieval-augmented generation, built by hand",
    meta: "Solo practice build — full-stack RAG pipeline · Jul — Aug 2026",
    paragraphs: [
      "A full-stack Retrieval-Augmented Generation system built entirely from scratch — no LangChain, no LlamaIndex — to understand retrieval at a mechanical level: custom chunking with configurable overlap, a from-scratch NumPy vector store, and hybrid search combining BM25 and semantic embeddings via Reciprocal Rank Fusion (RRF).",
      "A relevance threshold explicitly refuses to answer when nothing in the corpus is actually relevant, instead of confidently returning irrelevant chunks. Generation runs locally and for free via Ollama — no paid LLM API anywhere in the pipeline.",
    ],
    stats: [
      {
        label: "False-confidence peak",
        desc: "Highest similarity score a hand-written hashing embedder gave completely unrelated (nonsense) queries — versus ~0.07–0.11 for real semantic embeddings on the same queries, confirmed by direct comparison.",
        count: { to: 0.45, decimals: 2 },
      },
    ],
    stack:
      "Python · FastAPI · sentence-transformers · rank-bm25 · NumPy · Ollama · Next.js · TanStack Query",
    repo: {
      label: "github repo",
      href: "https://github.com/SachiniDIL/simple-RAG",
    },
  },
  {
    num: "05",
    name: "Weekly Report Generator",
    sub: "versioned team reporting with ai summaries",
    meta: "Solo full-stack build — Spring Boot & Next.js · Sep 2026",
    paragraphs: [
      "A weekly team-reporting platform that replaces status emails with an auditable workflow. Members file structured weekly reports; managers approve them or send them back with a comment, which forks a new editable version while every earlier submission and manager comment is kept as immutable history. Managers get a dashboard with compliance metrics and four charts, a cross-member comparison of blockers and achievements, and per-member profiles.",
      "A Google Gemini assistant answers questions and writes a weekly summary, grounded only on a server-built digest of the reports that manager is allowed to see. Sign-up is approval-gated, JWTs can be revoked through a tokenVersion claim, login and password reset are rate-limited, and the reset flow never reveals whether an email exists.",
    ],
    stats: [
      {
        label: "Automated tests",
        desc: "139 backend tests (JUnit 5, MockMvc, Testcontainers on a real PostgreSQL) plus 142 frontend tests (Jest, React Testing Library).",
        count: { to: 281 },
      },
      {
        label: "REST endpoints",
        desc: "Across 9 controllers, serving three roles — member, manager and admin — each with its own purpose-built experience.",
        count: { to: 34 },
      },
      {
        label: "Database tables",
        desc: "Owned entirely by five Flyway migrations, with partial unique indexes enforcing one key blocker and one key highlight per version.",
        count: { to: 11 },
      },
      {
        label: "Access-control layers",
        desc: "A JWT filter, @PreAuthorize role gates and row-level checks inside services — a member can never read another member's reports.",
        count: { to: 3 },
      },
    ],
    stack:
      "Java 21 · Spring Boot 4 · Spring Security · PostgreSQL · Flyway · Testcontainers · Next.js 15 · React 19 · TypeScript · TanStack Query · Tailwind CSS · Recharts · Google Gemini",
    repo: {
      label: "github repo",
      href: "https://github.com/SachiniDIL/weekly-report-generator",
    },
  },
];

export default function Projects() {
  const [showPractice, setShowPractice] = useState(false);
  const [shotIndex, setShotIndex] = useState(0);
  const shot = screenshots[shotIndex];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="work" className="border-t border-line px-[6vw] py-[70px] md:py-[110px]">
      <Reveal>
        <SectionTag num="03" label="The Work" />
        <h2 className="display mb-4 text-[clamp(40px,7vw,90px)] leading-[0.9]">
          Case
          <br />
          files
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-[140px_1fr] sm:gap-8">
        <Reveal>
          <div className="display text-[44px] leading-none text-crimson-dim sm:text-[70px]">01</div>
        </Reveal>
        <div>
          <Reveal>
            <h3 className="display text-[clamp(40px,7vw,84px)] leading-[0.9]">SmartLMS</h3>
            <p className="serif-i mt-2 text-[clamp(18px,2.5vw,28px)] text-gold">
              versioned submissions &amp; ai feedback
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
              Final-year research project — SLIIT · Aug 2025 — Present
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 max-w-[680px] space-y-5 text-[15.5px] leading-[1.7] text-body">
              <p>
                A microservices-based Learning Management System built to improve programming
                education through version-controlled submissions, AI-powered plagiarism detection,
                and real-time feedback.
              </p>
              <p>
                I&rsquo;m the sole developer of the AI-enhanced submission, feedback and
                version-control module within a three-person capstone team — my teammates built
                the project-management and analytics modules.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="group bg-bg transition-colors duration-300 hover:bg-bg2"
              >
                <Reveal delay={i * 120} className="p-5 sm:p-7">
                  <div className="display text-[clamp(44px,5vw,64px)] leading-none text-paper transition-all duration-300 group-hover:[text-shadow:0_0_40px_rgba(200,16,46,0.5)]">
                    <CountUp {...stat.count} />
                  </div>
                  <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                    {stat.label}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-muted">{stat.desc}</p>
                </Reveal>
              </div>
            ))}
          </div>
          <Reveal delay={100}>
            <div className="mt-10 max-w-[600px]">
              <a
                href={shot.src.src}
                target="_blank"
                rel="noreferrer"
                title="Open full-size screenshot"
                className="block border border-line bg-bg2 p-2 transition-colors duration-200 hover:border-crimson"
              >
                <div className="relative h-[280px] sm:h-[360px]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 640px) 600px, 88vw"
                    className="object-contain"
                  />
                </div>
              </a>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <p
                  aria-live="polite"
                  className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-muted"
                >
                  {shot.caption}
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.1em] text-muted">
                    {pad(shotIndex + 1)} / {pad(screenshots.length)}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setShotIndex((i) => (i - 1 + screenshots.length) % screenshots.length)
                    }
                    className="flex h-8 w-8 items-center justify-center border border-line text-paper transition-colors duration-200 hover:border-crimson hover:text-crimson"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setShotIndex((i) => (i + 1) % screenshots.length)}
                    className="flex h-8 w-8 items-center justify-center border border-line text-paper transition-colors duration-200 hover:border-crimson hover:text-crimson"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.06em] text-muted">
              Spring Boot · PostgreSQL · Redis · Next.js · TypeScript · LLM/NLP integration
            </p>
            <a
              href="https://github.com/sandeepaMallawarachchi/smart-lms"
              target="_blank"
              rel="noreferrer"
              className={repoLinkClasses}
            >
              github repo&nbsp;↗
            </a>
          </Reveal>
        </div>
      </div>

      {caseFiles.map((file) => (
        <div
          key={file.name}
          className="mt-14 grid grid-cols-1 gap-4 border-t border-line pt-12 sm:grid-cols-[140px_1fr] sm:gap-8"
        >
          <Reveal>
            <div className="display text-[44px] leading-none text-crimson-dim sm:text-[70px]">
              {file.num}
            </div>
          </Reveal>
          <div>
            <Reveal>
              <h3 className="display text-[clamp(40px,7vw,84px)] leading-[0.9]">{file.name}</h3>
              <p className="serif-i mt-2 text-[clamp(18px,2.5vw,28px)] text-gold">{file.sub}</p>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                {file.meta}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-8 max-w-[680px] space-y-5 text-[15.5px] leading-[1.7] text-body">
                {file.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              {file.stats && (
                <div
                  className={`mt-10 grid grid-cols-1 gap-px border border-line bg-line ${
                    file.stats.length === 1 ? "max-w-[420px]" : "sm:grid-cols-2 lg:grid-cols-4"
                  }`}
                >
                  {file.stats.map((stat, i) => (
                    <div
                      key={stat.label}
                      className="group bg-bg transition-colors duration-300 hover:bg-bg2"
                    >
                      <Reveal delay={i * 120} className="p-5 sm:p-7">
                        <div className="display text-[clamp(44px,5vw,64px)] leading-none text-paper transition-all duration-300 group-hover:[text-shadow:0_0_40px_rgba(200,16,46,0.5)]">
                          <CountUp {...stat.count} />
                        </div>
                        <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                          {stat.label}
                        </div>
                        <p className="mt-3 text-[13.5px] leading-[1.6] text-muted">{stat.desc}</p>
                      </Reveal>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.06em] text-muted">
                {file.stack}
              </p>
              <a href={file.repo.href} target="_blank" rel="noreferrer" className={repoLinkClasses}>
                {file.repo.label}&nbsp;↗
              </a>
            </Reveal>
          </div>
        </div>
      ))}

      <div className="mt-14 border-y border-line">
        <button
          type="button"
          aria-expanded={showPractice}
          onClick={() => setShowPractice((v) => !v)}
          className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left transition-colors duration-200 hover:bg-bg2"
        >
          <span>
            <span className="display block text-[clamp(24px,3.4vw,34px)] leading-none text-paper transition-colors duration-200 group-hover:text-crimson">
              {showPractice ? "Hide practice builds" : `Practice builds (${practiceBuilds.length})`}
            </span>
            <span className="serif-i mt-2 block text-[clamp(14px,1.6vw,17px)] text-gold">
              {showPractice ? "collapse this section" : "built to learn, not flagship work — worth a look ↓"}
            </span>
          </span>
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            {!showPractice && (
              <span
                aria-hidden
                className="absolute inset-0 rounded-full bg-crimson/30 animate-ping"
              />
            )}
            <span
              className={`relative flex h-12 w-12 items-center justify-center rounded-full border border-crimson bg-crimson/10 text-crimson transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-crimson group-hover:text-paper ${
                showPractice ? "rotate-180" : ""
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </span>
        </button>

        {showPractice && (
          <div className="border-t border-line pb-10">
            {practiceBuilds.map((project, i) => (
              <Reveal
                key={project.name}
                delay={i * 100}
                className={`py-8 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <div className="display text-[clamp(26px,4vw,44px)] leading-[0.95] text-paper">
                  {project.name}
                  <span className="serif-i mt-1 block text-[0.6em] normal-case text-gold">
                    {project.sub}
                  </span>
                </div>
                <p className="mt-3.5 max-w-[640px] text-[15.5px] leading-[1.7] text-body">
                  {project.desc}
                </p>
                <p className="mt-3.5 font-mono text-xs uppercase tracking-[0.06em] text-muted">
                  {project.stack}
                </p>
                {project.repo && (
                  <a
                    href={project.repo.href}
                    target="_blank"
                    rel="noreferrer"
                    className={repoLinkClasses}
                  >
                    {project.repo.label}&nbsp;↗
                  </a>
                )}
              </Reveal>
            ))}
            {practiceBuilds.some((p) => !p.repo) && (
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.15em] text-muted/60">
                Remaining repos — links coming soon
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
