# Hybrid Technology Professional · design review

Concept C — From Person to Decision is selected. Retain A and B for comparison. Use original system drawings in the portrait space. Evaluate Geist first on the provisional Obsidian palette.

## Intelligence in Motion

A repeated editorial question connects a person to a system. Start with who is making a decision, follow one constraint through an architectural drawing, then show the evidence that would justify the choice. Preserve that sequence with motion disabled. Use one alignment edge to connect a portrait caption, a project question and a diagram label across successive sections.

Give professional clarity first priority (40%), technical specificity next (35%), experimentation a selective role (15%) and personal context the remaining emphasis (10%). These are judgment prompts. Use Apple as a pacing reference, Linear for precise interaction, Vercel for technical clarity and Swiss typography for hierarchy. Original photography and owner-verified drawings supply the visual material.

Avoid a résumé dump, dashboard panels, gaming or cyberpunk motifs, imitation terminals, generic SaaS features, stock robots, glowing gradients, skill meters and repetitive cards. Prefer one dominant element per passage, open margins and purposeful changes in scale. Use asymmetry only when the reading order survives stacking.

## Provisional color study

| Candidate        | Relative emphasis | Intended job                     |
| ---------------- | ----------------- | -------------------------------- |
| Obsidian #0B0B0D | 60%               | Main field                       |
| Carbon #161619   | 20%               | Secondary surface                |
| Ivory #F2F2EE    | 12%               | Headings and reading text        |
| Silver #A1A1AA   | 5%                | Captions and metadata            |
| Cobalt #668CFF   | 3%                | Links, focus and a selected path |

These proportions express restraint. Calculated sRGB luminance ratios for opaque pairs on Obsidian / Carbon respectively are Ivory 17.52 / 16.09, Silver 7.67 / 7.05 and Cobalt 6.33 / 5.81. Use dark text on Cobalt. Ivory on Cobalt is only 2.77 and Silver on Ivory 2.28. Carbon against Obsidian is 1.09, so use spacing and an explicit contrasting boundary for controls. Underline links and label diagram paths. Aim for 4.5 to 1 for normal text and 3 to 1 for large text and essential interface graphics. Recheck hover, focus, overlays and real crops.

## Type trials for Phase 02

Linked Google Fonts metadata lists OFL variable families with Latin and extended Latin coverage. Self-hosting candidates require the exact release's license and copyright notices. Confirm distribution and reserved-name conditions before subsetting. No fonts were acquired. No Arabic coverage assumed. Confirm language needs and test names, accents, technical symbols, ambiguous digits and fallback glyphs before selection.

