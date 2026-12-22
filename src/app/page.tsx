import type { Metadata } from "next";
import { Resort } from "@/components/resort-home";
import { brand } from "@/lib/resort-site";

const description = `Walk through a sample 1 BHK at ${brand}, explore the interior gallery and see the courtyard pool.`;

export const metadata: Metadata = {
  title: { absolute: brand + " | Demo Apartments" },
  description,
  openGraph: {
    type: "website",
    title: brand + " | Demo Apartments",
    description,
  },
};

export default function HomePage() {
  return <Resort />;
}
