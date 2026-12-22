import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { demoImage } from "@/lib/resort-site";

export function PageFeature({
  id,
  title,
  description,
  image,
  alt,
  reverse = false,
  children,
}: {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  reverse?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-20 border-b border-border ${reverse ? "bg-secondary" : "bg-background"}`}
    >
      <div className="mx-auto grid max-w-[82rem] items-center gap-6 px-5 py-12 md:grid-cols-2 md:gap-10 md:px-8 md:py-16 lg:gap-16">
        <div className="max-w-xl">
          <h2 id={`${id}-heading`} className="text-3xl font-semibold text-primary md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
          {children}
        </div>
        <figure
          data-scroll-image
          className={`overflow-hidden rounded-2xl ${reverse ? "md:col-start-1 md:row-start-1" : ""}`}
        >
          <img
            src={demoImage(image)}
            alt={alt}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}

export function PageQuestions({
  id,
  title,
  questions,
  illustration,
}: {
  id: string;
  title: string;
  questions: ReadonlyArray<readonly [question: string, answer: ReactNode]>;
  illustration?: { image: string; alt: string; href: string; label: string };
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20 bg-secondary">
      <div
        className={`mx-auto grid max-w-[82rem] gap-5 px-5 py-12 md:px-8 md:py-16 ${illustration ? "md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:grid-rows-[1fr_auto_1fr] md:gap-x-10 lg:gap-x-14" : "md:grid-cols-[1fr_1.6fr] md:gap-10"}`}
      >
        <h2
          id={`${id}-heading`}
          className={`text-3xl font-semibold text-primary ${illustration ? "md:col-start-2 md:row-start-1 md:self-end md:text-5xl" : "md:text-4xl"}`}
        >
          {title}
        </h2>
        {illustration && (
          <figure className="resort-plan-preview self-center overflow-hidden rounded-2xl border border-border bg-background shadow-soft md:col-start-1 md:row-span-3 md:row-start-1">
            <div className="overflow-hidden">
              <img
                src={demoImage(illustration.image)}
                alt={illustration.alt}
                loading="lazy"
                className="aspect-[5/4] w-full object-contain"
              />
            </div>
            <figcaption className="bg-deep text-primary-foreground">
              <Link
                href={illustration.href}
                className="flex min-h-14 items-center justify-between gap-3 px-5 py-3 text-sm font-semibold hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
              >
                {illustration.label}
                <ArrowUpRight size={18} className="shrink-0 text-accent" aria-hidden="true" />
              </Link>
            </figcaption>
          </figure>
        )}
        <div
          className={
            illustration
              ? "grid content-start gap-3 md:col-start-2 md:row-start-2"
              : "divide-y divide-border overflow-hidden rounded-xl border border-border bg-background"
          }
        >
          {questions.map(([question, answer]) => (
            <details
              key={question}
              className={
                illustration
                  ? "group rounded-xl border border-border bg-background shadow-sm transition-colors open:border-accent"
                  : "group px-5"
              }
            >
              <summary
                className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl py-3 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden ${illustration ? "px-5" : ""}`}
              >
                {question}
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform group-open:rotate-180 ${illustration ? "size-8 rounded-full bg-accent/15 p-1.5 text-primary group-open:bg-accent" : ""}`}
                  aria-hidden="true"
                />
              </summary>
              <p
                className={`pb-4 text-sm leading-relaxed text-muted-foreground ${illustration ? "px-5" : ""}`}
              >
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
