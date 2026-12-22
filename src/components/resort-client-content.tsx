import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { brand, demoImage } from "@/lib/resort-site";
import { resortArticles } from "@/lib/resort-articles";
import { ResidenceWordmark } from "@/components/residence-wordmark";

export function LatestInsights() {
  return (
    <section id="latest-insights" className="resort-insights-section scroll-mt-20">
      <div className="mx-auto max-w-[82rem] px-4 py-12 md:px-6 md:py-16">
        <div className="mb-7">
          <h2 className="text-3xl font-semibold text-primary md:text-4xl">Homebuyer Guides</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {resortArticles.map((article) => (
            <article key={article.slug} className="resort-insight-card">
              <Link
                href={"/blog/" + article.slug}
                className="resort-insight-cover"
                aria-label={"Read " + article.title}
              >
                <img src={demoImage(article.image)} alt={article.title} loading="lazy" />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <time
                  dateTime={article.date}
                  className="text-xs font-medium tracking-wide text-[#8b633b]"
                >
                  {article.dateText}
                </time>
                <h3 className="mt-3 text-xl leading-snug font-semibold text-primary">
                  <Link href={"/blog/" + article.slug}>{article.title}</Link>
                </h3>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={article.avatar}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-full object-cover"
                      loading="lazy"
                    />
                    <span className="text-xs font-medium text-muted-foreground">
                      {article.author}
                    </span>
                  </div>
                  <Link
                    href={"/blog/" + article.slug}
                    aria-label={"Read " + article.title}
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-[#e6d4bd] text-[#88420d] transition-colors hover:bg-[#f8ecd9]"
                  >
                    <ArrowUpRight size={18} aria-hidden="true" />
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

const designDetails = [
  ["Natural light", "Window placement brings daylight into the rooms used most often."],
  ["Clear circulation", "Short routes connect the entrance, living area and private rooms."],
  ["Practical materials", "Sample tiles and worktops illustrate easy-to-clean finishes."],
  ["Shared outdoor space", "Paths and seating help connect the buildings and courtyard."],
  ["Useful storage", "Built-in storage keeps frequently used items close at hand."],
] as const;

export function ProjectStory() {
  return (
    <section id="design-materials" className="resort-client-story scroll-mt-20">
      <div className="mx-auto grid max-w-[82rem] items-center gap-8 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <figure className="resort-client-project-poster">
          <div className="resort-client-project-frame">
            <div className="resort-client-project-brand" aria-label={brand}>
              <ResidenceWordmark />
            </div>
            <img
              className="resort-client-project-render"
              src={demoImage("about-terracotta-aerial")}
              width={880}
              height={1100}
              alt="Aerial view of sandstone apartment buildings with terracotta screens around a courtyard"
              loading="lazy"
            />
            <span className="resort-client-project-visual-label">Architectural visualisation</span>
          </div>
          <figcaption>
            <strong>3</strong>
            <span>
              Sample
              <br />
              Layouts
            </span>
          </figcaption>
        </figure>
        <div className="min-w-0">
          <span className="eyebrow">{brand}</span>
          <h2 className="mt-3 text-3xl font-semibold text-primary md:text-4xl">
            Design &amp; Materials
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Explore how light, circulation and materials come together in the sample layouts. The
            finishes and shared spaces illustrate what to compare in an apartment specification.
          </p>
          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {designDetails.map(([title, description]) => (
              <li key={title} className="flex gap-3 border-t border-[#e6d4bd] pt-4">
                <Check size={18} className="mt-0.5 shrink-0 text-[#985b18]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-primary">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/contact#enquiry"
            className="resort-action mt-7 bg-deep text-primary-foreground"
          >
            Preview a visit enquiry <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
