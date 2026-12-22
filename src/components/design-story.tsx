"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { demoImage } from "@/lib/resort-site";
import styles from "./design-story.module.css";

const stages = [
  {
    label: "Sketch",
    description:
      "It starts with a drawing. The early sketches set out the balconies, the entrance and the path through the garden.",
    image: demoImage("mivan-construction-sketch"),
    alt: "Architectural sketch showing the residence entrance and balconies",
  },
  {
    label: "Stone",
    description:
      "Pale stone meets glazed tile in the kitchen. Warm light catches the brushed brass tap and the grain of the oak.",
    image: demoImage("design-stone-dusk"),
    alt: "Brushed brass tap above a stone kitchen countertop and glazed cream tiles",
  },
  {
    label: "Joinery",
    description:
      "Full-height oak joinery gives the bedroom space for hanging clothes, folded linen and the things you reach for every day.",
    image: demoImage("design-joinery-dusk"),
    alt: "Built-in oak bedroom wardrobe with open shelves and pull-out drawers",
  },
  {
    label: "Light",
    description:
      "As daylight fades, a low lamp picks up the grain of the timber and leaves the seating area softly lit.",
    image: demoImage("interior-at-dusk"),
    alt: "Warmly lit living room with a burgundy armchair at dusk",
  },
];

export function DesignStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeIndex = useRef(0);
  const [index, setIndex] = useState(0);

  function selectStage(next: number) {
    if (activeIndex.current === next) return;
    activeIndex.current = next;
    setIndex(next);
  }

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    let frame = 0;
    function update() {
      frame = 0;
      if (!section || !stage) return;
      const travel = section.offsetHeight - stage.offsetHeight;
      if (travel <= 0) return;
      const pinTop = parseFloat(getComputedStyle(stage).top);
      const distance = pinTop - section.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, distance / travel));
      const position = progress * stages.length;
      // Keep the wipe tied to scroll distance so it can pause or reverse mid-frame.
      stage.style.setProperty("--story-position", String(position));
      selectStage(Math.min(stages.length - 1, Math.floor(position)));
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    section.setAttribute("data-scroll-ready", "");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      section.removeAttribute("data-scroll-ready");
    };
  }, []);

  function goToStage(next: number) {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const travel = section.offsetHeight - stage.offsetHeight;
    if (travel <= 0) {
      selectStage(next);
      return;
    }
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const pinTop = parseFloat(getComputedStyle(stage).top);
    const stageCenter = (next + 0.5) / stages.length;
    window.scrollTo({ top: sectionTop - pinTop + travel * stageCenter, behavior: "smooth" });
  }

  return (
    <section
      id="design-story"
      aria-labelledby="design-story-heading"
      ref={sectionRef}
      className={styles["story"]}
      data-design-story
    >
      <div ref={stageRef} className={styles["sticky"]}>
        <div className={styles["layout"]}>
          <div className={styles["heading"]}>
            <p className={styles["eyebrow"]}>From sketch to finish</p>
            <h2 id="design-story-heading" className={styles["title"]}>
              Four stages <em>in the making.</em>
            </h2>
          </div>
          <div className={styles["visuals"]}>
            {stages.map((stage, step) => (
              <img
                key={stage.label}
                className={styles["image"]}
                src={stage.image}
                alt={stage.alt}
                loading="lazy"
                decoding="async"
                data-active={step === index}
                aria-hidden={step !== index}
                style={{ "--stage-index": step } as CSSProperties}
              />
            ))}
          </div>
          <div className={styles["details"]}>
            <nav aria-label="Design stages" className={styles["steps"]}>
              {stages.map(({ label }, step) => (
                <button
                  key={label}
                  type="button"
                  aria-current={step === index ? "step" : undefined}
                  onClick={() => goToStage(step)}
                >
                  <span aria-hidden="true">{String(step + 1).padStart(2, "0")}</span>
                  {label}
                </button>
              ))}
            </nav>
            <div className={styles["descriptions"]}>
              {stages.map(({ label, description }, step) => (
                <div
                  key={label}
                  className={styles["description"]}
                  data-active={step === index}
                  aria-hidden={step !== index}
                  style={{ "--stage-index": step } as CSSProperties}
                >
                  <span className={styles["number"]} aria-hidden="true">
                    {String(step + 1).padStart(2, "0")}
                  </span>
                  <h3>{label}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles["progress"]} aria-hidden="true">
          <span />
        </div>
      </div>
      <div className={styles["runway"]} aria-hidden="true" />
    </section>
  );
}
