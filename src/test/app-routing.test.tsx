import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

describe("App routing", () => {
  it("renders the apartment tour and the homepage showcase sections", () => {
    const document = new DOMParser().parseFromString(
      renderToStaticMarkup(<HomePage />),
      "text/html",
    );

    expect(document.querySelector("h1")?.textContent).toBe("Step inside ST Residence.");
    expect(document.querySelector('a[href="#about"]')).not.toBeNull();
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    expect(sections.map((section) => section.id)).toEqual([
      "about",
      "why-choose-us",
      "building-specifications",
      "design-story",
      "gallery",
      "brands",
      "courtyard-pool",
    ]);
    expect(document.querySelector("#why-choose-heading")?.textContent).toBe("Why Choose Us");
    const highlights = document.querySelector("#tour-highlights");
    const tour = document.querySelector('section[aria-label="Apartment tour"]');
    expect(tour).not.toBeNull();
    expect(highlights?.parentElement?.previousElementSibling).toBe(tour);
    expect(highlights?.parentElement?.nextElementSibling?.id).toBe("about");
    expect(highlights?.querySelectorAll('ul:not([aria-hidden="true"]) li')).toHaveLength(6);
    expect(document.querySelectorAll("#building-specifications dt")).toHaveLength(6);
    expect(document.querySelectorAll("#gallery button")).toHaveLength(8);
    expect(document.querySelector('#gallery a[href="/photos"]')?.textContent?.trim()).toBe(
      "Go to Gallery",
    );
    expect(
      document.querySelector('#courtyard-pool a[href="/contact?subject=visit#enquiry"]')
        ?.textContent,
    ).toBe("Plan Your Visit");
    const sources = sections.flatMap((section) =>
      Array.from(section.querySelectorAll("img"), (image) => image.getAttribute("src")),
    );
    expect(new Set(sources).size).toBe(sources.length);
    const rooms = document.querySelectorAll('nav[aria-label="Apartment rooms"] button');
    expect(Array.from(rooms, (button) => button.textContent)).toEqual([
      "Overview",
      "Living",
      "Kitchen",
      "Bath",
      "Bedroom",
      "Balcony",
    ]);
  });
});
