# Motion plan for Phase 05

Prioritize action feedback, then orientation, then optional storytelling. Start visible with native scrolling, keyboard and anchor behavior. Keep this path on script failure and reduced motion. Test touch, focus and back navigation before enabling smoothing.

Scope GSAP timelines to the mounted section. Use matchMedia for viewport and motion preferences. Register ScrollTrigger once and refresh after layout settles. SplitText only for justified headings with an intact accessible name. Revert splits on disposal.

If justified, use one Lenis instance with autoRaf off. Feed its raf milliseconds from one GSAP ticker callback converting seconds by 1000. Forward scroll events to ScrollTrigger.update. Never combine with ScrollSmoother or another frame loop. On navigation, unmount or preference changes detach listeners, ticker and observers, revert contexts and media handlers, kill owned triggers and timelines and destroy Lenis.

Batch reads before writes. Favor transforms and opacity. Profile dropped frames and bundle deltas on constrained phones. Remove costly effects first. Phase 06 islands must share this lifecycle and pass keyboard, interruption and reduced-motion checks.

## Phase 01 storyboard · proposals only

Motion should explain a relationship or confirm an action. Start with the simpler alternative. The costs below are estimates to profile in Phase 05. Every link, especially the CV, must be active immediately.

| Passage                  | Information and reason                             | Proposed behavior                                                       | Mobile                                   | Reduced motion                 | Expected cost                                   | Simpler alternative              |
| ------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------- | ------------------------------ | ----------------------------------------------- | -------------------------------- |
| Hero                     | Connect the name to the portrait in one glance     | One coordinated type and portrait settling gesture with static actions  | Omit translation and text splitting      | Finished frame immediately     | Low composite work, possible image paint delay  | Shared baseline and crop         |
| Credibility              | Relationship labels need immediate inspection      | No animation                                                            | Stacked text                             | Same                           | None added                                      | Plain list                       |
| Work                     | Associate a case question with its visual evidence | Short image reveal once, link indicates focus immediately               | Static thumbnail and tap link            | No reveal                      | Medium masking and decode cost                  | Persistent caption and underline |
| Architecture within work | Explain which boundary data crosses next           | Reader advances one highlighted path at a time, with reset and text key | Use numbered steps below static overview | Instant step changes with text | Medium to high for many paths                   | Numbered figure and ordered list |
| Journey                  | Relate a milestone to the adjacent date            | Extend a decorative progress rule as already visible entries enter view | Remove the rule                          | Static dates                   | Low if one transform, higher with many triggers | Date column                      |
| Expertise                | Indicate where proof can be reached                | Immediate focus underline, optional hover change                        | Permanent underline                      | Same                           | Negligible                                      | Standard links                   |
| Beyond                   | Keep attention on a real contribution              | Still photograph with caption                                           | Text first                               | Same                           | Image decode only                               | Text passage                     |
| Contact                  | Confirm the selected destination                   | Brief pointer underline change and immediate focus outline              | Static tap affordance                    | Fixed underline                | Low                                             | Native links                     |

No scroll interception, forced loading sequence, endless decoration, cursor chasing or animation-dependent access. Keep keyboard actions immediate. Interrupt and reverse pointer transitions safely. On preference changes or failed setup restore visible content and native anchors.

## Resource decisions

The session catalog did not expose emil-design-eng or choreograph. Direct reading of their reviewed project Markdown informed the single grouped entrance, nonblocking timing and immediate keyboard response. No runtime activation is claimed. [Taste guidance](TASTE_REFERENCE.md) informs shared edges, authentic media and removal of decorative effects. Follow [the external review](THIRD_PARTY.md) for licensing. The scroll lab informs ownership only. No source reuse.

Phase 05 may use scoped GSAP timelines for coordination and ScrollTrigger for the single journey rule. Adopt Lenis only after a native comparison. Avoid splitting the main heading unless accessible reading and first paint are preserved.

### Phase 06 React Bits shortlist

- **SplitText** for a brief case heading only if word-level emphasis clarifies a choice. Risks include duplicated speech, hydration and reflow after font load. Prefer a whole heading.
- **ScrollReveal** for one secondary passage if pacing improves comprehension. Watch for competing triggers, low contrast and scroll dependence. Default to visible paragraphs.
- **BlurText** for an optional short caption only after legibility testing. Filters can be costly on phones. Prefer a still caption.

Select at most one treatment per passage and verify the exact variant's license, dependencies, teardown and touch cost. Exclude magnetic navigation and continuous backgrounds. No implementation is authorized here.
