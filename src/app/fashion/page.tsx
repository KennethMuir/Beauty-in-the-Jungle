import type { Metadata } from "next";
import { CategoryPage } from "@/components/category-page";

export const metadata: Metadata = {
  title: "Fashion & Personal Style",
  description:
    "Explore fashion and personal style at Beauty in the Jungle. Discover expressive looks and thoughtful styling for individual taste.",
  alternates: {
    canonical: "/fashion",
  },
  openGraph: {
    title: "Fashion | Beauty in the Jungle",
    description:
      "Discover expressive fashion and personal style.",
    url: "/fashion",
    images: [
      {
        url: "/images/contact-fashion.jpg",
        alt: "Fashion and personal style at Beauty in the Jungle",
      },
    ],
  },
};

export default function FashionPage() {
  return <CategoryPage category="fashion" />;
}
