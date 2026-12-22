import type { Metadata } from "next";
import { demoImage } from "@/lib/resort-site";
import { BookVisit, EnquiryForm, ResortPage } from "@/components/resort-contact";
import { ArrowUpRight, MapPin } from "lucide-react";

export const metadata: Metadata = { title: "Contact Us" };

const mapQuery = encodeURIComponent("Sector 62, Noida, Uttar Pradesh 201309, India");

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { subject } = await searchParams;

  return (
    <ResortPage
      title="Contact Us"
      image={demoImage("living-room")}
      intro="Preview an enquiry about a floor plan, pricing or a sample visit."
    >
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
        <EnquiryForm subject={subject} />
      </div>
      <BookVisit />
      <section
        id="project-location"
        aria-labelledby="project-location-heading"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-12 md:px-6 md:pb-16"
      >
        <div className="grid overflow-hidden rounded-2xl border border-border bg-secondary md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
          <div className="resort-location-panel relative flex flex-col items-start justify-center p-6 pb-10 md:p-8 md:pb-11 lg:p-10 lg:pb-12">
            <span className="mb-4 inline-grid size-11 place-items-center rounded-lg bg-deep text-accent">
              <MapPin size={21} aria-hidden="true" />
            </span>
            <h2 id="project-location-heading" className="text-3xl font-semibold text-primary">
              Demo Location
            </h2>
            <address className="mt-4 text-sm leading-relaxed text-muted-foreground not-italic">
              <strong className="block text-base text-primary">Sector 62, Noida</strong>
              Gautam Buddh Nagar, Uttar Pradesh 201309, India
            </address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="resort-action mt-5 bg-deep text-primary-foreground"
            >
              Open in Google Maps <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.openstreetmap.org/copyright"
              className="absolute right-3 bottom-2 text-[11px] text-muted-foreground underline-offset-2 hover:underline"
            >
              © OpenStreetMap contributors
            </a>
          </div>
          <iframe
            src={`https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`}
            title="Area map of Sector 62, Noida"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-72 w-full bg-card md:h-full md:min-h-80"
          />
        </div>
      </section>
    </ResortPage>
  );
}
