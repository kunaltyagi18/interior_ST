import type { Metadata } from "next";
import { demoImage } from "@/lib/resort-site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResortPage } from "@/components/resort-contact";
import { resortArticles } from "@/lib/resort-articles";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return resortArticles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: PageProps<"/blog/[slug]">["params"]) {
  const { slug } = await params;
  const article = resortArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = await getArticle(params);
  return { title: article.title };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = await getArticle(params);
  return (
    <ResortPage title={article.title} image={demoImage(article.detailImage)} intro="">
      <article className="resort-article mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#88420d]"
        >
          <ArrowLeft size={16} aria-hidden="true" /> All insights
        </Link>
        <div className="my-6 flex items-center gap-3 border-y border-[#e6d4bd] py-4">
          <img
            src={article.avatar}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-primary">{article.author}</p>
            <time dateTime={article.date} className="text-xs text-muted-foreground">
              {article.dateText}
            </time>
          </div>
        </div>
        <img
          src={demoImage(article.detailImage)}
          alt={article.title}
          className="mb-8 aspect-[16/9] w-full rounded-2xl object-cover"
        />
        {article.sections.map(([heading, paragraph], index) => (
          <section
            key={heading}
            aria-labelledby={`article-section-${index + 1}`}
            className="mb-7 border-t border-border pt-5"
          >
            <h2
              id={`article-section-${index + 1}`}
              className="text-2xl font-semibold text-primary md:text-3xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{paragraph}</p>
            {index === 1 && article.quote && (
              <blockquote className="mt-6 border-l-2 border-[#b57b2c] bg-[#fcf7ef] px-6 py-5">
                <p className="font-serif text-2xl leading-relaxed text-primary">{article.quote}</p>
                <cite className="mt-3 block text-sm text-[#8b633b]">{article.quoteAuthor}</cite>
              </blockquote>
            )}
          </section>
        ))}
        <div className="my-8 grid grid-cols-2 gap-4">
          {article.detailImages.map((image) => (
            <img
              key={image}
              src={demoImage(image)}
              alt="Illustrative residence detail"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          ))}
        </div>
        <Link
          href="/plans-and-specs"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#88420d]"
        >
          Browse the sample floor plans <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </article>
      <section
        aria-labelledby="related-guides-heading"
        className="border-t border-border bg-secondary"
      >
        <div className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
          <h2 id="related-guides-heading" className="text-3xl font-semibold text-primary">
            Related Guides
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {resortArticles
              .filter(({ slug }) => slug !== article.slug)
              .map(({ slug, title }) => (
                <li key={slug}>
                  <Link
                    href={`/blog/${slug}`}
                    className="flex h-full items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-4 text-sm font-semibold text-primary hover:border-accent"
                  >
                    {title} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </ResortPage>
  );
}
