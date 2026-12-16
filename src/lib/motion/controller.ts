import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { compose } from "./animation";

gsap.registerPlugin(ScrollTrigger);

export function mount(desktop: boolean, entrance: boolean, fail: () => void) {
  const events = new AbortController();
  const { signal } = events;
  const context = gsap.context(() => {});
  let engine: Lenis | undefined;
  const sync = () => ScrollTrigger.update();
  const tick = (seconds: number) => {
    try {
      engine?.raf(seconds * 1000);
    } catch {
      fail();
    }
  };
  function dispose() {
    events.abort();
    gsap.ticker.remove(tick);
    engine?.off("scroll", sync);
    engine?.destroy();
    engine = undefined;
    context.revert();
    // GSAP can leave an identity matrix on these originally untransformed groups.
    for (const group of document.querySelectorAll(".sculpture .signal")) {
      group.removeAttribute("transform");
      group.removeAttribute("data-svg-origin");
    }
  }
  try {
    context.add(() => compose(desktop, entrance, signal));
    if (desktop) {
      engine = new Lenis({
        autoRaf: false,
        lerp: 0.24,
        syncTouch: false,
        anchors: false,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
      engine.on("scroll", sync);
      gsap.ticker.add(tick);
      // Yield in-flight wheel easing before native focus, history or keyboard navigation.
      const release = () => {
        if (engine?.isScrolling === "smooth")
          engine.scrollTo(window.scrollY, { immediate: true });
      };
      for (const event of ["keydown", "focusin", "popstate", "pointerdown"])
        window.addEventListener(event, release, { capture: true, signal });
    }
    void document.fonts.ready
      .then(() => {
        if (!signal.aborted) ScrollTrigger.refresh();
      })
      .catch(() => {
        if (!signal.aborted) fail();
      });
    return dispose;
  } catch (error) {
    dispose();
    throw error;
  }
}
