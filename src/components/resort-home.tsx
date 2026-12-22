"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  ChefHat,
  Check,
  CheckCircle2,
  DoorOpen,
  Download,
  Dumbbell,
  Fence,
  HardHat,
  Home,
  Info,
  LandPlot,
  Maximize,
  PaintRoller,
  Route,
  ShieldCheck,
  Tag,
  Trees,
  Zap,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Footer, Header, ResortMain } from "@/components/resort-contact";
import { brand, demoAsset, demoImage, demoImageSet } from "@/lib/resort-site";

import { ApartmentTour, TourHighlights } from "@/components/apartment-tour";
import { BrandShowcase } from "@/components/brand-showcase";
import { DesignStory } from "@/components/design-story";
import { ResidenceWordmark } from "@/components/residence-wordmark";

const twoBedroomEnquiry = "/contact?subject=2bhk#enquiry";
const apartmentCards = [
  {
    photo: "bedroom-window",
    caption: "Bedroom in the sample apartment",
    beds: 1,
    baths: "1 bath",
    area: "620 sq. ft.",
    pricing: "Pricing preview",
    href: "/plans-and-specs#one-bedroom-plan",
    action: "View 1 BHK Floor Plan",
  },
  {
    photo: "living-furnished",
    caption: "Living area in the sample apartment",
    beds: 2,
    baths: "2 baths",
    area: "960 sq. ft.",
    pricing: "Pricing preview",
    href: twoBedroomEnquiry,
    action: "Enquire About 2 BHK",
  },
  {
    photo: "bedroom-grey",
    caption: "Bedroom and balcony in the sample apartment",
    beds: 1,
    baths: "1 bath",
    area: "620 sq. ft.",
    pricing: "Pricing preview",
    href: "/plans-and-specs#one-bedroom-plan",
    action: "Explore 1 BHK Layout",
  },
  {
    photo: "living-and-kitchen",
    caption: "Living area and kitchen in the sample apartment",
    beds: 2,
    baths: "2 baths",
    area: "960 sq. ft.",
    pricing: "Pricing preview",
    href: twoBedroomEnquiry,
    action: "Explore 2 BHK Options",
  },
];

const photos: Array<[string, string]> = [
  ["living-maroon-accents", "Living room"],
  ["bedroom", "Bedroom"],
  ["living-and-kitchen", "Living and kitchen layout"],
  ["bathroom", "Bathroom"],
  ["balcony", "Balcony"],
  ["bedroom-entry", "Apartment entrance"],
  ["bedroom-window", "Bedroom with balcony access"],
  ["kitchen", "Kitchen"],
  ["wardrobe", "Bedroom and wardrobe"],
  ["bedroom-grey", "Bedroom interior"],
  ["living-room", "Living area"],
];

const exteriorViews = [
  ["exterior-towers", "Tower view"],
  ["exterior-garden", "View from the garden"],
  ["exterior-approach", "Entrance and approach"],
  ["exterior-elevation", "Building elevation"],
] as const;

const amenityViews = [
  ["amenity-pool", "Swimming pool"],
  ["amenity-garden", "Green park"],
  ["amenity-play", "Children’s play area"],
  ["amenity-gym", "Outdoor gym"],
  ["exterior-garden", "Shared courtyard"],
] as const;

const amenities = [
  {
    icon: Dumbbell,
    title: "Recreation",
    items: ["Swimming pool", "Outdoor fitness area", "Children’s play space"],
  },
  {
    icon: Trees,
    title: "Outdoor spaces",
    items: ["Landscaped courtyard", "Garden paths", "Shaded seating"],
  },
  {
    icon: DoorOpen,
    title: "Shared access",
    items: ["Common entrances", "Lift access", "Example visitor parking"],
  },
];

const residences = [
  {
    name: "Garden 1 BHK",
    image: "living-furnished",
    bedrooms: "1 bedroom",
    layout: "620 sq. ft.",
    features: "Open kitchen and a private balcony",
  },
  {
    name: "Courtyard 2 BHK",
    image: "living-and-kitchen",
    bedrooms: "2 bedrooms",
    layout: "960 sq. ft.",
    features: "Separate dining space and two bathrooms",
  },
  {
    name: "Corner 2 BHK",
    image: "bedroom-window",
    bedrooms: "2 bedrooms",
    layout: "960 sq. ft.",
    features: "Corner windows and a larger living area",
  },
];

function ResidenceRender({ src }: { src: string }) {
  return (
    <img
      className="mx-auto block w-full rounded-lg bg-card object-contain"
      src={src}
      alt="3D cutaway of the sample 1 BHK with a furnished living room, kitchen, bedroom, bathroom and balcony"
      loading="lazy"
      width={1536}
      height={1024}
    />
  );
}

