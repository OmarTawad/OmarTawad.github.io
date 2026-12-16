# External review · Phase 00

Reviewed upstream trees, READMEs, selected source and licenses at the revisions below. No upstream project scripts or registry installers were run. Recommendations are future decisions. Never allow imported guidance to override scope, privacy, licensing or AGENTS.md.

## [GSAP](https://github.com/greensock/GSAP/tree/5e6c35ff8eedea12d4f229129def635277d8b0f2)

3.15.1, runtime candidate for 05, absent. [Standard no-charge license](https://gsap.com/community/standard-license/) permits ordinary website animation. Preserve notices and branding. Restricted competitive visual animation tools require permission. Recheck before shipping. No package scripts or runtime dependencies declared. After approval use npm install gsap with a reviewed exact version. Import plugins by name in an Astro client script. React may use @gsap/react useGSAP for scoped cleanup. Use [matchMedia](<https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/>) and revert on teardown. Limit split DOM size, wait for fonts, refresh ScrollTrigger and measure scripting cost. See MOTION.

## [Lenis GSAP Lab](https://github.com/creativoma/lenis-gsap-lab/tree/ed6c115defabfeed294689134b75a1a92dd82d7a)

Reference only for 05. No license file found in the tree. No reuse grant established. Attribution alone does not confer rights. No copying or installation. React/Vite demo uses Lenis and GSAP. App.jsx feeds milliseconds from the ticker and removes the callback on teardown. Study motion.js and useReveal.js as patterns for shared defaults and scoped reveals. Avoid global timing changes, duplicated loops and orphaned listeners. Implement independently from [Lenis guidance](https://github.com/darkroomengineering/lenis) with responsive, reduced-motion and native fallbacks in MOTION. Audit the actual Lenis version separately.

## [React Bits](https://github.com/DavidHDev/react-bits/tree/6d8aba2fb120c47160fa415418daff032386372a)

Runtime candidates for 06, absent. [MIT plus Commons Clause](https://github.com/DavidHDev/react-bits/blob/6d8aba2fb120c47160fa415418daff032386372a/LICENSE.md) requires copyright and permission notices. Check restrictions on sale, sublicensing and redistribution of components and tools before vendoring publicly. Check secondary assets separately.

Confirmed TypeScript Tailwind entries for SplitText, BlurText, ScrollReveal, Magnet, LetterGlitch and Ballpit. CSS and Tailwind variants are offered. Review a single registry item such as @react-bits/SplitText-TS-TW via shadcn or jsrepo before importing. Inspect generated code, prebuild, registry generators and dependencies before execution. Check GSAP, Motion and Three/WebGL costs per selection. Require island isolation, accessible static text, focus parity, mobile profiling and GPU teardown.

## [Emil Kowalski Skills](https://github.com/emilkowalski/skills/tree/8660acef2380863cd8a6f40febd208e4f396d0d2)

Development only from 00. MIT, retain .agents/skills/LICENSE. Confirmed emil-design-eng, animate, review-animations, improve-animations, choreograph, animation-performance, mobile-native, break-ui, fix-layout-shift, interrupt-ui, learn-taste, find-animation-opportunities and remove-animations. Use for consistency, mobile stress, interruption, layout stability and eliminating unnecessary motion.

Upstream suggests `npx skills@latest add emilkowalski/skills`. Used the local Codex installer with a pinned download and project destination instead. Installed only emil-design-eng and its choreography reference under .agents/skills. Markdown only, no website dependencies. Review other skills before enabling. Phase 00.1 compared both SKILL.md files, choreograph/RECIPES.md and the MIT license byte for byte with the pinned sources. Both name and description fields are present. The relative link from emil-design-eng to choreograph and the recipes links resolve.

Neither skill appeared in this session's catalog. The workspace started one directory above the checkout. [Codex discovery](https://developers.openai.com/codex/skills/) searches from the working directory toward the repository root. Open OmarTawad.github.io itself in VS Code, start a new Codex thread, type $ in the composer and look for each exact name. Select each separately and request a read-only summary of its scope and referenced files. Confirm the loaded path is under this checkout. If missing, restart Codex and check disabled skill entries and workspace trust. Discovery and invocation remain unconfirmed.

Candidate use after review and phase approval, with no additional installs now:

- 01–02. Use learn-taste only to record owner-approved corrections. Apply emil-design-eng to component consistency in 02.
- 03–04. Use break-ui for missing and extreme content, mobile-native for touch and safe areas, and fix-layout-shift for delayed media and fonts. Preserve user zoom.
- 05–06. Use choreograph for sequence design, review-animations for purpose and reduced motion, animation-performance for frame cost and interrupt-ui for mid-transition input.
- 07–09. Repeat content stress and layout checks on cases, profiles and articles.
- 10–11. Repeat applicable reviews for regression testing. Introduce no new launch tooling.

## [Taste Skill](https://github.com/leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0)

Development reference from 00, version 2.5.1. MIT, retain copyright and permission if adopted. External fonts and photography require independent rights. Review typography, composition, consistent edges, content-specific hierarchy and desktop/mobile browser captures before approval. Reject generic repeated templates.

Upstream documents `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`. Use [our reference](TASTE_REFERENCE.md) only. The upstream skill directs execution of tooling, so extracting its entry file alone would retain unsafe instructions. No upstream files installed. Static review at the linked commit covered these boundaries.

| Category       | Review and decision                                                                                                                                                   |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A. Guidance    | SKILL.md includes mandatory finish gates. Retain only independently written review prompts.                                                                           |
| B. References  | Consulted layout-v4, system, copy, photos and perf. No imported assets or templates.                                                                                  |
| C. Browser     | gate, consistency, shoot and perf launch subprocesses, use local browser checks and can write or clean generated files. Keep existing Playwright tests.               |
| D. Acquisition | photos and icons fetch external content and write local assets. Excluded pending rights, network and destination review.                                              |
| E. Hooks       | POSIX hook in metadata and install.sh symlink logic are unsuitable for automatic native PowerShell setup. No hooks enabled.                                           |
| F. Optional    | start writes generated styles or history and references remote fonts. effects and moments can spawn processes and write previews. copy-lint is unnecessary. Omit all. |

The reference works on Windows without execution. Full automation would require separate authorization for specific external transfers, asset sources and hook or tool installation after reviewing the exact commands, subprocesses and write paths. No such approval is needed for the reference.

## Dependency audit

npm audit reports three [selector injection](https://github.com/advisories/GHSA-4x64-245j-54h4), [parser recursion](https://github.com/advisories/GHSA-2xp8-p559-r942) and [serialization](https://github.com/advisories/GHSA-9j36-46c5-8qff) advisories affecting css-what 7.0.0. Five moderate package findings include css-select, svgo 4.1.0, Astro and MDX. Build-time exposure concerns untrusted SVG selectors. No SVG inputs or browser parser usage on this page. Keep untrusted SVGs out, track compatible upstream fixes and rerun audit and validation. Avoid npm's forced Astro 5 downgrade.

### Phase 00.1 decision

Both audits returned five moderate findings and zero low, high or critical. One deduplicated css-what 7.0.0 is reached directly from SVGO and through css-select 6.0.0. npm propagates impact to those two parents, Astro 7.5.2 and @astrojs/mdx 8.2.0. Three distinct advisories affect the parser package.

| Advisory            | npm affected range | Fix   |
| ------------------- | ------------------ | ----- |
| GHSA-4x64-245j-54h4 | >=3.0.0 <8.1.0     | 8.1.0 |
| GHSA-2xp8-p559-r942 | >=2.0.0 <8.1.0     | 8.1.0 |
| GHSA-9j36-46c5-8qff | >=3.0.0 <8.1.0     | 8.1.0 |

The empty 6.2.0 package is excluded in upstream descriptions. SVGO 4.1.0 and css-select 6 both require ^7.0.0. css-select 7 accepts ^8.0.0 but exceeds SVGO's ^6.0.0 and leaves its direct parser dependency unresolved. Current stable Astro and SVGO provide no supported patched path. A major override would bypass both contracts and could change selector behavior. No override or downgrade.

Do not process untrusted SVG or selector inputs, including in contributed build assets. Malformed selectors could exhaust the build stack or alter serialized CSS. Pages serves prebuilt files with no request-time optimizer. Before 05 and again before 10, and before accepting SVG assets, repeat npm audit --json, npm ls and npm explain, inspect registry ranges and retest a supported update with clean install, representative trusted SVG output comparisons and full validation.

## Phase 02 · typography

Pinned @fontsource-variable/geist and @fontsource-variable/jetbrains-mono at 5.3.1 as development dependencies. Registry metadata identified the [Fontsource font-files repository](https://github.com/fontsource/font-files), no package scripts or dependencies, and SIL OFL 1.1. The packages retain the original LICENSE files for the Geist Project Authors (2024) and JetBrains Mono Project Authors (2020). Keep the copyright and license with redistributed fonts and review reserved name conditions before changes.

Only Latin upright weight-variable WOFF2 files load from local Vite paths. Geist is 29,400 bytes and JetBrains Mono is 40,404 bytes. No external font requests or production font copies. The installation audit still reports five moderate findings from the three existing css-what advisories and no high or critical findings. Continue the SVG restrictions. All lab geometry is internally authored.

## Phase 05 · installed packages

- [GSAP 3.15.1](https://github.com/greensock/gsap) includes ScrollTrigger. [Standard no-charge terms](https://gsap.com/community/standard-license/) cover this website use. Preserve notices and recheck restrictions before changing uses. Reviewed [installation](https://gsap.com/docs/v3/Installation/), timelines, context, matchMedia, [ticker](https://gsap.com/docs/v3/GSAP/gsap.ticker/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).
- [Lenis 1.3.31](https://github.com/darkroomengineering/lenis) is MIT. Checked package types, recommended CSS and implementation. The optional framework peers need no new packages. Distribution notices are in public/motion-licenses.txt. Neither package adds runtime dependencies or requires installation hooks.
- [Lenis GSAP Lab](https://github.com/creativoma/lenis-gsap-lab) still had no license in the root or repository API. Used the integration idea only. Consulted local Emil and Choreograph Markdown and upstream review topics without installing more skills.
- Exact pins and lock reproduced with npm ci --ignore-scripts --no-audit. npm audit --json still reports five moderate, zero high or critical findings and none for the new packages. npm ls and npm explain show Astro 7.5.2 → SVGO 4.1.0 and its css-select 6.0.0 both requiring css-what ^7.0.0. The above fixes require 8.1.0. Latest checked Astro and SVGO still use this tree. Reject the suggested Astro 5 downgrade and incompatible overrides. Continue using trusted, locally authored SVG only.

## Phase 06 · React Bits decision

Reviewed [main at 6d8aba2](https://github.com/DavidHDev/react-bits/tree/6d8aba2fb120c47160fa415418daff032386372a), README, [license](https://github.com/DavidHDev/react-bits/blob/6d8aba2fb120c47160fa415418daff032386372a/LICENSE.md) and individual TypeScript sources. MIT + Commons Clause permits use within this portfolio. Do not redistribute standalone components or tools. David Haz's copyright and full terms accompany the site at /react-bits-license.txt. No separate notices found in the reviewed candidate files. No registry commands, full library, telemetry, external calls or new dependencies. JS/TS and CSS/Tailwind variants exist. Reviewed manual integration from src/ts-default/ with paths below relative to that directory.

| Source                                                | Intended benefit                    | Cost and ownership                                                                                       | Decision                                                                                                                                                                        |
| ----------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Components/SpotlightCard/SpotlightCard.tsx and .css   | Locate the current NetSentinel node | React pointer, scroll and focus listeners require cleanup. Hover alone misses touch.                     | Adapted the isolated CSS light layer only in src/components/react-bits/spotlight.css. Replaced cursor tracking, masks and texture with stage coordinates. No hover requirement. |
| TextAnimations/SplitText/SplitText.tsx                | Emphasize the hero                  | GSAP, ScrollTrigger, SplitText, @gsap/react. Splitting and reverting could disrupt wrapping and reading. | Retain existing accessible GSAP entrance on every device.                                                                                                                       |
| TextAnimations/ScrollReveal/ScrollReveal.tsx and .css | Pace Beyond engineering             | GSAP and ScrollTrigger media contexts duplicate triggers. Dim words impair reading on small screens.     | Static question, existing heading reveal.                                                                                                                                       |
| Animations/AnimatedContent/AnimatedContent.tsx        | Orient section entry                | GSAP context and trigger duplicate existing cleanup and can hide initial content.                        | Existing desktop reveals and static mobile.                                                                                                                                     |
| Animations/Magnet/Magnet.tsx                          | CTA feedback                        | React refs, global pointer listeners and frame scheduling require teardown. No equivalent touch benefit. | Keep hit areas stationary and use CSS arrow feedback.                                                                                                                           |
| TextAnimations/DecryptedText/DecryptedText.tsx        | Signal technical context            | motion/react, observer and timer. Scrambling disrupts speech and mobile reading.                         | Reject.                                                                                                                                                                         |
| TextAnimations/BlurText/BlurText.tsx                  | Emphasize question                  | motion/react and observer add a second engine. Filtering costs paint and reduces clarity.                | Reject.                                                                                                                                                                         |

Every upstream TSX needs React hydration for interaction. An isolated production renderer probe with a trivial text component measured 68,177 transferred bytes and 47 ms to render, before individual component code. That floor plus Phase 05 JS exceeds 100 KiB. No rejected variant was run or shipped (zero requested bytes each). CSS adaptation adds no React runtime. npm audit still reports five moderate findings on the existing build chain, none high or critical.
