import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "Home Décor & Beautiful Spaces",
  description:
    "Discover considered home décor and inspiration for beautiful, welcoming spaces with Beauty in the Jungle.",
  alternates: {
    canonical: "/home-decor",
  },
  openGraph: {
    title: "Home Décor | Beauty in the Jungle",
    description:
      "Explore considered home décor and inspiration for beautiful spaces.",
    url: "/home-decor",
    images: [
      {
        url: "/images/contact-home-decor.jpg",
        alt: "Home décor and considered interiors at Beauty in the Jungle",
      },
    ],
  },
};

export default function HomeDecorPage() {
  return <CategoryPage category="home" />;
}
