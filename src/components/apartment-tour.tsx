"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  ChefHat,
  Fence,
  House,
  Pause,
  Play,
  Sofa,
  Trees,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { brand, demoAsset, demoImage, demoImageSet, localDemoAsset } from "@/lib/resort-site";
import styles from "./apartment-tour.module.css";

// Coordinates are percentages of the uncropped apartment render.
const rooms = [
  {
    label: "Living",
    title: "Living room",
    icon: Sofa,
    photo: "living",
    detail: "15′ × 11′ with open kitchen",
    x: 54,
    y: 55,
    area: "13% 64%, 34% 41%, 44% 41%, 43% 28%, 71% 38%, 59% 65%, 58% 84%",
  },
  {
    label: "Kitchen",
    title: "Kitchen",
    icon: ChefHat,
    photo: "kitchen",
    detail: "Premium stone countertop",
    x: 27,
    y: 40,
    area: "10% 44%, 29% 17%, 35% 23%, 36% 38%, 34% 41%, 13% 64%",
  },
  {
    label: "Bath",
    title: "Bathroom",
    icon: Bath,
    photo: "bath",
    detail: "5′ × 7′ with a glass shower enclosure",
    x: 43,
    y: 15,
    area: "29% 17%, 37.5% 4%, 55% 11%, 43% 28%, 44% 41%, 36% 38%, 35% 23%",
  },
  {
    label: "Bedroom",
    title: "Bedroom",
    icon: BedDouble,
    photo: "bedroom",
    detail: "11′ × 11′ with private balcony",
    x: 65,
    y: 30,
    area: "43% 28%, 55% 11%, 79% 19%, 71% 38%",
  },
  {
    label: "Balcony",
    title: "Balcony",
    icon: Fence,
    photo: "balcony",
    detail: "5′ wide, just off the bedroom",
    x: 78,
    y: 46,
    area: "79% 19%, 89% 22%, 87% 41%, 71% 91%, 58% 84%, 59% 65%, 71% 38%",
  },
];

const stops = [{ label: "Overview", icon: House }, ...rooms];
const route = [{ x: 41, y: 74 }, ...rooms];

const tourHighlights = [
  [House, "620 sq. ft.", "Sample 1 BHK"],
  [BedDouble, "960 sq. ft.", "Sample 2 BHK"],
  [Sofa, "Five spaces", "Interactive apartment tour"],
  [Fence, "Private balcony", "Sample 1 BHK layout"],
  [ChefHat, "Stone worktop", "Sample kitchen finish"],
  [Trees, "Shared courtyard", "Garden paths and seating"],
] as const;

