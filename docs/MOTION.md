# Motion plan for Phase 05

Prioritize action feedback, then orientation, then optional storytelling. Start visible with native scrolling, keyboard and anchor behavior. Keep this path on script failure and reduced motion. Test touch, focus and back navigation before enabling smoothing.

Scope GSAP timelines to the mounted section. Use matchMedia for viewport and motion preferences. Register ScrollTrigger once and refresh after layout settles. SplitText only for justified headings with an intact accessible name. Revert splits on disposal.

If justified, use one Lenis instance with autoRaf off. Feed its raf milliseconds from one GSAP ticker callback converting seconds by 1000. Forward scroll events to ScrollTrigger.update. Never combine with ScrollSmoother or another frame loop. On navigation, unmount or preference changes detach listeners, ticker and observers, revert contexts and media handlers, kill owned triggers and timelines and destroy Lenis.

Batch reads before writes. Favor transforms and opacity. Profile dropped frames and bundle deltas on constrained phones. Remove costly effects first. Phase 06 islands must share this lifecycle and pass keyboard, interruption and reduced-motion checks.
