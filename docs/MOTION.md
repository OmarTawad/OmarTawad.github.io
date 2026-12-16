# Phase 05 · homepage motion

## Ownership and fallback

- src/lib/motion/lifecycle.ts listens for pagehide, pageshow and live media changes. A revision guard invalidates pending imports. Reduced motion skips the optional bundle on initial load. Disabling motion discards the controller and returns native scrolling, static artwork and visible copy. A later opt-in skips the entrance.
- controller.ts registers ScrollTrigger once and owns a GSAP context, abortable events and optional Lenis. Context revert restores local timelines and triggers. Remove remaining SVG marker matrices, detach the ticker and subscription, destroy Lenis and abort handlers on disposal. No global kill or lag-smoothing change. Native media queries let the page skip imports altogether.
- Desktop requires 64rem, hover and a fine pointer. One Lenis uses lerp 0.24, autoRaf off, native nested scrolling and syncTouch off. One GSAP ticker supplies milliseconds and each Lenis scroll updates ScrollTrigger. Keyboard, focus, history and pointer input release pending wheel inertia. Native anchors retain browser focus and history. Touch stays native.
- On the same 500 px wheel input native scrolling was already at 500 at the first sample. Lenis reached 312, 407 and 455 px in the first three roughly 40 ms samples and settled at 500 around sample ten. This short easing keeps most travel near the input. No trackpad hardware observations.

## Choreography

- animation.ts overlaps whole header, location, name, statement, copy and CTA settling movements. About 0.93 s total on desktop. Actions stay available. The original 156 ellipses share a moving layer between a fixed grid and two marker pulses. No idle loop or pointer tracking.
- Desktop headings, feature media and contact settle once. The journey fills one decorative rule using scaleY from the first to last milestone. Recompute on refresh and disclosure changes. No pinning. Smaller or coarse devices use only a short hero settle and compact diagram pulses.
- Native project disclosures restart a paused sequence and rewind on close. NetSentinel traces traffic to features, gate, expert and detection. OMAR follows switch, verification, ledger and an illustrative allow decision. PRISM connects clients, PPO, precision indicators and the round. No implementation evidence confirmed numeric precision modes, so use neutral client identifiers. The diagrams remain conceptual.
- CSS controls reversible feedback without delaying focus. Content never starts hidden. Any Phase 06 island must share scroll ownership, provide static content, avoid competing targets, clean up its own resources and pass the same motion, keyboard and licensing checks.

## Local measurements

Cold Chromium preview at 1440 × 900. Resource Timing transfer sizes include response overhead. Timings vary with host load.

| Metric                                         |         Phase 04 |         Phase 05 |
| ---------------------------------------------- | ---------------: | ---------------: |
| HTML bytes                                     |           11,057 |           11,773 |
| External CSS bytes                             |            3,199 |            3,199 |
| Font bytes                                     |           70,404 |           70,404 |
| External JS bytes                              |                0 |           52,522 |
| Total bytes / requests                         |       84,660 / 4 |      137,898 / 6 |
| DOM ready / load / first contentful paint (ms) |   55 / 180 / 216 |  194 / 233 / 260 |
| Frame median / p95 / max (ms)                  | 16.7 / 16.8 / 83 | 16.7 / 16.8 / 50 |
| Long tasks                                     |        1 × 96 ms |       1 × 148 ms |
| Main-thread task / script (ms)                 |          229 / 8 |         490 / 49 |
| Layout count / duration (ms)                   |           2 / 97 |         75 / 173 |
| Style count / duration (ms)                    |           4 / 29 |         170 / 38 |
| CLS                                            |                0 |                0 |

Both transfer targets pass. No React client request. The samples include startup and two wheel inputs. Extra animation and scrolling increased main-thread work. Separate CDP traces showed summed raster worker time dropping from 2,230 to 1,421 ms after isolating the filament layer. These are cumulative worker durations. At 0, 5 and 10 preference cycles after teardown, listener counts stayed at 53 and collected JS heap measured 2.88, 3.04 and 3.12 MB. This short sample cannot exclude longer-term growth. Real-device and field performance are pending.

## Phase 06 React Bits shortlist

- **SplitText** for a brief case heading only if word-level emphasis clarifies a choice. Risks include duplicated speech, hydration and reflow after font load. Prefer a whole heading.
- **ScrollReveal** for one secondary passage if pacing improves comprehension. Watch for competing triggers, low contrast and scroll dependence. Default to visible paragraphs.
- **BlurText** for an optional short caption only after legibility testing. Filters can be costly on phones. Prefer a still caption.

Select at most one treatment per passage and verify the exact variant's license, dependencies, teardown and touch cost. Exclude magnetic navigation and continuous backgrounds. No implementation is authorized here.
