import type { Metadata } from "next";
import { demoImage } from "@/lib/resort-site";
import Link from "next/link";
import { ArrowUpRight, BedDouble, CheckCircle2, House, PaintRoller, Zap } from "lucide-react";
import { ResortPage } from "@/components/resort-contact";
import { Towers } from "@/components/resort-home";
import { PageQuestions } from "@/components/resort-page-sections";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <ResortPage
      title="Pricing"
      image={demoImage("exterior-elevation")}
      intro="Compare two sample apartment layouts and preview a pricing enquiry."
    >
      <section className="resort-pricing-section" aria-labelledby="apartment-pricing-heading">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <span className="eyebrow">Find your fit</span>
          <h2
            id="apartment-pricing-heading"
            className="mt-3 text-3xl font-semibold text-primary md:text-4xl"
          >
            Apartment Pricing
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Choose a sample layout to open the pricing enquiry form.
          </p>
          <div className="resort-pricing-options">
            <article className="resort-price-option resort-price-option-featured">
              <header className="resort-price-option-heading">
                <span className="resort-price-option-icon">
                  <BedDouble size={23} aria-hidden="true" />
                </span>
                <div>
                  <p>Sample 1 BHK</p>
                  <h3>620 sq. ft.</h3>
                </div>
              </header>
              <p className="resort-price-amount">Pricing preview</p>
              <p className="resort-price-caption">One bedroom with a private balcony</p>
              <dl className="resort-price-facts">
                <div>
                  <dt>Bedrooms</dt>
                  <dd>One</dd>
                </div>
                <div>
                  <dt>Kitchen</dt>
                  <dd>Open plan</dd>
                </div>
                <div>
                  <dt>Outdoor space</dt>
                  <dd>Balcony</dd>
                </div>
              </dl>
              <Link href="/contact?subject=1bhk#enquiry" className="resort-price-enquire">
                Enquire about 1 BHK <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </article>
            <article className="resort-price-option">
              <header className="resort-price-option-heading">
                <span className="resort-price-option-icon">
                  <BedDouble size={23} aria-hidden="true" />
                </span>
                <div>
                  <p>Sample 2 BHK</p>
                  <h3>960 sq. ft.</h3>
                </div>
              </header>
              <p className="resort-price-amount resort-price-on-enquiry">Pricing preview</p>
              <p className="resort-price-caption">Two bedrooms with a separate dining area</p>
              <ul className="resort-price-checks">
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" /> Two bedrooms and two bathrooms
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" /> Space for a separate dining area
                </li>
                <li>
                  <CheckCircle2 size={17} aria-hidden="true" /> Example layout for a larger
                  household
                </li>
              </ul>
              <Link href="/contact?subject=2bhk#enquiry" className="resort-price-enquire">
                Enquire about 2 BHK <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </article>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            The apartment sizes and examples shown here are illustrative.
          </p>
        </div>
      </section>
      <Towers />
      <section className="resort-pricing-support" aria-labelledby="pricing-support-heading">
        <div className="resort-pricing-support-layout mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <h2 id="pricing-support-heading" className="font-semibold text-primary">
            What a Cost Sheet Covers
          </h2>
          <dl className="resort-pricing-support-grid">
            <div data-scroll-card>
              <dt>
                <span className="resort-pricing-support-icon">
                  <House size={22} aria-hidden="true" />
                </span>
                Maintenance
              </dt>
              <dd>
                <strong>Shared services</strong>
                <p>Shared-area cleaning, landscaping and upkeep.</p>
              </dd>
            </div>
            <div data-scroll-card>
              <dt>
                <span className="resort-pricing-support-icon">
                  <Zap size={22} aria-hidden="true" />
                </span>
                Optional extras
              </dt>
              <dd>
                <strong>Separate line items</strong>
                <p>Parking and fit-out upgrades are common examples.</p>
              </dd>
            </div>
            <div data-scroll-card>
              <dt>
                <span className="resort-pricing-support-icon">
                  <PaintRoller size={22} aria-hidden="true" />
                </span>
                Included finishes
              </dt>
              <dd>
                <strong>Standard fittings</strong>
                <p>Check which flooring, fixtures and kitchen fittings are included.</p>
              </dd>
            </div>
          </dl>
          <Link
            href="/contact?subject=pricing#enquiry"
            className="resort-pricing-support-action resort-action bg-accent text-accent-foreground"
          >
            Preview a Cost Sheet Enquiry <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <PageQuestions
        id="pricing-questions"
        title="Pricing Questions"
        illustration={{
          image: "haven-blueprint",
          alt: "3D floor plan showing the living area, bedroom and balcony of the sample 1 BHK",
          href: "/plans-and-specs#one-bedroom-plan",
          label: "View the sample 1 BHK plan",
        }}
        questions={[
          [
            "Are these live prices?",
            "The layouts and sizes are illustrative. This demo shows how you could compare options and ask for a price for a specific layout.",
          ],
          [
            "How do I compare the two layouts?",
            "Pick the 1 BHK or 2 BHK under Apartment Pricing to preview an enquiry for that layout. The comparison above lists the sample areas and room arrangements.",
          ],
          [
            "What happens when I preview an enquiry?",
            "The form prepares a sample enquiry on the page using the details you enter.",
          ],
        ]}
      />
    </ResortPage>
  );
}
