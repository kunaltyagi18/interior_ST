"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./brand-showcase.module.css";

const brandRows = [
  [
    { name: "Arven", style: "serif" },
    { name: "Tessell House", style: "wide" },
    { name: "Oak & Ember", style: "italic" },
    { name: "Formstead", style: "bold" },
    { name: "Vetra Loom", style: "wide" },
    { name: "Cairn & Clay", style: "serif" },
    { name: "Lune Works", style: "italic" },
    { name: "Grainward", style: "bold" },
  ],
  [
    { name: "Sable Arc", style: "wide" },
    { name: "Fir & Form", style: "serif" },
    { name: "Solmere", style: "bold" },
    { name: "Aster Loom", style: "italic" },
    { name: "Hearthline", style: "bold" },
    { name: "Ochre Field", style: "wide" },
    { name: "Willow & Vale", style: "italic" },
    { name: "Noma Stone", style: "serif" },
  ],
] as const;

export function BrandShowcase() {
  const [paused, setPaused] = useState(false);
  const PlaybackIcon = paused ? Play : Pause;

  return (
    <section id="brands" aria-labelledby="brands-heading" className={styles["section"]}>
      <div className={styles["inner"]}>
        <header className={styles["header"]}>
          <div>
            <h2 id="brands-heading">
              Sample <em>brands</em>
            </h2>
            <p>Fictional names from the worlds of lighting, furniture and finishes.</p>
          </div>
          <button
            type="button"
            className={styles["toggle"]}
            aria-controls="brand-rows"
            onClick={() => setPaused((current) => !current)}
          >
            <PlaybackIcon size={16} aria-hidden="true" />
            {paused ? "Resume" : "Pause"}
          </button>
        </header>
        <div id="brand-rows" className={styles["rows"]} data-paused={paused}>
          {brandRows.map((brands, index) => (
            <div key={brands[0].name} className={styles["row"]} data-reverse={index === 1}>
              <div className={styles["track"]}>
                {[false, true].map((duplicate) => (
                  <ul
                    key={String(duplicate)}
                    className={styles["group"]}
                    aria-hidden={duplicate || undefined}
                  >
                    {brands.map(({ name, style }) => (
                      <li key={name} className={styles["tile"]} data-wordmark={style}>
                        {name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
