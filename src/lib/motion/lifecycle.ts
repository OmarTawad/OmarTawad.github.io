// Astro uses full document navigation. Keep BFCache restores idempotent.
const preference = matchMedia("(prefers-reduced-motion: no-preference)");
const desktop = matchMedia(
  "(min-width: 64rem) and (hover:hover) and (pointer:fine)",
);
let dispose: (() => void) | undefined;
let revision = 0;
let active = false;
let first = true;

function reset() {
  revision++;
  dispose?.();
  dispose = undefined;
}

async function update() {
  reset();
  const token = revision;
  const entrance = first && !location.hash && scrollY === 0;
  first = false;
  if (!active || !preference.matches) return;
  try {
    const { mount } = await import("./controller");
    if (token !== revision) return;
    dispose = mount(desktop.matches, entrance && scrollY === 0, reset);
  } catch (error) {
    if (token === revision) reset();
    console.warn("Motion unavailable", error);
  }
}
function start() {
  if (active) return;
  active = true;
  preference.addEventListener("change", update);
  desktop.addEventListener("change", update);
  void update();
}
function stop() {
  active = false;
  preference.removeEventListener("change", update);
  desktop.removeEventListener("change", update);
  reset();
}
window.addEventListener("pagehide", stop);
window.addEventListener("pageshow", start);
start();
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    stop();
    window.removeEventListener("pagehide", stop);
    window.removeEventListener("pageshow", start);
  });
