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

## Phase 06 · controlled interactions

The stage highlight and polite text update immediately. The existing GSAP context rewinds a running diagram sequence and settles the readout over 200 ms. Reduced motion retains the controls without the tween. The isolated accent is limited to hover-capable fine pointers with motion enabled. Keep the original whole-element hero, one-shot sculpture and static editorial question. Additional pointer geometry would repeat the raster work measured above.

Cold preview comparison at 1440 × 900. Phase 05 reproduced 137,898 bytes in six requests. Phase 06 transferred 139,992 in seven (11,369 HTML, 5,625 CSS, 70,404 fonts, 52,594 external JS). Astro emitted a separate page stylesheet. No React client requested. Both samples showed median/p95 frame intervals of 16.7/16.8 ms, zero CLS and the 500 px wheel input reaching 500 at sample ten. Frame statistics are local.

Startup long tasks varied from the previous 148 ms to 180 ms on the repeat and 97 ms on the new build. In separate traces, initial layout occupied 123–168 ms in Phase 05 and 39–57 ms in Phase 06. Layout also took 115 and 102 ms respectively with JS disabled. No single module evaluation dominated. Suppressing the filament layer or balanced wrapping gave overlapping timings. No causal speedup established. Keep one optional controller import. No additional hydration or deferred network fan-out.

Across 100 cycles of disclosure, stage, preference and simulated page events, forced-GC samples at 0/25/50/75/100 measured 2.81/3.45/3.61/3.63/3.48 MB. Counts held at 75 listeners, 748 CDP nodes and 549 document elements. A local response probe counted three paused timelines, zero active timelines at sampling, eight ScrollTriggers, one wheel owner and two ticker callbacks including GSAP's own. Reduced motion left zero scoped timelines, triggers and wheel owners, and the core ticker callback only. Fifty additional mobile menu and hash cycles retained native scrolling. Actual cross-page navigation reloaded in the instrumented session. Synthetic persisted events check handlers only. Short-term heap variation cannot establish leak freedom.

Fifty synchronous stage activations measured 0.2–0.3 ms median handler time and 0.4 ms p95 with no observed long tasks. These timings exclude presentation latency. Chromium CDP reported BackForwardCacheDisabledForDelegate and BrowsingInstanceNotSwapped. A separate installed Chrome run with the Playwright cache-disabling flag removed confirmed 50/50 real persisted pageshow events after navigating to Experience and back, each with Lenis restored.
