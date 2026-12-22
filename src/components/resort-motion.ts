import "lenis/dist/lenis.css";

const headingSelector = ".resort-page-hero h1, section:not([data-design-story]) h2, #gallery h3";
const imageSelector = [
  "[data-scroll-image] > :is(img, .resort-floor-plan-frame)",
  "figure[data-scroll-image] img",
  ".resort-client-project-render",
  "#enquiry figure img",
  "section article figure > img",
  ".resort-insight-cover img",
  ".resort-article img:not([width])",
].join(", ");
const itemSelector = "[data-reveal-item]";
const copySelector = [
  "section h2 + p",
  ".resort-about-description",
  itemSelector,
  ".resort-client-story ul > li",
  ".resort-approvals-company > div",
  "#enquiry form",
  "section article",
  "[data-scroll-card]:not(th)",
  ".resort-article > :is(p, blockquote)",
].join(", ");

function observeReveals(content: HTMLElement) {
  if (!("IntersectionObserver" in window)) return;

  const home = content.closest(".resort-home") !== null;
  const labelSelector = home ? "section :is([data-reveal-label], .eyebrow)" : "";
  const paragraphSelector = home ? "section :is(h2, #gallery h3) + p" : "";
  const actionsSelector = home ? "[data-reveal-actions]" : "";
  const scrollText =
    home &&
    CSS.supports("animation-timeline: view()") &&
    CSS.supports("animation-range: cover 0% cover 50%");
  if (scrollText) content.dataset["scrollText"] = "";

  const pending = new Set<HTMLElement>();
  const playing = new Set<HTMLElement>();

  function finish(element: HTMLElement) {
    pending.delete(element);
    playing.delete(element);
    observer.unobserve(element);
    delete element.dataset["resortReveal"];
    delete element.dataset["resortRevealKind"];
    element.style.removeProperty("--resort-reveal-delay");
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        const element = target as HTMLElement;
        if (!isIntersecting) {
          if (playing.has(element)) finish(element);
          continue;
        }
        if (!pending.delete(element)) continue;
        playing.add(element);
        element.dataset["resortReveal"] = "entering";
      }
    },
    { rootMargin: "-72px 0px -6% 0px" },
  );

  // Measure before adding reveal styles so setup does not interleave layout reads and writes.
  const targets = [
    ...content.querySelectorAll<HTMLElement>(
      [
        headingSelector,
        imageSelector,
        copySelector,
        labelSelector,
        paragraphSelector,
        actionsSelector,
      ]
        .filter(Boolean)
        .join(", "),
    ),
  ]
    .filter(
      (element) => !element.matches(copySelector) || !element.parentElement?.closest(copySelector),
    )
    .map((element) => ({ element, bounds: element.getBoundingClientRect() }))
    .filter(({ bounds }) => bounds.height > 0 && bounds.bottom > 0);
  const rows = new WeakMap<Element, { top: number; index: number }>();

  for (const { element, bounds } of targets) {
    let kind = element.matches(imageSelector)
      ? "image"
      : element.matches(headingSelector)
        ? "heading"
        : "copy";
    if (home && element.matches(labelSelector)) kind = "label";
    if (home && element.matches(paragraphSelector)) kind = "paragraph";
    if (home && element.matches(actionsSelector)) kind = "actions";
    // Scroll timelines own the primary copy. Leave the timed reveal on
    // photos, cards and browsers that lack support for scroll timelines.
    if (scrollText && (element.matches(itemSelector) || (kind !== "image" && kind !== "copy"))) {
      continue;
    }
    let delay =
      ({ label: 0.08, paragraph: 0.2, actions: 0.25, copy: 0.1 } as Record<string, number>)[kind] ??
      0;
    const parent = element.parentElement;
    if (kind === "copy" && parent) {
      const previous = rows.get(parent);
      const index = previous && Math.abs(previous.top - bounds.top) < 12 ? previous.index + 1 : 0;
      rows.set(parent, { top: bounds.top, index });
      delay += Math.min(index, 3) * 0.1;
    }
    element.style.setProperty("--resort-reveal-delay", delay + "s");
    element.dataset["resortRevealKind"] = kind;
    element.dataset["resortReveal"] = "pending";
    pending.add(element);
    observer.observe(element);
  }

  function finishAnimation(event: AnimationEvent) {
    if (event.target instanceof HTMLElement && playing.has(event.target)) finish(event.target);
  }

  function revealFocusedContent(event: FocusEvent) {
    const focused = event.target;
    if (!(focused instanceof HTMLElement)) return;
    for (const element of [...pending, ...playing]) {
      if (element.contains(focused) || focused.contains(element)) finish(element);
    }
  }

  content.addEventListener("animationend", finishAnimation);
  content.addEventListener("focusin", revealFocusedContent);
  return () => {
    observer.disconnect();
    delete content.dataset["scrollText"];
    content.removeEventListener("animationend", finishAnimation);
    content.removeEventListener("focusin", revealFocusedContent);
    for (const element of [...pending, ...playing]) finish(element);
  };
}

function setupWheelScroll() {
  let disposed = false;
  let teardown: (() => void) | undefined;

  // Touch devices use native scrolling. On desktop the animation loop runs only during wheel scrolling.
  void import("lenis")
    .then(({ default: Lenis }) => {
      if (disposed) return;
      const lenis = new Lenis({ lerp: 0.16, autoRaf: false, stopInertiaOnNavigate: true });
      let frame = 0;

      function tick(time: number) {
        frame = 0;
        lenis.raf(time);
        if (lenis.isScrolling === "smooth") frame = requestAnimationFrame(tick);
      }

      const unsubscribe = lenis.on("virtual-scroll", ({ event }) => {
        if (event.type !== "wheel" || event.ctrlKey || frame) return;
        lenis.time = performance.now();
        frame = requestAnimationFrame(tick);
      });

      teardown = () => {
        unsubscribe();
        cancelAnimationFrame(frame);
        lenis.destroy();
      };
    })
    .catch(() => {
      // The browser keeps its native scrolling if the optional module cannot load.
    });

  return () => {
    disposed = true;
    teardown?.();
  };
}

export function setupResortMotion(content: HTMLElement) {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const desktop = window.matchMedia("(min-width: 900px) and (pointer: fine)");
  let stopReveals: (() => void) | undefined;
  let stopWheel: (() => void) | undefined;

  function updateWheel() {
    stopWheel?.();
    stopWheel = motion.matches && desktop.matches ? setupWheelScroll() : undefined;
  }

  function updateMotion() {
    stopReveals?.();
    stopReveals = motion.matches ? observeReveals(content) : undefined;
    updateWheel();
  }

  updateMotion();
  motion.addEventListener("change", updateMotion);
  desktop.addEventListener("change", updateWheel);
  return () => {
    motion.removeEventListener("change", updateMotion);
    desktop.removeEventListener("change", updateWheel);
    stopReveals?.();
    stopWheel?.();
  };
}
