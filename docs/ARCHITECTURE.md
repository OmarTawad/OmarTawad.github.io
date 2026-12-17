# Architecture and decisions

Show verified engineering work clearly within the first 20–30 seconds and support deep links on free static hosting.

- ADR 01. Astro generates HTML per route at build time. A React SPA would require client routing and a larger startup bundle. Hydrate only interactive islands, defer nonessential ones until visible and keep a working HTML fallback. The MDX status embeds a typed React paragraph to exercise both compilers without hydration.
- ADR 02. Store verified profile facts once in typed data. Validate long-form MDX with collection schemas before layouts render it. Keep section composition separate from shared UI and route metadata. Use local authorized assets only.
- ADR 03. Tailwind's Vite plugin generates utilities alongside global CSS. Phase 02 defines shared custom properties. Phase 05 isolates client motion lifecycle in lib/motion.
- ADR 04. Native Windows PowerShell and Linux CI share the Node pin, LF and npm scripts. Use a phase branch from accepted main. Review peers, license, scripts and audit before changing exact dev pins and lock together. TS 6 satisfies Astro check and typescript-eslint. Never put secrets in generated HTML or public assets.
- ADR 05. Root base serves the user Pages origin. Phase 11 only, after approval, Actions checks out accepted main, runs npm ci with lifecycle scripts disabled, validates including Astro build, uploads dist as a static Pages artifact, deploys and verifies live routes and asset responses. CI today only validates.

## Phase 03 static application

BaseLayout supplies the skip link, navigation, main container, footer, local fonts and page metadata. SEO helpers constrain canonical URLs to the site. The home Person record includes identity and approved profiles only. Maintain the two public URLs in public/sitemap.xml when introducing routes. No social image until cleared.

Structured data lives in src/data. Astro 7 loads Markdown summaries via glob and astro/zod in src/content.config.ts. Only explicitly selected summary entries reach the work list. Keep private evidence outside Git. Add research and insight collections when real entries are ready. The lab imports the same projects and adds its own CV verification notes separately.

The installed React integration registers a renderer and Astro's static build includes renderer client entry points. Without hydrated islands the 219,956-byte client file has no HTML reference or browser request. No documented per-file omission switch was identified. Retain React for later islands and avoid post-build deletion. Local Chromium measured 82,375 transferred bytes including estimated headers across the home document, CSS and two fonts. Recheck after changes. The server and browser affect transfer sizes.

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

## Phase 05 · optional motion

Only the homepage loads the preference listener. A guarded dynamic import adds GSAP, ScrollTrigger and Lenis on demand. A document owns one controller with one GSAP context. Ordinary Astro navigation and BFCache page events determine its lifetime. All content, native details, anchors and navigation work independently. See [Motion](MOTION.md) for teardown and performance. No router, React hydration, CDN or deployment changes.

## Phase 06 · interaction boundary

Walkthrough.astro renders all five steps and one SVG. Native buttons enhance the readout independently of the optional controller. Without script the list stays visible. A stagechange event lets the existing GSAP context settle the readout. The document owns button handlers and the motion controller owns its abortable subscription. No client:load, client:idle or client:visible island. Deferring React would still charge the runtime when readers reach the feature.

## Phase 07 · static portfolio

The projects collection validates study content and evidence metadata at build time. The Work index and getStaticPaths share the project list. CaseStudyLayout renders the common structure, next link and optional evidence sections. ArchitectureFigure renders project-specific SVGs with text equivalents. NetSentinel shares the homepage walkthrough. Work routes use native navigation with no client framework hydration. Keep publication decisions in the editorial register and review the sitemap when changing slugs.