function Photo({
  file,
  caption,
  plan,
  tile,
  sizes,
}: {
  file: string;
  caption: string;
  plan?: "residence" | "site";
  tile?: string;
  sizes?: string;
}) {
  const src = plan === "site" ? demoAsset(`${file}.png`) : demoImage(file);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-scroll-image
          aria-label={"Enlarge " + caption}
          className={
            plan
              ? "resort-photo-tile group w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-card text-primary hover:border-accent"
              : `resort-photo-tile group relative min-h-0 cursor-zoom-in overflow-hidden rounded-xl ${tile ?? "aspect-[4/3]"}`
          }
        >
          {plan === "residence" ? (
            <ResidenceRender src={src} />
          ) : (
            <img
              src={plan ? src : demoImage(file, 960)}
              srcSet={plan ? undefined : demoImageSet(file, [320, 480, 960])}
              sizes={
                plan
                  ? undefined
                  : (sizes ??
                    (tile?.includes("col-span-2")
                      ? "(max-width: 767px) 100vw, 50vw"
                      : "(max-width: 767px) 50vw, 25vw"))
              }
              alt={caption}
              loading="lazy"
              className={
                plan === "site"
                  ? "h-[clamp(11rem,32vw,22rem)] w-full bg-[#f1f1f1] object-contain"
                  : "resort-photo-image absolute inset-0 h-full w-full object-cover"
              }
            />
          )}
          <span
            className={
              plan
                ? "flex items-center justify-center gap-2 p-3 text-sm font-semibold group-hover:text-[#88420d]"
                : "absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/90 to-transparent px-3 pt-8 pb-3 text-left text-xs font-semibold text-primary-foreground"
            }
          >
            {plan ? (
              <>
                {plan === "site" ? "Enlarge Site Plan" : "Enlarge 3D View"}{" "}
                <ArrowUpRight
                  size={16}
                  className={plan === "residence" ? "text-[#a34d08]" : undefined}
                  aria-hidden="true"
                />
              </>
            ) : (
              <>
                {caption}{" "}
                <Maximize
                  size={14}
                  className="shrink-0 transition-colors group-hover:text-accent group-focus-visible:text-accent"
                  aria-hidden="true"
                />
              </>
            )}
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[95dvh] w-[min(94vw,60rem)] max-w-none overflow-auto border-0 bg-deep p-5 text-primary-foreground sm:max-w-none">
        <DialogTitle className="pr-8 text-base font-sans">{caption}</DialogTitle>
        {plan === "residence" ? (
          <>
            <DialogDescription className="text-primary-foreground/80">
              Illustrative furnishing and layout for the sample apartment.
            </DialogDescription>
            <ResidenceRender src={src} />
            <a
              href="/demo/imagery/st-residence-floor-plan.png"
              download="st-residence-1-bhk-floor-plan.png"
              className="mx-auto inline-flex items-center gap-2 text-sm underline underline-offset-4"
            >
              Download 2D Floor Plan <Download size={15} aria-hidden="true" />
            </a>
          </>
        ) : (
          <img className="mx-auto max-h-[78dvh] w-auto object-contain" src={src} alt={caption} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function AboutAreaIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 30 32 9l28 21M9 28v31h46V28M7 34l25-19 25 19M42 16V6h10v17M3 60h58" />
      <path d="M29 60V38h15v22M16 36h8v10h-8zM16 41h8M20 36v10M32 41h9" />
    </svg>
  );
}

function AboutUnitsIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 59V9h23v50M25 9V3h15v6M21 21H9v38M44 21h12v38M4 60h57M28 60V48h9v12" />
      <path d="M27 16h4v5h-4zM36 16h3v5h-3zM27 27h4v5h-4zM36 27h3v5h-3zM27 38h4v5h-4zM36 38h3v5h-3zM13 28h4v5h-4zM13 39h4v5h-4zM13 50h4v5h-4zM48 28h4v5h-4zM48 39h4v5h-4zM48 50h4v5h-4z" />
    </svg>
  );
}

function AboutSatisfactionIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m32 3 4.3 9 9.9 1.4-7.1 7 1.7 9.8L32 25.6l-8.8 4.6 1.7-9.8-7.1-7 9.9-1.4ZM11 16l2.5 5.3 5.9.8-4.2 4.1 1 5.8-5.2-2.7L5.8 32l1-5.8-4.2-4.1 5.9-.8ZM53 16l2.5 5.3 5.9.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.9-.8Z" />
      <path d="m4 40 8 3-4 17-6-2ZM12 43l5-10q1-2 3-1 2 1 1 4l-1 5 9 2q3 1 2 4l-5 11q-1 3-4 2L9 56M21 47l8 2M19 52l7 2M17 57l6 2" />
      <g transform="translate(64 0) scale(-1 1)">
        <path d="m4 40 8 3-4 17-6-2ZM12 43l5-10q1-2 3-1 2 1 1 4l-1 5 9 2q3 1 2 4l-5 11q-1 3-4 2L9 56M21 47l8 2M19 52l7 2M17 57l6 2" />
      </g>
    </svg>
  );
}

const aboutStatistics = [
  { Icon: AboutAreaIcon, value: 2, suffix: "", decimals: 0, label: "Apartment Sizes" },
  { Icon: AboutUnitsIcon, value: 3, suffix: "", decimals: 0, label: "Residence Options" },
  {
    Icon: AboutSatisfactionIcon,
    value: 5,
    suffix: "",
    decimals: 0,
    label: "Amenity Concepts",
  },
] as const;

function Counter({ to, suffix, decimals = 0 }: { to: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function renderValue(value: number) {
      const label = value.toFixed(decimals) + suffix;
      if (element && element.textContent !== label) element.textContent = label;
    }
    if (motion.matches || !("IntersectionObserver" in window)) {
      renderValue(to);
      return;
    }

    renderValue(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const startedAt = performance.now();
        let lastPaint = startedAt;
        const update = (now: number) => {
          const progress = Math.min(1, (now - startedAt) / 1000);
          if (progress === 1 || now - lastPaint >= 40) {
            renderValue(to * (1 - Math.pow(1 - progress, 3)));
            lastPaint = now;
          }
          if (progress < 1) frame = requestAnimationFrame(update);
        };
        frame = requestAnimationFrame(update);
      },
      { threshold: 0.35 },
    );

    function finishWithReducedMotion() {
      if (!motion.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      renderValue(to);
    }
    observer.observe(element);
    motion.addEventListener("change", finishWithReducedMotion);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finishWithReducedMotion);
    };
  }, [to, decimals, suffix]);

  return <span ref={ref}>{(0).toFixed(decimals) + suffix}</span>;
}

