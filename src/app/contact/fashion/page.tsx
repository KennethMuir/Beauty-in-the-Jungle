import type { Metadata } from "next";
import { CategoryContactPage } from "@/components/category-contact-page";

export const metadata: Metadata = {
  title: "Fashion Enquiry",
  robots: {
    index: false,
    follow: true,
  },
};

export default function FashionContactPage() {
  return <CategoryContactPage kind="fashion" />;
}
