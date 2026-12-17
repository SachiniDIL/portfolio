import type { CaseStudy, FeaturedProject, PracticeBuild } from "./types";
import liveAiFeedback from "@/public/smartlms/live-ai-feedback.png";
import similarityReport from "@/public/smartlms/similarity-report.png";
import versionHistory from "@/public/smartlms/version-history.png";
import versionDiff from "@/public/smartlms/version-diff.png";
import gradingOverride from "@/public/smartlms/grading-override.png";

export const featuredProject = {
  name: "SmartLMS",
  sub: "Versioned submissions & AI feedback",
  meta: "Capstone research project — SLIIT · Aug 2025 — May 2026",
  paragraphs: [
    "A microservices-based Learning Management System built to improve programming education through version-controlled submissions, AI-powered plagiarism detection, and real-time feedback.",
    "I’m the sole developer of the AI-enhanced submission, feedback and version-control module within a three-person capstone team — my teammates built the project-management and analytics modules.",
  ],
  stats: [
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
  ],
  screenshots: [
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
  ],
  stack: "Spring Boot · PostgreSQL · Redis · Next.js · TypeScript · LLM/NLP integration",
  repo: {
    label: "GitHub repo",
    href: "https://github.com/sandeepaMallawarachchi/smart-lms",
  },
} satisfies FeaturedProject;

export const caseStudies = [
  {
    num: "02",
    name: "LineLess",
    sub: "Microservices-based digital queue management",
    meta: "Solo learning project — Java 21 · Spring Boot",
    summary:
      "A four-service queue platform built to explore distributed backend design, reliable asynchronous messaging, and assignment-based authorization.",
    paragraphs: [
      "A microservices-based digital queue management platform built as a personal learning project to move beyond monolithic CRUD applications and understand how to design and build distributed backend systems. Customers can discover businesses and join available queue sessions digitally, while businesses can manage their queues, sessions and administrators.",
      "The system is organized into four independently structured services: API Gateway, Authentication, Queue and Notification. I designed the architecture to explore service boundaries, separation of responsibilities, REST API design, authentication, authorization and communication between services.",
      "My main learning goals were to understand real-world backend engineering challenges, including implementing fine-grained, assignment-based authorization, maintaining data consistency across database transactions, and handling reliable asynchronous communication using Apache Kafka and the Transactional Outbox Pattern. I also explored database migration management, automated testing with Testcontainers, containerization and CI/CD using GitHub Actions."
    ],
    stats: [
      {
        label: "Automated tests",
        desc: "Queue Service verification using JUnit 5, Mockito, AssertJ and PostgreSQL Testcontainers.",
        count: { to: 365, suffix: "+" }
      },
      {
        label: "Core backend services",
        desc: "Four separately organized services: API Gateway, Authentication, Queue and Notification.",
        count: { to: 4 }
      },
      {
        label: "Database migrations",
        desc: "Version-controlled database schema changes managed using Flyway.",
        count: { to: 5 }
      }
    ],
    stack:
      "Java 21 · Spring Boot · Spring Security · JWT · PostgreSQL · Apache Kafka · Flyway · Maven · Docker · Docker Compose · JUnit 5 · Mockito · Testcontainers · GitHub Actions",
    repo: {
      label: "GitHub repo",
      href: "https://github.com/SachiniDIL/lineless"
    }
  },
  {
    num: "03",
    name: "GreenRoute",
    sub: "Intelligent waste management",
    meta: "Flutter mobile app — Android & iOS · Sep — Oct 2024",
    summary:
      "A Flutter app connecting residents, drivers, and disposal officers through route planning, live tracking, and Firebase-backed notifications.",
    paragraphs: [
      "A Flutter mobile app for an intelligent waste-management system built to optimise garbage-collection routes, serving three roles from one codebase. Residents log garbage bags for collection, request special event pickups, report emergencies and track collection schedules; truck drivers get live collection routes drawn through the Google Maps Directions API with real-time location tracking, calendar schedules and QR-based fuel tracking; disposal officers record and review disposals.",
      "Firebase handles authentication and real-time data sync across Firestore and the Realtime Database, while a Cloud Functions backend pushes FCM notifications — alerting drivers ahead of route starts — to improve efficiency and cut fuel consumption.",
    ],
    stack:
      "Flutter · Dart · Firebase Auth · Firestore · Realtime Database · Cloud Functions · FCM · Google Maps & Directions API · QR",
    repo: {
      label: "GitHub repo",
      href: "https://github.com/SachiniDIL/greenroute",
    },
  },
  {
    num: "04",
    name: "Villa Management System",
    sub: "Villa operations management",
    meta: "Group project — 8-person team · Feb — May 2024",
    summary:
      "A resort operations platform covering reservations, service requests, staff, events, and billing, deployed as a Tomcat WAR.",
    paragraphs: [
      "A web platform managing the day-to-day operations of a villa resort — room reservations and guest check-ins, service requests and customer support, staff scheduling and employee management, plus restaurant, events, transport and billing modules — deployed as a WAR on Apache Tomcat.",
      "Second-highest contributor of eight: I built large parts of the core domain layer (the JPA entities, repositories and services behind reservations, rooms, staff, events and payments), the villa packages module, and much of the JSP frontend.",
    ],
    stack: "Java 21 · Spring Boot 3 · Spring Data JPA · MySQL · JSP · HTML/CSS/JS · Apache Tomcat",
    repo: {
      label: "GitHub repo",
      href: "https://github.com/Silverviles/Ruby",
    },
  },
  {
    num: "05",
    name: "simple-RAG",
    sub: "Retrieval-augmented generation, built by hand",
    meta: "Solo practice build — full-stack RAG pipeline · Jul — Aug 2026",
    summary:
      "A from-scratch retrieval pipeline combining chunking, a NumPy vector store, BM25, semantic search, and local Ollama generation.",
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
      label: "GitHub repo",
      href: "https://github.com/SachiniDIL/simple-RAG",
    },
  },
  {
    num: "06",
    name: "Weekly Report Generator",
    sub: "Versioned team reporting with AI summaries",
    meta: "Solo full-stack build — Spring Boot & Next.js · Sep 2026",
    summary:
      "An auditable weekly reporting workflow with immutable versions, manager approvals, compliance dashboards, and an access-scoped Gemini assistant.",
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
      label: "GitHub repo",
      href: "https://github.com/SachiniDIL/weekly-report-generator",
    },
  },
] satisfies CaseStudy[];

