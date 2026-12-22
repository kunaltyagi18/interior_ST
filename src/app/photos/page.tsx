import type { Metadata } from "next";
import { brand, demoImage } from "@/lib/resort-site";
import { ResortPage } from "@/components/resort-contact";
import { Gallery } from "@/components/resort-home";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <ResortPage
      title="Gallery"
      image={demoImage("bedroom")}
      intro={`See sample interiors, materials and landscaped spaces at ${brand}.`}
    >
      <Gallery />
    </ResortPage>
  );
}
