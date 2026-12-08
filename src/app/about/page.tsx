import type { Metadata } from "next";
import { AboutIsabelPage } from "@/components/about-isabel-page";

export const metadata: Metadata = {
  title: "Meet Isabel Njoki",
  description:
    "Meet Isabel Njoki, the creative heart behind Beauty in the Jungle. Discover her journey across beauty, grooming, fashion styling and beautiful spaces.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Meet Isabel Njoki | Beauty in the Jungle",
    description:
      "Discover the story and creative vision behind Beauty in the Jungle.",
    url: "/about",
    images: [
      {
        url: "/images/contact-beauty.jpg",
        alt: "Beauty in the Jungle",
      },
    ],
  },
};

export default function AboutPage() {
  return <AboutIsabelPage />;
}
