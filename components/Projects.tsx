"use client";

import { useState } from "react";
import Image from "next/image";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import { caseStudies, featuredProject, practiceBuilds } from "@/data/projects";

const repoLinkClasses =
  "mt-4 inline-flex min-h-11 w-fit items-center border-b border-line pb-1.5 font-mono text-sm text-paper transition-all duration-200 hover:translate-x-1 hover:border-gold hover:text-gold";

function ProjectStack({ stack }: { stack: string }) {
  const technologies = stack.split(" · ");

  return (
    <div className="mt-8">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Tech stack
      </p>
      <ul className="flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="flex min-h-9 items-center border border-gold/40 bg-gold/10 px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-gold"
          >
            {technology}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const [showPractice, setShowPractice] = useState(false);
  const [shotIndex, setShotIndex] = useState(0);
  const shot = featuredProject.screenshots[shotIndex];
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
          <div className="display text-[44px] leading-none text-crimson sm:text-[70px]">01</div>
        </Reveal>
        <div>
          <Reveal>
          <h3 className="display text-[clamp(40px,7vw,84px)] leading-[0.9]">
            {featuredProject.name}
          </h3>
            <p className="serif-i mt-2 text-[clamp(18px,2.5vw,28px)] text-gold">
            {featuredProject.sub}
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
            {featuredProject.meta}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 max-w-[680px] space-y-5 text-[15.5px] leading-[1.7] text-body">
            {featuredProject.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {featuredProject.stats.map((stat, i) => (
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
                aria-label={`Open full-size screenshot: ${shot.caption} (opens in a new tab)`}
                className="block border border-line bg-bg2 p-2 transition-colors duration-200 hover:border-gold"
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
                    {pad(shotIndex + 1)} / {pad(featuredProject.screenshots.length)}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setShotIndex(
                        (i) =>
                          (i - 1 + featuredProject.screenshots.length) %
                          featuredProject.screenshots.length
                      )
                    }
                    className="flex h-11 w-11 items-center justify-center border border-line text-paper transition-colors duration-200 hover:border-gold hover:text-gold"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setShotIndex((i) => (i + 1) % featuredProject.screenshots.length)
                    }
                    className="flex h-11 w-11 items-center justify-center border border-line text-paper transition-colors duration-200 hover:border-gold hover:text-gold"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ProjectStack stack={featuredProject.stack} />
            <a
              href={featuredProject.repo.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${featuredProject.name} source on GitHub (opens in a new tab)`}
              className={repoLinkClasses}
            >
              View source on GitHub&nbsp;↗
            </a>
          </Reveal>
        </div>
      </div>

      {caseStudies.map((file) => (
        <div
          key={file.name}
          className="mt-14 grid grid-cols-1 gap-4 border-t border-line pt-12 sm:grid-cols-[140px_1fr] sm:gap-8"
        >
          <Reveal>
            <div className="display text-[44px] leading-none text-crimson sm:text-[70px]">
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
            <p className="mt-6 max-w-[680px] text-[16px] leading-[1.7] text-body">
              {file.summary}
            </p>
            <Reveal delay={100}>
              <details className="group mt-5 border-y border-line py-4">
                <summary className="inline-flex min-h-11 cursor-pointer items-center font-mono text-xs uppercase tracking-[0.12em] text-gold">
                  <span className="group-open:hidden">Read case study</span>
                  <span className="hidden group-open:inline">Hide case study</span>
                </summary>
                <div className="mt-5 max-w-[680px] space-y-5 text-[15.5px] leading-[1.7] text-body">
                  {file.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
                {file.stats && (
                  <div
                    className={`mt-8 grid grid-cols-1 gap-px border border-line bg-line ${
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
              </details>
              <ProjectStack stack={file.stack} />
              <a
                href={file.repo.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${file.name} source on GitHub (opens in a new tab)`}
                className={repoLinkClasses}
              >
                View source on GitHub&nbsp;↗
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
            <span className="display block text-[clamp(24px,3.4vw,34px)] leading-none text-paper transition-colors duration-200 group-hover:text-gold">
              {showPractice ? "Hide practice builds" : `Practice builds (${practiceBuilds.length})`}
            </span>
            <span className="serif-i mt-2 block text-[clamp(14px,1.6vw,17px)] text-gold">
              {showPractice
                ? "Collapse this section"
                : "Built to learn, not flagship work — worth a look ↓"}
            </span>
          </span>
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            {!showPractice && (
              <span
                aria-hidden
                className="absolute inset-0 rounded-full bg-crimson/30 motion-safe:animate-ping"
              />
            )}
            <span
              className={`relative flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-gold/10 text-gold transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-gold group-hover:text-bg ${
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
                <ProjectStack stack={project.stack} />
                {project.repo && (
                  <a
                    href={project.repo.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} source on GitHub (opens in a new tab)`}
                    className={repoLinkClasses}
                  >
                    View source on GitHub&nbsp;↗
                  </a>
                )}
              </Reveal>
            ))}
            {practiceBuilds.some((p) => !p.repo) && (
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                Remaining repos — links coming soon
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