function TourHighlights() {
  const [paused, setPaused] = useState(false);
  const PlaybackIcon = paused ? Play : Pause;

  return (
    <div className={styles["highlights"]} onKeyDown={(event) => event.stopPropagation()}>
      <div
        id="tour-highlights"
        role="region"
        aria-label="Apartment highlights"
        className={styles["highlightViewport"]}
        tabIndex={0}
      >
        <div className={styles["highlightTrack"]} data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              className={styles["highlightGroup"]}
              aria-hidden={duplicate || undefined}
            >
              {tourHighlights.map(([Icon, title, description]) => (
                <li key={title} className={styles["highlightItem"]}>
                  <Icon size={18} aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{description}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-controls="tour-highlights"
        className={styles["highlightToggle"]}
        onClick={() => setPaused((current) => !current)}
      >
        <PlaybackIcon size={15} aria-hidden="true" />
        {paused ? "Resume" : "Pause"}
      </button>
    </div>
  );
}

export function ApartmentTour() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const room = rooms[index - 1];
  const [highlight, setHighlight] = useState(rooms[1]);

  const video = useRef<HTMLVideoElement>(null);
  const motion = useRef<{ visit: (stop: number) => void; pan: (value: number) => void } | null>(
    null,
  );
  const [animated, setAnimated] = useState(false);
  const look = useRef(0);
  const dragStart = useRef(0);
  const panHandlers = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      event.currentTarget.setPointerCapture(event.pointerId);
      dragStart.current = look.current + (event.clientX / event.currentTarget.clientWidth) * 2;
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
      const offset = dragStart.current - (event.clientX / event.currentTarget.clientWidth) * 2;
      motion.current?.pan(Math.max(-1, Math.min(1, offset)));
    },
  };

  useEffect(() => {
    const section = track.current;
    const frame = stage.current;
    const film = video.current;
    if (!section || !frame || !film) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const portrait = window.matchMedia("(orientation: portrait)");
    let ready = false;
    let allowPlayback = true;
    let position = 0;
    let target = 0;
    let writtenY = -1;
    let raf = 0;
    let lastTime = 0;
    let lastWheelAt = -Infinity;
    let passWheel = false;
    let swipe: { x: number; y: number; handled: boolean } | null = null;
    let pendingStop: number | null = null;
    let filmFile: string | null = null;
    let filmWait: ReturnType<typeof setTimeout> | undefined;
    let jump: { from: number; start: number; duration: number } | null = null;

    // Leave a little room to see the balcony before the page moves on.
    const stride = () => (section.offsetHeight - frame.offsetHeight) / (rooms.length + 0.45);
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const pan = (value: number) => {
      look.current = value;
      frame.style.setProperty("--pan", (value + 1) * 50 + "%");
    };

    // The original Three.js film has five equal camera moves at 24 fps.
    // Play consecutive frames natively on forward travel. Seek only on
    // reversal, lag or a stop, keeping the last requested frame while busy.
    const fps = 24;
    const filmTime = () => {
      const last = Math.round(film.duration * fps) - 1;
      return (Math.round((position * last) / rooms.length) + 0.5) / fps;
    };
    const seek = () => {
      if (!ready || !film.paused || film.seeking) return;
      const seconds = filmTime();
      if (Math.floor(film.currentTime * fps) !== Math.floor(seconds * fps))
        film.currentTime = seconds;
    };
    const follow = (speed: number) => {
      const drift = filmTime() - film.currentTime;
      if (allowPlayback && speed >= 0.32 && speed < 4 && Math.abs(drift) < 0.19) {
        const rate = Math.max(0.25, Math.min(4, speed + drift * 5));
        if (Math.abs(film.playbackRate - rate) > 0.055) film.playbackRate = rate;
        if (film.paused) {
          void film.play().catch((error: DOMException) => {
            if (error.name === "AbortError") return;
            allowPlayback = false;
            seek();
          });
        }
      } else {
        if (!film.paused) film.pause();
        seek();
      }
    };

    const update = (speed = 0) => {
      const nearest = Math.max(1, Math.round(position));
      const inside = ready ? position > 0.02 : Math.round(position) > 0;
      setIndex(inside ? nearest : 0);
      if (!ready) return;
      const leg = Math.min(Math.floor(position), rooms.length - 1);
      const from = route[leg]!;
      const to = route[leg + 1]!;
      const fraction = position - leg;
      frame.style.setProperty("--map-x", from.x + (to.x - from.x) * fraction + "%");
      frame.style.setProperty("--map-y", from.y + (to.y - from.y) * fraction + "%");
      frame.style.setProperty("--entrance", String(clamp(position / 0.11)));
      frame.style.setProperty("--caption", String(clamp((0.5 - Math.abs(position - nearest)) * 5)));
      frame.style.setProperty("--arrival", String(clamp((position - 0.52) * 3)));
      follow(speed);
    };

    // Keep the native scrollbar in step with camera moves. A
    // trackpad, touch scroll or scrollbar drag can take over at any point.
    const writePosition = () => {
      const top =
        window.scrollY +
        section.getBoundingClientRect().top -
        parseFloat(getComputedStyle(frame).top);
      window.scrollTo({ top: top + stride() * position, behavior: "instant" });
      writtenY = window.scrollY;
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.max(0, Math.min(60, now - lastTime));
      lastTime = now;
      const previous = position;
      const driving = !!jump;
      if (jump) {
        const t = clamp((now - jump.start) / jump.duration);
        position = jump.from + (target - jump.from) * t * t * (3 - 2 * t);
        if (t >= 1) {
          position = target;
          jump = null;
        }
      } else {
        const delta = target - position;
        const step = Math.min(Math.abs(delta) * (1 - Math.exp(-dt / 150)), dt / 930);
        position += Math.sign(delta) * step;
        if (Math.abs(position - target) < 0.0005) position = target;
      }
      if (look.current) {
        const offset = look.current * Math.exp(-dt / 95);
        pan(Math.abs(offset) < 0.001 ? 0 : offset);
      }
      if (driving) writePosition();
      const moving = position !== target || jump;
      const secondsPerRoom = (film.duration - 1 / fps) / rooms.length;
      update(moving && dt ? ((position - previous) * secondsPerRoom * 1000) / dt : 0);
      if (moving) raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const selectFilm = () => {
      if (!compact.matches) return "haven-walk.mp4";
      return portrait.matches ? "haven-walk-portrait.mp4" : "haven-walk-mobile.mp4";
    };

    const loadFilm = () => {
      if (!reduced.matches && !film.hasAttribute("src")) {
        filmFile = selectFilm();
        film.src = demoAsset(filmFile);
      }
    };

    const clearFilmWait = () => {
      clearTimeout(filmWait);
      filmWait = undefined;
      pendingStop = null;
    };

    const isPinned = () => {
      const bounds = section.getBoundingClientRect();
      return (
        bounds.bottom >= frame.offsetHeight - 1 &&
        bounds.top <= frame.getBoundingClientRect().top + 1
      );
    };

    const adjacentStop = (direction: number) => {
      const next = Math.round(target) + direction;
      return next >= 0 && next <= rooms.length ? next : null;
    };

    const sync = () => {
      const bounds = section.getBoundingClientRect();
      section.toggleAttribute("data-pinned", bounds.bottom > frame.offsetHeight - 1);
      if (window.scrollY === writtenY) return;
      writtenY = -1;
      clearFilmWait();
      const distance = frame.getBoundingClientRect().top - bounds.top;
      const offset = Math.min(rooms.length, Math.max(0, distance / stride()));
      if (offset > 0 && offset < rooms.length) loadFilm();
      const next = offset < 0.002 ? 0 : offset > rooms.length - 0.002 ? rooms.length : offset;
      jump = null;
      target = next;
      if (!ready || bounds.bottom <= 0) {
        position = target;
        update();
      } else {
        schedule();
      }
    };

    const moveTo = (stop: number) => {
      clearFilmWait();
      if (stop > 0) loadFilm();
      if (stop === position && stop === target && isPinned()) return;
      target = stop;
      if (reduced.matches) {
        jump = null;
        position = stop;
        pan(0);
        writePosition();
        update();
        return;
      }
      jump = {
        from: position,
        start: performance.now(),
        duration: compact.matches
          ? Math.min(3400, 610 + Math.abs(position - stop) * 900)
          : Math.min(4500, 740 + Math.abs(position - stop) * 1000),
      };
      schedule();
    };

    const visit = (stop: number) => {
      if (stop > 0 && !ready && !film.error && !reduced.matches && position === 0) {
        loadFilm();
        pendingStop = stop;
        filmWait ??= setTimeout(() => {
          if (pendingStop !== null) moveTo(pendingStop);
        }, 850);
        return;
      }
      moveTo(stop);
    };

    const wheel = (event: WheelEvent) => {
      if (reduced.matches || event.ctrlKey || !event.deltaY || !event.cancelable || !isPinned())
        return;
      const now = performance.now();
      const freshGesture = now - lastWheelAt > 200;
      lastWheelAt = now;
      const next = adjacentStop(Math.sign(event.deltaY));
      if (freshGesture) passWheel = !jump && pendingStop === null && next === null;
      if (passWheel) return;
      event.preventDefault();
      if (!jump && pendingStop === null && freshGesture && next !== null) visit(next);
    };

    const startSwipe = (event: TouchEvent) => {
      const touch = event.touches[0];
      swipe =
        !reduced.matches && event.touches.length === 1 && touch && isPinned()
          ? { x: touch.clientX, y: touch.clientY, handled: false }
          : null;
    };

    const moveSwipe = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!swipe || !touch || event.touches.length !== 1 || !event.cancelable) return;
      const distance = swipe.y - touch.clientY;
      if (Math.abs(distance) <= Math.abs(swipe.x - touch.clientX)) return;
      const next = adjacentStop(Math.sign(distance));
      if (!jump && pendingStop === null && !swipe.handled && next === null) return;
      event.preventDefault();
      if (swipe.handled || Math.abs(distance) < 30) return;
      swipe.handled = true;
      if (!jump && pendingStop === null && next !== null) visit(next);
    };

    const resetSwipe = () => {
      swipe = null;
    };
    motion.current = { visit, pan };

    const resize = () => {
      writtenY = -1;
      sync();
      update();
    };
    const configure = () => {
      ready =
        !reduced.matches && !film.error && film.readyState >= 2 && Number.isFinite(film.duration);
      setAnimated(ready);
      if (!ready) film.pause();
      if (pendingStop !== null && (ready || film.error)) moveTo(pendingStop);
      else if (jump) update();
      else resize();
    };
    const changeMotion = () => {
      const current = Math.round(position);
      const pinned = section.hasAttribute("data-pinned");
      clearFilmWait();
      jump = null;
      configure();
      if (pinned && current) visit(current);
    };

    const recoverFilm = () => {
      configure();
      if (filmFile && film.getAttribute("src") !== localDemoAsset(filmFile)) {
        film.src = localDemoAsset(filmFile);
      }
    };

    const changeFraming = () => {
      const next = selectFilm();
      if (reduced.matches || !filmFile || filmFile === next) return;
      ready = false;
      allowPlayback = true;
      setAnimated(false);
      filmFile = next;
      film.src = demoAsset(next);
    };

    film.addEventListener("loadeddata", configure);
    film.addEventListener("error", recoverFilm);
    film.addEventListener("seeked", seek);
    section.addEventListener("wheel", wheel, { passive: false });
    section.addEventListener("touchstart", startSwipe, { passive: true });
    section.addEventListener("touchmove", moveSwipe, { passive: false });
    section.addEventListener("touchend", resetSwipe);
    section.addEventListener("touchcancel", resetSwipe);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", changeMotion);
    compact.addEventListener("change", changeFraming);
    portrait.addEventListener("change", changeFraming);
    changeMotion();
    return () => {
      motion.current = null;
      clearFilmWait();
      cancelAnimationFrame(raf);
      film.pause();
      film.removeEventListener("loadeddata", configure);
      film.removeEventListener("error", recoverFilm);
      film.removeEventListener("seeked", seek);
      section.removeEventListener("wheel", wheel);
      section.removeEventListener("touchstart", startSwipe);
      section.removeEventListener("touchmove", moveSwipe);
      section.removeEventListener("touchend", resetSwipe);
      section.removeEventListener("touchcancel", resetSwipe);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", changeMotion);
      compact.removeEventListener("change", changeFraming);
      portrait.removeEventListener("change", changeFraming);
    };
  }, []);

  function visit(stop: number) {
    motion.current?.visit(stop);
  }

  return (
    <section
      ref={track}
      className={styles["track"]}
      aria-label="Apartment tour"
      data-lenis-prevent-wheel
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") visit(Math.min(index + 1, rooms.length));
        else if (event.key === "ArrowLeft") visit(Math.max(0, index - 1));
        else if (event.key === "Escape" && room) visit(0);
        else return;
        event.preventDefault();
      }}
    >
      <div className={styles["stage"]} ref={stage} data-inside={!!room} data-animated={animated}>
        <div className={styles["scene"]}>
          <div className={styles["intro"]} inert={!!room}>
            <p className={styles["eyebrow"]} data-opening-part="label">
              {brand}
            </p>
            <h1 className="font-serif">
              <span data-opening-part="title">Step inside</span>{" "}
              <em data-opening-part="title-accent">{brand}.</em>
            </h1>
            <p className={styles["spec"]} data-opening-part="copy">
              Sample 1 BHK <span>·</span> 620 sq. ft. <span>·</span> 1 bath
            </p>
            <div className={styles["actions"]} data-opening-part="actions">
              <button className={styles["enter"]} onClick={() => visit(1)}>
                Start the tour <ArrowRight size={18} />
              </button>
              <Dialog>
                <DialogTrigger className={styles["plan"]}>View floor plan</DialogTrigger>
                <DialogContent className="max-h-[90dvh] overflow-auto sm:max-w-3xl">
                  <DialogTitle>Sample 1 BHK · 620 sq. ft.</DialogTitle>
                  <img
                    src={demoAsset("st-residence-floor-plan.png")}
                    alt="Sample one-bedroom floor plan"
                    className="max-h-[70dvh] w-full object-contain"
                  />
                  <a
                    className="underline underline-offset-4"
                    href="/demo/imagery/st-residence-floor-plan.png"
                    download="st-residence-1-bhk.png"
                  >
                    Download floor plan
                  </a>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <div
            className={styles["model"]}
            data-opening-part="model"
            inert={!!room}
            onMouseLeave={() => setHighlight(rooms[1])}
          >
            <img
              src={demoImage("haven-blueprint")}
              srcSet={demoImageSet("haven-blueprint", [480, 800, 1120, 1400])}
              sizes="(max-width: 639px) 85vw, (max-width: 980px) 65vw, min(68vw, 82rem)"
              alt="Sample 1 BHK with kitchen on the left, living room in front of the bedroom and a balcony on the right"
              width={1402}
              height={1122}
              fetchPriority="high"
            />
            {rooms.map((item, i) => (
              <button
                key={item.label}
                className={styles["hotspot"]}
                aria-label={"Enter " + item.title}
                style={{ left: item.x + "%", top: item.y + "%" }}
                onMouseEnter={() => setHighlight(item)}
                onFocus={() => setHighlight(item)}
                onClick={() => visit(i + 1)}
              >
                <span className={styles["dot"]} />
                {item === highlight && (
                  <span className={styles["tooltip"]} data-left={item.x > 60}>
                    <strong className="font-serif">{item.title}</strong>
                    {item.detail}
                  </span>
                )}
              </button>
            ))}
            {rooms.map((item, i) => (
              <button
                key={item.label}
                aria-hidden="true"
                tabIndex={-1}
                className={styles["area"]}
                style={{ clipPath: "polygon(" + item.area + ")" }}
                onMouseEnter={() => setHighlight(item)}
                onClick={() => visit(i + 1)}
              />
            ))}
          </div>
          <div className={styles["inside"]} inert={!room}>
            <div className={styles["views"]} {...panHandlers} aria-hidden="true">
              <video
                ref={video}
                hidden={!animated}
                muted
                playsInline
                preload="auto"
                draggable={false}
              />
              {!animated && room && (
                <img src={demoImage("haven-" + room.photo, 960)} alt="" draggable={false} />
              )}
            </div>
            <button className={styles["back"]} onClick={() => visit(0)}>
              <ArrowLeft size={17} /> Overview
            </button>
            <div className={styles["caption"]} aria-live="polite" aria-atomic="true">
              {room && (
                <div key={room.label}>
                  <p className={styles["eyebrow"]}>Sample 1 BHK</p>
                  <p className={styles["roomName"] + " font-serif"}>{room.title}</p>
                  <p>{room.detail}</p>
                </div>
              )}
            </div>
          </div>
          <a className={styles["skip"]} href="#about">
            <ArrowDown size={16} /> {index === rooms.length ? "Continue" : "Skip tour"}
          </a>
          <div className={styles["roomControls"]}>
            {room && (
              <button
                className={styles["map"]}
                onClick={() => visit(0)}
                aria-label="Return to the 3D layout"
              >
                <img src={demoImage("haven-blueprint", 320)} alt="" width={1402} height={1122} />
                <span
                  className={styles["dot"]}
                  style={animated ? undefined : { left: room.x + "%", top: room.y + "%" }}
                />
              </button>
            )}
            <nav
              className={styles["roomNav"]}
              data-opening-part="navigation"
              aria-label="Apartment rooms"
              onKeyDown={(event) => {
                if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                event.preventDefault();
                const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
                const focused = buttons.findIndex((button) => button === event.target);
                const next = focused + (event.key === "ArrowDown" ? 1 : -1);
                if (!buttons[next]) return;
                buttons[next].focus({ preventScroll: true });
                visit(next);
              }}
            >
              {stops.map(({ label, icon: Icon }, i) => (
                <button
                  key={label}
                  aria-label={label}
                  aria-current={index === i ? "step" : undefined}
                  onClick={() => visit(i)}
                >
                  <Icon size={25} strokeWidth={1.65} aria-hidden="true" />
                  <span className={styles["roomLabel"]} aria-hidden="true">
                    {label}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>
        <TourHighlights />
      </div>
    </section>
  );
}
