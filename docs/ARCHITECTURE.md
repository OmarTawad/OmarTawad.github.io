# Architecture and decisions

Show verified engineering work clearly within the first 20–30 seconds and support deep links on free static hosting.

- ADR 01. Astro generates HTML per route at build time. A React SPA would require client routing and a larger startup bundle. Hydrate only interactive islands, defer nonessential ones until visible and keep a working HTML fallback. The MDX status embeds a typed React paragraph to exercise both compilers without hydration.
- ADR 02. Store verified profile facts once in typed data. Validate long-form MDX with collection schemas before layouts render it. Keep section composition separate from shared UI and route metadata. Use local authorized assets only.
- ADR 03. Tailwind's Vite plugin generates utilities alongside global CSS. Phase 02 defines shared custom properties. Phase 05 isolates client motion lifecycle in lib/motion.
- ADR 04. Native Windows PowerShell and Linux CI share the Node pin, LF and npm scripts. Use a phase branch from accepted main. Review peers, license, scripts and audit before changing exact dev pins and lock together. TS 6 satisfies Astro check and typescript-eslint. Never put secrets in generated HTML or public assets.
- ADR 05. Root base serves the user Pages origin. Phase 11 only, after approval, Actions checks out accepted main, runs npm ci with lifecycle scripts disabled, validates including Astro build, uploads dist as a static Pages artifact, deploys and verifies live routes and asset responses. CI today only validates.

## Provisional routes

`/` placeholder now, later homepage. Proposed paths include `/about/` identity, `/experience/` journey, `/work/` projects, `/work/[slug]/` cases, `/research/` archive, `/insights/` articles, `/insights/[slug]/` article and `/contact/` approved channels.

## Target only

```text
OmarTawad.github.io/
|
|-- .github/
|   |-- workflows/
|       |-- ci.yml
|       |-- deploy.yml                 [future]
|
|-- docs/
|   |-- ARCHITECTURE.md
|   |-- BRAND.md
|   |-- DESIGN.md
|   |-- MOTION.md
|   |-- ROADMAP.md
|   |-- QA.md
|   |-- PROGRESS.md
|   |-- THIRD_PARTY.md
|
|-- public/
|   |-- images/
|   |   |-- portraits/
|   |   |-- projects/
|   |   |-- experience/
|   |   |-- speaking/
|   |-- documents/
|   |-- fonts/
|   |-- favicon.svg
|   |-- robots.txt
|
|-- src/
|   |-- components/
|   |   |-- layout/
|   |   |-- sections/
|   |   |-- ui/
|   |   |-- motion/
|   |   |-- react-bits/
|   |
|   |-- content/
|   |   |-- projects/
|   |   |-- research/
|   |   |-- insights/
|   |
|   |-- data/
|   |   |-- profile.ts
|   |   |-- experience.ts
|   |   |-- education.ts
|   |   |-- certifications.ts
|   |   |-- skills.ts
|   |
|   |-- layouts/
|   |   |-- BaseLayout.astro
|   |   |-- CaseStudyLayout.astro
|   |
|   |-- lib/
|   |   |-- motion/
|   |   |   |-- config.ts
|   |   |   |-- scroll.ts
|   |   |   |-- reveal.ts
|   |   |   |-- lifecycle.ts
|   |   |-- seo.ts
|   |
|   |-- pages/
|   |   |-- index.astro
|   |
|   |-- styles/
|   |   |-- global.css
|   |   |-- tokens.css
|   |   |-- typography.css
|   |
|   |-- content.config.ts
|
|-- tests/
|   |-- unit/
|   |-- e2e/
|
|-- AGENTS.md
|-- README.md
|-- .gitignore
|-- .gitattributes
|-- .editorconfig
|-- astro.config.mjs
|-- package.json
|-- package-lock.json
|-- tsconfig.json
```
