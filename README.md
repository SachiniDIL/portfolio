# Sachini Dilrangi — Portfolio

[![CI/CD](https://github.com/SachiniDIL/portfolio/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/SachiniDIL/portfolio/actions/workflows/ci-cd.yml)

Personal portfolio site. Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · statically generated, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Updating portfolio content

The homepage content is kept in `data/` so you can add or update entries without changing the components:

- `data/projects.ts` contains the featured project, case studies, and practice builds. Add case studies to `caseStudies` or practice projects to `practiceBuilds`; each entry should follow the types in `data/types.ts`.
- `data/experience.ts` contains roles, grouped experience skills, and client links.
- `data/skills.ts` contains the skills shown in the Arsenal tag cloud. Add a skill to `arsenalSkills` to display it.

Project screenshots are imported in `data/projects.ts`; add image files under `public/` and reference them there when adding screenshots.

## CI/CD

Every push and pull request runs lint + build via GitHub Actions
([.github/workflows/ci-cd.yml](.github/workflows/ci-cd.yml)). Pushes to
`main` that pass CI deploy to Vercel production automatically. The
workflow needs three repository secrets: `VERCEL_TOKEN`,
`VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
