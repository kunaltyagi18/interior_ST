import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EnquiryChat } from "@/components/resort-contact";
import { brand, brandIcon } from "@/lib/resort-site";
import "../styles.css";

export const metadata: Metadata = {
  title: { default: brand, template: "%s | " + brand },
  icons: { icon: { url: brandIcon, type: "image/png" } },
  openGraph: { type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=DM+Sans:wght@400..750&display=swap"
        />
      </head>
      <body>
        {children}
        <EnquiryChat />
      </body>
    </html>
  );
}
