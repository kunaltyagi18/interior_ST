import type { Metadata } from "next";
import { demoImage } from "@/lib/resort-site";
import { ResortPage } from "@/components/resort-contact";
import { FloorPlans } from "@/components/resort-home";

export const metadata: Metadata = { title: "Plans & Specifications" };

export default function FloorPlansPage() {
  return (
    <ResortPage
      title="Plans & Specifications"
      image={demoImage("living-and-kitchen")}
      intro="Explore sample 1 and 2 BHK layouts, illustrated finishes and the courtyard site plan."
    >
      <nav
        aria-label="On this page"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-4 text-sm font-semibold text-primary md:px-6"
      >
        <a className="hover:underline" href="#residence">
          Apartment options
        </a>
        <a className="hover:underline" href="#one-bedroom-plan">
          1 BHK floor plan
        </a>
        <a className="hover:underline" href="#building-specifications">
          Building specs
        </a>
        <a className="hover:underline" href="#site-plan">
          Site plan
        </a>
      </nav>
      <FloorPlans compact showFeatured={false} showPublishedDetails />
    </ResortPage>
  );
}
