import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ease = "power2.out";

export function compose(
  desktop: boolean,
  entrance: boolean,
  signal: AbortSignal,
) {
  if (entrance) {
    const hero = gsap.timeline({
      defaults: { ease, duration: desktop ? 0.48 : 0.34 },
    });
    hero
      .from("#top nav", { opacity: 0.86 }, 0)
      .from(
        ".location,.intro h1,.statement,.intro .lead,.intro .actions",
        {
          opacity: 0.78,
          y: desktop ? 12 : 4,
          stagger: desktop ? 0.062 : 0.035,
        },
        0.02,
      )
      .from(".sculpture", { opacity: 0.72, duration: 0.48 }, 0.12);
    if (desktop) {
      hero
        .from(
          ".filaments",
          {
            rotation: -7,
            scaleX: 0.92,
            scaleY: 1.035,
            transformOrigin: "48.44% 49.49%",
            force3D: true,
            duration: 0.81,
            ease: "power3.out",
          },
          0.12,
        )
        .from(
          ".signal",
          {
            scale: 1.75,
            transformOrigin: "50% 50%",
            stagger: 0.46,
            duration: 0.32,
          },
          0.14,
        );
    }
  }
  if (desktop) {
    for (const target of document.querySelectorAll(
      ".section-heading,.showcase>.project .media,.closing",
    )) {
      gsap.from(target, {
        scrollTrigger: { trigger: target, start: "top 94%", once: true },
        y: 14,
        opacity: 0.82,
        duration: 0.44,
        ease,
      });
    }
    const rule = document.querySelector<HTMLElement>(".progress-rule")!;
    const list = rule.closest("ol")!;
    gsap.to(rule, {
      scaleY: () =>
        list.lastElementChild!.getBoundingClientRect().top -
        list.getBoundingClientRect().top,
      ease: "none",
      scrollTrigger: {
        trigger: list,
        start: "top 75%",
        end: "bottom 55%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }
  const highlight = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim();
  for (const article of document.querySelectorAll(".project")) {
    const details = article.querySelector("details")!;
    const sequence = gsap.timeline({ paused: true });
    // A short pulse returns each conceptual node to its original stroke.
    for (const node of article.querySelectorAll<SVGElement>("[data-step]")) {
      const at = (Number(node.dataset.step) - 1) * (desktop ? 0.245 : 0.17);
      sequence.to(
        node,
        {
          stroke: highlight,
          strokeWidth: desktop ? 5 : 4,
          duration: desktop ? 0.22 : 0.16,
          ease: "sine.inOut",
          repeat: 1,
          yoyo: true,
        },
        at,
      );
    }
    const figure = article.querySelector("figure")!;
    const readout = article.querySelector(".readout");
    if (readout) {
      const settle = gsap.from(readout, {
        paused: true,
        immediateRender: false,
        duration: 0.2,
        y: desktop ? 4 : 0,
        opacity: 0.9,
        ease,
      });
      figure.addEventListener(
        "stagechange",
        () => {
          sequence.pause(0);
          settle.restart();
        },
        { signal },
      );
    }
    details.addEventListener(
      "toggle",
      () => {
        if (details.open) sequence.restart();
        else sequence.pause(0);
        ScrollTrigger.refresh();
      },
      { signal },
    );
  }
}
