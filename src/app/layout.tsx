import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { brand, demoAsset, demoImage } from "@/lib/resort-site";
import "../styles.css";

export const metadata: Metadata = {
  title: { default: brand, template: "%s | " + brand },
  icons: { icon: { url: demoAsset("st-residence-tab.png"), type: "image/png", sizes: "96x96" } },
  openGraph: { type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const mediaStyles = {
    "--apartment-sketch": `url("${demoImage("apartment-sketch", 1440)}")`,
    "--construction-sketch": `url("${demoImage("mivan-construction-sketch", 1440)}")`,
    "--pricing-sketch": `url("${demoImage("pricing-floorplan-sketch", 1440)}")`,
    "--tour-background": `url("${demoImage("living-furnished", 1120)}")`,
    "--tour-background-compact": `url("${demoImage("living-furnished", 480)}")`,
  } as CSSProperties;

  return (
    <html lang="en" data-scroll-behavior="smooth" style={mediaStyles}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=DM+Sans:wght@400..750&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
