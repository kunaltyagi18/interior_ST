import type { Metadata } from "next";
import { brand, demoImage } from "@/lib/resort-site";
import { ResortPage } from "@/components/resort-contact";
import { ProjectStory } from "@/components/resort-client-content";
import { AboutIntro, ExploreResidence, WhyChooseUs } from "@/components/resort-home";

export const metadata: Metadata = { title: "About" };

export default function AboutIntroPage() {
  return (
    <ResortPage
      title="About"
      image={demoImage("about-terracotta-banner")}
      intro={`Get to know ${brand}, a concept for one- and two-bedroom apartments around a shared courtyard.`}
    >
      <AboutIntro />
      <ProjectStory />
      <WhyChooseUs />
      <ExploreResidence />
    </ResortPage>
  );
}
