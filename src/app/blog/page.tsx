import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { demoImage } from "@/lib/resort-site";
import { ResortPage } from "@/components/resort-contact";
import { LatestInsights } from "@/components/resort-client-content";
import { PageFeature, PageQuestions } from "@/components/resort-page-sections";

export const metadata: Metadata = { title: "Insights" };

export default function BlogPage() {
  return (
    <ResortPage
      title="Homebuyer Insights"
      image={demoImage("living-furnished")}
      intro="Read short guides to floor plans, apartment layouts and what to look for on a visit."
    >
      <LatestInsights />
      <PageFeature
        id="floor-plan-walkthrough"
        title="Try Reading a Floor Plan"
        description="Start at the entrance of the sample 1 BHK and trace your route to the kitchen, bedroom and balcony. Then check how much space is left around the furniture and doorways."
        image="haven-blueprint"
        alt="Furnished cutaway of the sample one-bedroom apartment"
        reverse
      >
        <Link
          href="/plans-and-specs#one-bedroom-plan"
          className="resort-action mt-5 bg-deep text-primary-foreground"
        >
          Open the sample floor plan <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </PageFeature>
      <PageFeature
        id="apartment-visit-guide"
        title="Prepare for an Apartment Visit"
        description="Bring a short list of what matters most to you. Walk the route from the entrance, look at daylight in the rooms you use most, and ask which fittings are included."
        image="exterior-approach"
        alt="Architectural view of a landscaped path leading toward the residences"
      >
        <Link
          href="/blog/what-to-check-on-a-site-visit"
          className="resort-action mt-5 bg-deep text-primary-foreground"
        >
          Read the site visit guide <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </PageFeature>
      <PageQuestions
        id="homebuyer-questions"
        title="Common Apartment Questions"
        questions={[
          [
            "What should I compare besides floor area?",
            "Check room widths, storage, window placement and how people move between rooms. Two homes with similar floor areas can feel quite different.",
          ],
          [
            "How can I compare finishes from photos?",
            "Use the photos to make a shortlist, then check the sample specifications for the materials shown in the kitchen, bathrooms and floors.",
          ],
          [
            "What should I check in shared spaces?",
            "Follow the routes you would use most, from the entrance to the lift, parking and outdoor areas.",
          ],
        ]}
      />
    </ResortPage>
  );
}