export const practiceBuilds = [
  {
    name: "DevPing",
    sub: "URL uptime monitor",
    desc: "Built to practice a full industrial dev workflow end-to-end: GitHub branch protection with PR templates, CI/CD via GitHub Actions, continuous deployment on Vercel, TanStack Query with polling and optimistic updates, ~95–100% component coverage with React Testing Library, and Docker multi-stage builds with Docker Compose.",
    stack: "Next.js · TanStack Query · GitHub Actions · React Testing Library · Docker",
  },
  {
    name: "TanStack Query Learning App",
    sub: "SSR & caching deep-dive",
    desc: "A from-scratch build covering the TanStack Query v5 mental model with the Next.js App Router: SSR patterns (prefetchQuery + dehydrate + HydrationBoundary), useQuery / useMutation / useQueries, dependent queries, and the two-cache system, backed by MongoDB Atlas.",
    stack: "Next.js App Router · TanStack Query v5 · MongoDB Atlas",
  },
  {
    name: "Task Manager",
    sub: "Full-stack task management app",
    desc: "A full-stack task management application built with NestJS and Next.js. The backend provides REST APIs for creating, viewing, updating and deleting tasks, with request validation and SQLite persistence managed through TypeORM migrations. The responsive frontend includes task status filtering, due-date sorting, create/edit dialogs, delete confirmation, loading and error states, and toast notifications. Docker Compose makes it possible to run both applications together, with persistent database storage.",
    stack: "NestJS · Next.js · TypeScript · SQLite · TypeORM · Tailwind CSS · shadcn/ui · Docker Compose",
    repo: {
      label: "GitHub repo",
      href: "https://github.com/SachiniDIL/task-manager",
    },
  },
] satisfies PracticeBuild[];
