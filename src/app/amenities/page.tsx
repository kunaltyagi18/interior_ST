import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { demoImage } from "@/lib/resort-site";
import { ResortPage } from "@/components/resort-contact";
import { Services } from "@/components/resort-home";
import { PageFeature } from "@/components/resort-page-sections";

export const metadata: Metadata = { title: "Amenities" };

export default function ServicesPage() {
  return (
    <ResortPage
      title="Amenities"
      image={demoImage("amenity-garden")}
      intro="Explore the landscaped courtyard, outdoor fitness area and spaces for families."
    >
      <Services />
      <PageFeature
        id="outdoor-recreation"
        title="Swimming & Outdoor Fitness"
        description="The sample courtyard gives swimming and outdoor exercise their own spaces. The pool terrace has room to sit by the water, while the open-air fitness area is set apart for short workouts."
        image="amenity-gym"
        alt="Outdoor exercise equipment beside a landscaped garden path"
      />
      <PageFeature
        id="family-outdoor-spaces"
        title="Play Areas & Garden Walks"
        description="The play area gives children a dedicated space beside the courtyard. Garden paths link it to places where adults can sit, take a short walk or spend time outdoors."
        image="amenity-play"
        alt="Children’s play area with seating and greenery in the example courtyard"
        reverse
      />
      <PageFeature
        id="arrival-and-access"
        title="Entrances, Parking & Access"
        description="The sample site plan shows how visitors can move from the main entrance and parking bays to the shared paths, building entrances and lift lobbies."
        image="exterior-approach"
        alt="Illustrated arrival path and entrance to the residences"
      >
        <Link
          href="/plans-and-specs#site-plan"
          className="resort-action mt-5 bg-deep text-primary-foreground"
        >
          View the site plan <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </PageFeature>
    </ResortPage>
  );
}