export function AboutIntro() {
  return (
    <section
      id="about"
      aria-labelledby="project-about-heading"
      className="resort-about-showcase scroll-mt-[65px] sm:scroll-mt-[69px]"
    >
      <div className="resort-about-layout">
        <figure data-scroll-image className="relative isolate pr-[20%] pb-10">
          <img
            src={demoImage("living-maroon-accents")}
            alt="Sample living room with a maroon armchair and an adjacent kitchen"
            loading="lazy"
            className="aspect-[5/4] w-full rounded-xl object-cover"
          />
          <img
            src={demoImage("living-detail")}
            alt="Illustrative living room finishes"
            loading="lazy"
            className="absolute right-0 bottom-0 aspect-[4/5] w-[36%] rounded-lg border-4 border-background object-cover shadow-soft"
          />
          <figcaption
            data-reveal-item
            className="absolute bottom-6 left-3 flex items-center gap-2 rounded-md bg-deep px-3 py-2 text-xs text-primary-foreground"
          >
            <Home size={18} className="text-accent" aria-hidden="true" />
            <span>
              <strong className="block text-sm text-accent">620 sq. ft.</strong>Sample 1 BHK
              interior
            </span>
          </figcaption>
        </figure>
        <div className="resort-about-copy">
          <span className="resort-about-eyebrow" data-reveal-label>
            About the Project
          </span>
          <h2 id="project-about-heading" className="resort-about-title">
            <span data-reveal-line>A home for everyday life</span>{" "}
            <span className="xl:block" data-reveal-line>
              with room to grow
            </span>
          </h2>
          <p className="resort-about-description">
            {brand} is a demo apartment community with example one- and two-bedroom homes. Explore
            practical floor plans, shared outdoor spaces and interior finishes.
          </p>
          <ul className="resort-about-statistics" aria-label="Project statistics">
            {aboutStatistics.map(({ Icon, value, suffix, decimals, label }) => (
              <li key={label} data-reveal-item className="resort-about-stat">
                <span className="resort-about-stat-icon">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <p className="resort-about-stat-value">
                    <span className="sr-only">
                      {value.toFixed(decimals)}
                      {suffix}
                    </span>
                    <span aria-hidden="true">
                      <Counter to={value} suffix={suffix} decimals={decimals} />
                    </span>
                  </p>
                  <p className="resort-about-stat-label">{label}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="resort-about-benefits">
            <li data-reveal-item className="resort-about-benefit">
              <Check size={24} strokeWidth={2} aria-hidden="true" />
              <span>
                <strong>620 sq. ft. 1 BHK</strong>
              </span>
            </li>
            <li data-reveal-item className="resort-about-benefit">
              <Check size={24} strokeWidth={2} aria-hidden="true" />
              <span>
                <strong>960 sq. ft. 2 BHK</strong>
              </span>
            </li>
            <li data-reveal-item className="resort-about-benefit">
              <Check size={24} strokeWidth={2} aria-hidden="true" />
              <span>
                <strong>Practical layouts and shared amenities</strong>
              </span>
            </li>
          </ul>
          <div className="resort-about-actions">
            <Link href="/contact#enquiry" data-reveal-item className="resort-about-enquire">
              Enquire for Details <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/about#explore-residence"
              data-reveal-item
              className="resort-about-approvals"
            >
              Explore the Residence
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Towers({ dark = false }: { dark?: boolean }) {
  const comparisonRows = [
    [BedDouble, "Bedrooms", "bedrooms"],
    [Maximize, "Illustrative area", "layout"],
    [Home, "Layout features", "features"],
  ] as const;

  return (
    <section
      id="towers"
      aria-labelledby="tower-comparison-heading"
      className={`scroll-mt-24 border-y ${dark ? "border-white/15 bg-deep text-primary-foreground" : "border-border bg-background text-primary"}`}
    >
      <div className="mx-auto max-w-[82rem] px-4 py-10 md:px-6 md:py-14">
        <div className="mb-6 text-center md:mb-7">
          <p
            className={`inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase before:h-px before:w-8 before:bg-accent after:h-px after:w-8 after:bg-accent sm:before:w-14 sm:after:w-14 ${dark ? "text-accent" : "text-[#a34d08]"}`}
          >
            Residence Options
          </p>
          <h2 id="tower-comparison-heading" className="mt-2 text-3xl font-semibold md:text-4xl">
            Compare the{" "}
            <span className={dark ? "text-accent" : "text-[#a34d08]"}>Three Layouts</span>
          </h2>
          <p
            className={`mt-2 text-sm md:text-base ${dark ? "text-primary-foreground/80" : "text-muted-foreground"}`}
          >
            Compare sample areas, bedrooms and layout features side by side.
          </p>
        </div>
        <div
          className={`mb-5 grid gap-4 rounded-xl border border-border p-4 sm:grid-cols-2 md:grid-cols-[1fr_1fr_auto] md:items-center md:p-5 ${dark ? "bg-secondary" : "bg-accent/10"}`}
        >
          <div className="flex items-center gap-3 sm:border-r sm:border-accent/40 sm:pr-4">
            <Tag size={28} className="shrink-0 text-[#a34d08]" aria-hidden="true" />
            <div>
              <strong className="block font-serif text-2xl text-primary md:text-3xl">
                Pricing preview
              </strong>
              <span className="text-xs text-muted-foreground">Try a sample pricing enquiry</span>
            </div>
          </div>
          <div className="flex items-center gap-3 md:border-r md:border-accent/40 md:pr-4">
            <Calendar size={28} className="shrink-0 text-[#a34d08]" aria-hidden="true" />
            <div>
              <strong className="block font-serif text-2xl text-primary md:text-3xl">
                Booking process
              </strong>
              <span className="text-xs text-muted-foreground">Review typical booking steps</span>
            </div>
          </div>
          <Link
            href="/contact?subject=pricing#enquiry"
            className="resort-action justify-self-start bg-deep text-primary-foreground sm:col-span-2 md:col-span-1"
          >
            Preview Pricing Enquiry <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <p
          className={`mb-2 text-xs md:hidden ${dark ? "text-primary-foreground/80" : "text-muted-foreground"}`}
        >
          Swipe across to compare the three layouts.
        </p>
        <div
          role="region"
          aria-label="Scrollable residence comparison"
          tabIndex={0}
          className="overflow-x-auto rounded-xl border border-border"
        >
          <table className="w-full min-w-[42rem] table-fixed border-collapse bg-card text-sm text-primary">
            <caption className="sr-only">Bedrooms, area and features by layout</caption>
            <colgroup>
              <col className="w-28 sm:w-36 lg:w-48" />
              <col span={3} />
            </colgroup>
            <thead className="bg-card">
              <tr>
                <td className="sticky left-0 z-10 border-r border-border bg-card px-3 text-xs font-semibold text-muted-foreground sm:px-4">
                  Sample interiors
                  <span className="mt-1 block font-normal">Illustrative images</span>
                </td>
                {residences.map(({ name, image }, index) => (
                  <th
                    data-scroll-card
                    key={name}
                    scope="col"
                    className="group border-r border-border px-2 py-3 text-center align-top last:border-r-0 sm:px-3"
                  >
                    <span className="mx-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#a34d08]">
                      <Building2 size={18} aria-hidden="true" /> 0{index + 1}
                    </span>
                    <span className="mb-2 block font-serif text-lg font-semibold sm:text-2xl">
                      {name}
                    </span>
                    <div className="overflow-hidden rounded-md">
                      <img
                        src={demoImage(image)}
                        alt=""
                        loading="lazy"
                        className="aspect-[2.3] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                      />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([Icon, label, key]) => (
                <tr key={key} className="border-t border-border bg-card odd:bg-secondary/60">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-r border-border bg-secondary px-3 py-3 text-left text-xs font-semibold sm:px-4 sm:text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={17} className="shrink-0 text-[#88420d]" aria-hidden="true" />{" "}
                      {label}
                    </span>
                  </th>
                  {residences.map((tower) => (
                    <td
                      key={tower.name}
                      className="border-r border-border px-2 py-3 text-center leading-relaxed last:border-r-0 sm:px-4"
                    >
                      {key === "bedrooms" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/25 px-2.5 py-1 font-semibold">
                          <Calendar size={14} aria-hidden="true" /> {tower[key]}
                        </span>
                      ) : (
                        tower[key]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p
          className={`mt-4 flex items-start gap-2 text-xs leading-relaxed ${dark ? "text-primary-foreground/80" : "text-muted-foreground"}`}
        >
          <Info
            size={16}
            className={`mt-0.5 shrink-0 ${dark ? "text-accent" : "text-[#a34d08]"}`}
            aria-hidden="true"
          />
          <span>
            These layouts illustrate different ways to use the available space. Compare furniture
            clearance, daylight and access when reviewing a real floor plan.
          </span>
        </p>
      </div>
    </section>
  );
}

function FeaturedApartments() {
  return (
    <section id="residence" className="resort-featured-apartments scroll-mt-20 text-primary">
      <div className="mx-auto max-w-[82rem] px-4 py-9 md:px-6 md:py-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 md:mb-6">
          <div>
            <span className="eyebrow">Featured Apartments</span>
            <h2 className="mt-1 text-3xl font-semibold md:text-4xl">
              Find the right layout for you
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore the 620 sq. ft. 1 BHK and 960 sq. ft. 2 BHK options.
            </p>
          </div>
          <Link
            href="/plans-and-specs"
            className="resort-action border border-border bg-card text-primary"
          >
            See the floor plan <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {apartmentCards.map(({ photo, caption, beds, baths, area, pricing, href, action }) => (
            <article
              key={photo}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <figure className="relative overflow-hidden">
                <img
                  src={demoImage(photo)}
                  alt={caption}
                  loading="lazy"
                  className="aspect-[2/1] max-h-48 w-full object-cover"
                />
                <figcaption className="absolute right-3 bottom-3 rounded-full bg-deep/90 px-2.5 py-1 text-[10px] font-medium text-primary-foreground">
                  Sample interior
                </figcaption>
              </figure>
              <div className="flex flex-1 flex-col p-3">
                <h3 className="text-xl font-semibold text-primary">{beds} BHK Apartment</h3>
                <ul
                  aria-label="Apartment features"
                  className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground"
                >
                  <li className="flex items-center gap-1">
                    <BedDouble size={15} className="text-[#88420d]" aria-hidden="true" />
                    {beds} {beds === 1 ? "bed" : "beds"}
                  </li>
                  <li className="flex items-center gap-1">
                    <Bath size={15} className="text-[#88420d]" aria-hidden="true" />
                    {baths}
                  </li>
                  <li className="flex items-center gap-1">
                    <Maximize size={15} className="text-[#88420d]" aria-hidden="true" />
                    {area}
                  </li>
                </ul>
                <div className="mt-auto pt-3">
                  <p className="flex flex-wrap items-baseline gap-x-2 text-base font-semibold text-primary">
                    {pricing}
                  </p>
                  <Link
                    href={href}
                    className="mt-1 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {action}{" "}
                    <ArrowUpRight size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Specifications({ compact, className = "" }: { compact: boolean; className?: string }) {
  return (
    <section
      id="building-specifications"
      aria-labelledby="building-specifications-heading"
      className={`scroll-mt-24 ${className}`}
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center justify-center gap-3 text-xs font-bold tracking-[0.16em] text-[#a34d08] uppercase before:h-px before:w-6 before:bg-accent after:h-px after:w-6 after:bg-accent sm:before:w-12 sm:after:w-12">
          Materials &amp; Details
        </p>
        <h2
          id="building-specifications-heading"
          className="mt-2 text-3xl font-semibold text-primary md:text-4xl"
        >
          {compact ? "Sample " : "Built for Everyday "}
          <span className="text-[#a34d08]">{compact ? "Specifications" : "Living"}</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          See example materials, fixtures and room features shown in the demo.
        </p>
      </div>
      <div className={compact ? "mt-6" : "mt-7 grid gap-5 lg:grid-cols-[0.86fr_1.14fr]"}>
        {!compact && (
          <figure data-scroll-image className="relative isolate min-h-0 pt-2 pl-2">
            <span
              className="absolute top-0 left-0 -z-10 size-24 rounded-xl bg-accent"
              aria-hidden="true"
            />
            <div className="relative aspect-[16/10] h-full overflow-hidden rounded-xl border border-border lg:aspect-auto">
              <img
                src={demoImage("about-terracotta-aerial")}
                alt="Illustrated apartment buildings around a landscaped courtyard"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption
              data-reveal-item
              className="absolute inset-x-2 bottom-0 rounded-b-xl bg-gradient-to-t from-black/85 to-transparent px-4 pt-7 pb-3 text-xs font-medium text-primary-foreground"
            >
              Architectural visualisation
            </figcaption>
          </figure>
        )}
        <dl
          className={
            compact ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-3 sm:grid-cols-2"
          }
        >
          {(
            [
              [
                Building2,
                "exterior-approach",
                "Structure & Access",
                "Illustrative shared entrances and lift access.",
              ],
              [
                Zap,
                "vanity",
                "Utility Points",
                "Example locations for lighting, outlets and plumbing.",
              ],
              [
                Home,
                "bedroom-storage",
                "Interior Materials",
                "Sample tile flooring, flush doors and framed windows.",
              ],
              [
                ChefHat,
                "kitchen-modular",
                "Kitchen Details",
                "Stone countertop and stainless steel sink.",
              ],
              [
                Maximize,
                "haven-balcony",
                "Bedroom Balcony",
                "A 5′-wide balcony is shown in the sample 1 BHK layout.",
              ],
              [
                PaintRoller,
                "living-room",
                "Wall Finishes",
                "Smooth walls with a neutral painted finish.",
              ],
            ] as const
          ).map(([Icon, file, label, detail]) => (
            <div
              key={label}
              data-scroll-card
              className={
                compact
                  ? "resort-specification-item"
                  : "resort-property-card group grid min-h-28 grid-cols-[0.7fr_1.3fr] overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm"
              }
            >
              {!compact && (
                <div className="relative overflow-hidden">
                  <img
                    src={demoImage(file, 480)}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
              )}
              <div className={compact ? "min-w-0" : "min-w-0 px-3 py-3"}>
                <Icon size={21} className="mb-1.5 text-[#a34d08]" aria-hidden="true" />
                <dt className="font-serif text-lg leading-tight font-semibold text-primary">
                  {label}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{detail}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {compact
          ? "Finishes and fittings are illustrative."
          : "Images show project renders and sample interiors. Finishes and fittings are illustrative."}
        {compact && (
          <>
            {" "}
            <Link
              href="/photos"
              className="font-semibold text-[#88420d] underline underline-offset-4"
            >
              See apartment photos
            </Link>
          </>
        )}
      </p>
    </section>
  );
}

export function FloorPlans({
  compact = false,
  showFeatured = true,
  showPublishedDetails = false,
  showSitePlan = true,
}: {
  compact?: boolean;
  showFeatured?: boolean;
  showPublishedDetails?: boolean;
  showSitePlan?: boolean;
}) {
  const SpecificationsWrapper = compact ? "div" : "section";
  return (
    <>
      {showFeatured && <FeaturedApartments />}
      {compact && (
        <section
          id="residence"
          aria-labelledby="apartment-options-heading"
          className="scroll-mt-24"
        >
          <div className="mx-auto max-w-[82rem] px-5 pt-8 md:px-8 md:pt-12">
            <h2
              id="apartment-options-heading"
              className="text-3xl font-semibold text-primary md:text-4xl"
            >
              Apartment Options
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              The sample 1 BHK has an open kitchen and a private balcony. The 2 BHK adds a second
              bedroom and a separate dining area.
            </p>
          </div>
          <div className="resort-plan-options">
            <span>Choose a layout</span>
            <a href="#one-bedroom-plan">
              <BedDouble size={19} aria-hidden="true" />
              <strong>1 BHK</strong>
              <span>620 sq. ft.</span>
              <span className="sr-only">View floor plan</span>
            </a>
            <Link href={twoBedroomEnquiry}>
              <BedDouble size={19} aria-hidden="true" />
              <strong>2 BHK</strong>
              <span>960 sq. ft.</span>
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">Enquire about the floor plan</span>
            </Link>
          </div>
        </section>
      )}
      <section
        id="one-bedroom-plan"
        aria-labelledby="floor-plan-heading"
        className="scroll-mt-20 bg-background"
      >
        <div className="mx-auto grid max-w-[82rem] items-center gap-6 px-4 py-8 md:grid-cols-2 md:px-6 md:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div>
            <p className="eyebrow">Floor Plan &amp; Specifications</p>
            <h2
              id="floor-plan-heading"
              className="mt-2 text-2xl font-semibold text-primary md:text-4xl"
            >
              Sample 1 BHK
            </h2>
            <p className="mt-2 text-sm text-primary md:text-base">
              One bedroom, one bathroom and a balcony attached to the bedroom.
            </p>
            <p className="mt-3 font-serif text-xl font-semibold text-primary md:text-2xl">
              Illustrative room dimensions
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-2.5">
              {(
                [
                  [Home, "Living & kitchen", "15′ × 11′"],
                  [BedDouble, "Bedroom", "11′ × 11′"],
                  [Bath, "Bathroom", "5′ × 7′"],
                  [Maximize, "Balcony", "5′ wide"],
                ] as const
              ).map(([Icon, label, value]) => (
                <div
                  key={label}
                  className="relative rounded-lg bg-accent/10 px-2.5 py-2.5 sm:pl-12"
                >
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-primary sm:text-sm">
                    <Icon
                      size={19}
                      className="shrink-0 text-[#a34d08] sm:absolute sm:top-1/2 sm:left-3 sm:size-6 sm:-translate-y-1/2"
                      aria-hidden="true"
                    />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-4 space-y-1.5 text-sm">
              {[
                "Tiled floors and a stone kitchen countertop",
                "Sample bathroom fixtures",
                "Painted walls and ceiling",
                "Example lighting and electrical points",
                "Utility points in the kitchen and bathroom",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-[#a34d08]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="/demo/imagery/st-residence-floor-plan.png"
              download="st-residence-1-bhk-floor-plan.png"
              className="resort-action mt-5 bg-deep text-primary-foreground"
            >
              <Download size={16} className="text-accent" aria-hidden="true" /> Download 2D Floor
              Plan
            </a>
          </div>
          <Photo
            file="one-bedroom-3d"

            caption="Sample 1 BHK 3D concept"
            plan="residence"
          />
        </div>
        <div className="resort-plan-strip text-primary-foreground">
          <dl className="mx-auto grid max-w-[82rem] grid-cols-2 px-4 py-2 md:px-6 lg:grid-cols-4">
            {(
              [
                [LandPlot, "620 sq. ft.", "1 BHK apartment"],
                [BedDouble, "11′ × 11′", "Bedroom"],
                [Bath, "5′ × 7′", "Bathroom"],
                [Fence, "5′ wide", "Balcony"],
              ] as const
            ).map(([Icon, value, label]) => (
              <div key={label} className="resort-plan-badge">
                <span className="resort-plan-badge-icon">
                  <Icon size={34} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col-reverse gap-1">
                  <dt className="resort-plan-badge-label">{label}</dt>
                  <dd className="resort-plan-badge-value">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <SpecificationsWrapper
        className={compact ? "bg-secondary resort-compact-specifications" : "bg-secondary"}
      >
        <div className="mx-auto max-w-[82rem] px-4 py-9 md:px-6 md:py-12">
          {!compact && (
            <div>
              <h3 className="text-xl font-semibold text-primary">Inside the 1 BHK</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {(
                  [
                    ["bedroom", "Bedroom", "11′ × 11′"],
                    ["living-room", "Living Area", "Combined living and kitchen"],
                    ["kitchen", "Kitchen", "Premium stone countertop"],
                    ["balcony", "Balcony", "5′ wide, attached to the bedroom"],
                  ] as const
                ).map(([file, label, detail]) => (
                  <article
                    key={label}
                    className="overflow-hidden rounded-xl border border-border bg-card"
                  >
                    <img
                      src={demoImage(file)}
                      alt={label + " in the sample apartment"}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="p-3">
                      <h4 className="text-sm font-semibold text-primary">{label}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
          <Specifications
            compact={compact}
            className={compact ? "" : "mt-10 border-t border-border pt-8 md:mt-12 md:pt-10"}
          />
        </div>
      </SpecificationsWrapper>
      {showSitePlan && (
        <section id="site-plan" className="scroll-mt-24 border-y border-border bg-background">
          <div className="mx-auto grid max-w-[82rem] items-center gap-6 px-4 py-10 md:px-6 md:py-14 lg:grid-cols-[1.12fr_1fr] lg:gap-10">
            <Photo
              file="st-residence-site-plan"

              caption="Illustrative site plan showing all three towers"
              plan="site"
            />
            <div className="row-start-1 lg:col-start-2">
              <p className="eyebrow">Site Layout</p>
              <h2 className="mt-2 text-3xl font-semibold text-primary md:text-4xl">
                Community Site Plan
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                See how example buildings, parking and paths are arranged around a shared courtyard.
              </p>
              <dl className="mt-4 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
                {[
                  ["Property type", "Apartment concept"],
                  ["Configurations", "1 BHK: 620 sq. ft. · 2 BHK: 960 sq. ft."],
                  ["Community layout", "Three buildings around an open courtyard"],
                  ["Outdoor access", "Garden paths and a central recreation area"],
                  ["Parking", "Illustrative visitor bays near the entrance"],
                  ...(showPublishedDetails
                    ? [
                        ["Plan status", "Concept only"],
                        ["Pricing", "Preview a pricing enquiry"],
                      ]
                    : []),
                ].map(([label, value]) => (
                  <div key={label} className="border-t border-border py-2">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-primary">
                <Link
                  href="/about#explore-residence"
                  className="resort-action border border-border bg-card text-primary"
                >
                  Explore the Residence
                </Link>
                <Link href="/pricing" className="resort-action bg-deep text-primary-foreground">
                  Pricing &amp; enquiry
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function Services() {
  return (
    <section
      id="amenities"
      className="relative scroll-mt-16 overflow-hidden bg-deep text-primary-foreground"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border border-accent/20" />
      <div className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full border border-accent/20" />
      <div className="relative mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <span className="eyebrow">Amenities &amp; Services</span>
        <h2 className="mt-2 text-2xl font-semibold md:text-4xl">Spaces for Everyday Living</h2>
        <p className="mt-2 max-w-xl text-sm text-primary-foreground/80">
          Explore example spaces for recreation, exercise and time outdoors.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:auto-rows-[9.5rem] md:grid-cols-4">
          {amenityViews.map(([file, caption], index) => (
            <Photo
              key={file}
              file={file}
              caption={caption}

              tile={
                index === 0
                  ? "col-span-2 aspect-video md:row-span-2 md:aspect-auto"
                  : "aspect-[4/3] md:aspect-auto"
              }
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-primary-foreground/70">
          Sample views of the shared spaces.
        </p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {amenities.map(({ icon: Icon, title, items }) => {
            return (
              <article key={title} className="border-t border-accent/40 pt-4">
                <h3 className="flex items-center gap-2 font-sans text-base font-semibold text-accent">
                  <Icon size={19} aria-hidden="true" />
                  {title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-primary-foreground/85">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Home,
      title: "1 & 2 BHK Layouts",
      copy: "Explore sample homes of 620 and 960 sq. ft.",
    },
    {
      icon: HardHat,
      title: "Interior Finishes",
      copy: "Stone countertops and warm oak joinery.",
    },
    {
      icon: ShieldCheck,
      title: "Family Amenities",
      copy: "A pool, fitness area and children’s play space.",
    },
    {
      icon: Route,
      title: "Arrival & Access",
      copy: "Visitor parking, garden paths and shared entrances.",
    },
  ];

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="scroll-mt-[65px] bg-deep text-primary-foreground sm:scroll-mt-[69px]"
    >
      <div className="mx-auto grid max-w-[82rem] gap-8 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
        <div>
          <div>
            <p
              data-reveal-label
              className="text-xs font-semibold tracking-[0.18em] text-accent uppercase"
            >
              {brand}
            </p>
            <h2 id="why-choose-heading" className="mt-2 text-3xl font-semibold md:text-4xl">
              Why Choose Us
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
              See how the sample homes and shared spaces are laid out.
            </p>
          </div>
          <div data-reveal-actions className="mt-5 flex flex-wrap gap-2.5">
            <Link href="/pricing" className="resort-action bg-accent text-accent-foreground">
              Explore Pricing Options <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/about#explore-residence"
              className="resort-action border border-white/45 text-primary-foreground"
            >
              Explore the Residence
            </Link>
          </div>

          <div className="mt-7 grid gap-x-6 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="flex items-start gap-3 border-t border-white/15 py-3">
                <Icon size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-primary-foreground/75">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[1fr_0.52fr] items-end pb-3">
          <figure className="col-span-2 col-start-1 row-start-1 mr-[12%] overflow-hidden rounded-2xl border border-white/15">
            <img
              src={demoImage("amenity-garden")}
              alt="Landscaped walking paths and gardens between the residences"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="bg-white/10 px-4 py-2 text-xs">
              Architectural visualisation
            </figcaption>
          </figure>
          <figure className="z-10 col-start-2 row-start-1 translate-y-3 overflow-hidden rounded-xl border border-accent/50 bg-deep shadow-xl">
            <img
              src={demoImage("living-furnished")}
              alt="Furnished sample apartment living room"
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="px-2 py-2 text-xs">Sample apartment</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function VisitBanner() {
  return (
    <section
      id="courtyard-pool"
      aria-labelledby="visit-banner-heading"
      className="relative isolate grid min-h-[clamp(21rem,36vw,34rem)] scroll-mt-[65px] place-items-center overflow-clip bg-deep text-primary-foreground sm:scroll-mt-[69px]"
    >
      <div className="absolute inset-0 -z-10" data-scroll-image>
        <img
          src={demoImage("amenity-pool")}
          alt="Sun loungers beside the pool in a landscaped residential courtyard"
          loading="lazy"
          className="h-full w-full object-cover object-[center_62%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/60 to-black/45"
      />
      <div className="w-full max-w-4xl px-5 py-12 text-center md:px-8 md:py-16">
        <h2 id="visit-banner-heading" className="text-4xl leading-tight tracking-tight md:text-6xl">
          Could this be your next home?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-primary-foreground/90 md:text-lg">
          Explore the sample apartments, interior finishes, and shared spaces at {brand}.
        </p>
        <Link
          href="/contact?subject=visit#enquiry"
          data-reveal-actions
          className="mt-7 inline-flex min-h-[3.75rem] w-full max-w-[20rem] items-center justify-center rounded-full bg-accent px-6 py-3 font-serif text-lg leading-tight font-semibold tracking-[0.12em] text-accent-foreground uppercase transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Plan Your Visit
        </Link>
      </div>
    </section>
  );
}

function GalleryHeading() {
  return (
    <div className="mb-6 md:mb-8">
      <span className="eyebrow">Project Gallery</span>
      <h2 className="mt-2 text-2xl font-semibold text-primary md:text-4xl">Photos</h2>
    </div>
  );
}

function GalleryPreview() {
  const previews = [
    ["haven-living", "Living room"],
    ["bedroom", "Bedroom"],
    ["kitchen", "Kitchen"],
    ["bathroom", "Bathroom"],
    ["balcony", "Balcony"],
    ["bedroom-entry", "Apartment entrance"],
    ["exterior-garden", "View from the garden"],
    ["exterior-elevation", "Building elevation"],
  ] as const;

  return (
    <section id="gallery" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <GalleryHeading />
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {previews.map(([file, caption]) => (
            <Photo
              key={file}
              file={file}
              caption={caption}
              tile="aspect-[4/5] sm:aspect-[4/3]"
              sizes="(min-width: 82rem) 20rem, 25vw"
            />
          ))}
        </div>
        <div className="mt-6 flex justify-center" data-reveal-actions>
          <Link
            href="/photos"
            className="inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Go to Gallery <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <GalleryHeading />
        <h3 className="mb-3 text-xl font-semibold text-primary">Sample Apartment Photos</h3>
        <div className="grid grid-cols-2 gap-3 md:auto-rows-[10rem] md:grid-cols-4">
          {photos.slice(0, 5).map(([file, caption], index) => (
            <Photo
              key={file}
              file={file}
              caption={caption}
              tile={
                index === 0
                  ? "col-span-2 aspect-video md:row-span-2 md:aspect-auto"
                  : "aspect-[4/3] md:aspect-auto"
              }
            />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {photos.slice(5).map(([file, caption]) => (
            <Photo key={file} file={file} caption={caption} />
          ))}
        </div>
        <h3 className="mt-8 text-xl font-semibold text-primary md:text-2xl">Exterior Views</h3>
        <p className="mt-1 text-sm text-muted-foreground">Illustrative images of the project.</p>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {exteriorViews.map(([file, caption]) => (
            <Photo key={file} file={file} caption={caption} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExploreResidence() {
  const links = [
    {
      title: "Apartment Layouts",
      image: "haven-blueprint",
      alt: "Furnished one-bedroom apartment cutaway",
      description: "See how the living area, bedroom and balcony connect in the sample apartment.",
      href: "/plans-and-specs",
      action: "View floor plans",
    },
    {
      title: "Interior Finishes",
      image: "design-stone-dusk",
      alt: "Pale stone countertop, timber cabinets and a brass tap",
      description: "Take a closer look at the stone, warm timber and lighting in the sample rooms.",
      href: "/photos",
      action: "Open the gallery",
    },
    {
      title: "Outdoor Spaces",
      image: "amenity-garden",
      alt: "Landscaped gardens and a path through the courtyard",
      description: "Walk through the courtyard gardens and discover spaces to relax and play.",
      href: "/amenities",
      action: "Explore amenities",
    },
  ] as const;

  return (
    <section
      id="explore-residence"
      aria-labelledby="explore-residence-heading"
      className="scroll-mt-24 bg-secondary"
    >
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <h2 id="explore-residence-heading" className="mb-7 text-primary">
          Explore the <em className="text-[#782620]">residence</em>
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {links.map(({ title, image, alt, description, href, action }) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-background"
            >
              <figure className="overflow-hidden bg-[#faf7f0]" data-scroll-image>
                <img
                  src={demoImage(image)}
                  alt={alt}
                  loading="lazy"
                  className={`aspect-[16/10] w-full ${image === "haven-blueprint" ? "object-contain" : "object-cover"}`}
                />
              </figure>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-primary">{title}</h3>
                <p className="mt-2 mb-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <Link
                  href={href}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-[#88420d] underline-offset-4 hover:underline"
                >
                  {action} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Resort() {
  const [opening, setOpening] = useState(true);

  useEffect(() => {
    const finish = () => setOpening(false);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const beyondOpening = () => window.scrollY > 16;
    if (motion.matches || beyondOpening() || (location.hash && location.hash !== "#top")) {
      finish();
      return;
    }

    // Let an input or a restored scroll position dismiss the opening immediately.
    const listeners = new AbortController();
    const options = { once: true, signal: listeners.signal };
    for (const event of ["pointerdown", "keydown"] as const) {
      window.addEventListener(event, finish, options);
    }
    const finishAfterScroll = () => {
      if (beyondOpening()) finish();
    };
    window.addEventListener("scroll", finishAfterScroll, {
      passive: true,
      signal: listeners.signal,
    });
    motion.addEventListener("change", finish, options);
    const timeout = window.setTimeout(finish, 4300);
    return () => {
      listeners.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div id="top" className="resort-home bg-background" data-home-opening={opening || undefined}>
      {opening && (
        <div className="resort-opening" aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => (
            <div
              className="resort-opening-panel"
              key={index}
              style={{ animationDelay: `calc(var(--opening-hold) - ${index * 48}ms)` }}
            />
          ))}
          <div className="resort-opening-brand">
            <ResidenceWordmark />
            <span className="resort-opening-progress" />
          </div>
        </div>
      )}
      <Header wide />
      <ResortMain>
        <ApartmentTour />
        <TourHighlights />
        <AboutIntro />
        <WhyChooseUs />
        <div className="resort-compact-specifications bg-secondary">
          <Specifications
            compact={false}
            className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16"
          />
        </div>
        <DesignStory />
        <GalleryPreview />
        <BrandShowcase />
        <VisitBanner />
      </ResortMain>
      <Footer showVisitCta={false} />
    </div>
  );
}