| Candidate                                                                                 | Reading and personality hypothesis                                                | Responsive and loading test                                                                   |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [Geist](https://github.com/google/fonts/blob/main/ofl/geist/METADATA.pb)                  | Neutral, precise display and body option. Check long paragraphs for fatigue.      | Start with one upright variable file. Compare small text, dense labels and name wrapping.     |
| [Manrope](https://github.com/google/fonts/blob/main/ofl/manrope/METADATA.pb)              | More geometric display silhouette gives the name character. Check tight joins.    | Test the widest headline on narrow phones. A distinct body family adds a request.             |
| [Inter](https://github.com/google/fonts/blob/main/ofl/inter/METADATA.pb)                  | Practical body option for long methods and tables. Check hierarchy against Geist. | Compare optical sizing at reading sizes and zoom. Avoid loading two equivalent sans families. |
| [JetBrains Mono](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/METADATA.pb) | Use for code and exact labels only. Fixed widths consume line space.              | Compare system monospace first. Wrap long identifiers and defer any optional file.            |

Compare the same real paragraph at QA widths, 200% zoom and cold load. Measure transferred bytes, layout shifts and text visibility with fallback metrics before choosing WOFF2 files. No token values or final fonts are approved.

## Composition gate

Each sketch is a reading-order description. Brackets on one line indicate adjacent regions. All preserve direct work and CV actions.

### A · The portrait interview

```text
[Name and role     ][Tall portrait]
[Work   CV         ][Caption      ]
[Verified relationship line       ]
[Lead case] → [Journey] → [Expertise] → [Beyond] → [Contact]
```

Lead with the face and name, then a short introduction and relationship line. Give the lead case a wide spread and the next two concise entries. Use a formal 4:5 portrait with inward gaze, softer Manrope display and quiet body type. One optional portrait reveal, then stillness. On phones place identity and actions before a shallower crop.

Strongest for relationship building, consulting and networking. A weak portrait undermines the opening and an oversized image can delay the first case. Highest early image cost. Reserve space and test a compact crop. Defer this composition without an exceptional cleared portrait.

### B · The engineering question

```text
[Name / field                         ]
[One large engineering question       ]
[Work   CV] [Evidence link            ]
[Brief credibility line] → [Annotated figure and cases]
[Journey] → [Expertise] → [Beyond / portrait] → [Contact]
```

Name and discipline precede a dominant question. Follow with a compact proof line, one technical figure and a numbered editorial index. Use Geist display, restrained mono labels and an optional secondary portrait late in the page. Reveal one diagram path on request. On phones break the question naturally and provide a text figure key.

Strongest for hiring engineers and researchers, with low portrait dependency and a light text-first load. A vague question can hide fit from a recruiter. Complex figures can overwhelm small screens. Lead with plain language and use a static diagram until requested.

### C · From person to decision — recommended

```text
[Omar Awad / field      ][Compact portrait]
[One supporting thought ][                ]
[Explore work   CV      ][Caption         ]
[Verified context                         ]
[First case question    ][Evidence preview]
[Two shorter cases] → [Journey] → [Expertise] → [Beyond] → [Contact]
```

Set name first, discipline second, then one decision worth examining. Align the first case figure to the portrait edge. Alternate one large case with two text-led entries. Try Geist for both reading and display. A short coordinated entrance can group the introduction, with optional diagram motion later. On mobile keep actions first, shorten the portrait and stack question before figure.

Best fit for mixed recruiting, enterprise and technical readers. It gives a face to the work while exposing a direct route to the method. The two competing images risk crowding and transfer cost. Prioritize the portrait and defer the detailed figure. Use B if portrait rights are unavailable and A if the strongest evidence is the professional narrative.

## Decision test

Compare all three at the same widths with identical approved content and no motion. Ask a recruiter to restate the field within 30 seconds and an engineer to find the first case's limitations. Reject any option that delays the CV, loses focus order or obscures evidence. Owner selected C. No user testing is claimed.

## Phase 02 · local visual review

Run `npm run dev` with pinned Node 24.24.0. Open http://127.0.0.1:4321/design-lab/ and use A, B or C in the review bar. The design lab link jumps to specimens. C is the approved composition. A tests a typographic portrait substitute and B gives a routing question visual priority. The owner approved Concept C, Obsidian and Carbon backgrounds, Ivory and Silver type, Cobalt accents, Geist Variable, JetBrains Mono Variable, the OA. mark, the original sculpture, editorial spacing and grids, buttons and focus treatments. Photography remains open.

Astro injects the route only for dev and evaluates its query on each request. The entry lives outside pages. Production tests reject lab output and keep the root fixture independent. The lab uses static Astro components, native disclosures, a responsive navigation script and no React hydration. Project previews and role entries consume typed CV data. Action renders real links or a disabled button specimen. Text labels replace logos. Future motion can target the diagram and filament groups directly.

Styles are local to the lab. tokens.css maps the five palette values to page, surface, text, action, focus, selection and inverse roles. Added lighter secondary text, visible strong boundaries and a pale focus outline. Use dark lettering on cobalt. typography.css covers ten roles with Geist and JetBrains Mono. lab.css composes the shell and interactive states. The spacing steps run from 4 to 96 CSS pixels at default settings. The content cap is 82rem, editorial measure 64rem and prose 62ch. Four columns become eight at 48rem and twelve at 64rem. Project rows stack below 64rem, and navigation collapses below 48rem.

The static wire drawing trades 156 SVG ellipses for detailed contours without a canvas loop or image transfer. It is decorative. Text notes explain the conceptual diagrams. The two Latin variable fonts use swap and fixed line heights. Check fallback metrics on additional operating systems before reuse. No field performance claims.

Run `npm run test:lab` to generate local evidence in ignored review-artifacts. Production smoke tests use port 4322 so the lab can stay open on 4321.

## Phase 03 production

Use the static header to avoid obscuring anchor targets or reducing mobile reading space. The menu progressively collapses with JavaScript and stays readable without it. The approved hero, sculpture, role rows, diagrams, type and actions now share production styles. Comparison layouts and specimens keep separate lab styles. Four credibility entries balance education and work while avoiding unconfirmed certification and publication claims. The footer offers the two approved profiles, internal links and a return to the header.

## Phase 06 · signature interactions

A single NetSentinel figure pairs the selected node with a numbered explanation. Shared grid cells reserve the longest explanation. Previous, Reset and Next stay fixed while the reader advances. The precise-pointer spotlight follows the selected stage only. Compare with the unlit diagram in /design-lab/. OMAR and PRISM retain native disclosures. No precision claims, extra sculpture movement or word splitting. The menu uses a short interruptible entry with immediate close. Focus outlines remain immediate.
