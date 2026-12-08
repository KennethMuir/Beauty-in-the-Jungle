import type { Metadata } from "next";
import { CategoryContactPage } from "@/components/category-contact-page";

export const metadata: Metadata = {
  title: "Home Décor Enquiry",
  robots: {
    index: false,
    follow: true,
  },
};

export default function HomeDecorContactPage() {
  return <CategoryContactPage kind="home" />;
}
