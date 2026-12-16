# Quality gates

Reinstall from the lock with lifecycle scripts disabled. Run validate as described in README. Unit tests protect static routing. Add schema and utility tests with new behavior. Browser tests exercise the production preview, compiled styles, status, errors, network, overflow, disabled scripting and Axe. Automated checks cover only part of accessibility.

At 360, 390, 768, 1024, 1440 and 1920 px compare screenshots with approved references. Test long text, touch, focus order, visible focus, keyboard, zoom, screen reader, reduced motion and no scripts. Before release repeat on real phones and in Firefox, Chromium and WebKit. Reproduce each regression with a test before fixing it.

## Production goals only

- Lighthouse desktop performance ≥95, mobile ≥90, accessibility ≥95 and SEO 100. Repeat cold runs and record device and throttling.
- Assess field p75 separately when available. LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms. Lab runs cannot establish field results.
- Zero TypeScript, build and unhandled browser errors, broken internal links, critical Axe findings, exposed credentials and mandatory hosting costs. Aim for zero serious violations and document exceptions.

## Acceptance and release

For each phase record scope, commands, counts, risks, deviations and screenshots where relevant in PROGRESS. Review changes against ROADMAP and obtain owner approval before advancing.

- [ ] Repeat clean validation and browser matrix on release candidate.
- [ ] Check rendered titles, descriptions, canonical URLs, headings, sitemap, robots, links and direct reloads.
- [ ] Complete manual accessibility, visual and performance reviews.
- [ ] Review dependency advisories, asset licenses, claims, generated files, secrets and workflow permissions.
- [ ] Confirm authorized main revision, rollback artifact and launch approval. Verify HTTPS, routes and assets after Phase 11 publication.

## Phase 05 · browser evidence

Run npm run validate and npm run test:lab on the pinned runtime. tests/e2e/motion.spec.ts adds Chromium checks at the six widths above. The two narrowest emulate touch. Inspect the page with dynamic reduced motion, disrupted optional imports, keyboard navigation, rapid disclosure toggles and repeated page events. CDP counts non-passive wheel handlers. Axe covers motion at 390 and 1440 in addition to the reduced-motion matrix.

Capture cold Resource Timing after the dynamic import settles and profile a 500 px wheel input followed by 750 px on the local production preview. Record browser video separately from timing. Inspect sampled frames in ignored review-artifacts/motion. Repeat on physical touch hardware and trackpads before release.

## Phase 06 · walkthrough evidence

Run validate and test:lab. signature.spec.ts checks all six widths, keyboard focus, constant readout height and scroll position, reduced motion, touch, repeated menu use, Axe and the script-free list. Motion tests cover a failed controller request. The lab compares the original and highlighted diagram. Review ignored review-artifacts/signature-interactions for WebM, PNG and sampled frames. Desktop 1440 × 900 and emulated touch 390 × 844. Chromium hardware coverage is pending.
