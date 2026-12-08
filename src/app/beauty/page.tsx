import type { Metadata } from "next";
import { BeautyServicesPage } from "@/components/beauty-services-page";

export const metadata: Metadata = {
  title: "Beauty Treatments in Naivasha",
  description:
    "Explore beauty treatments at Beauty in the Jungle, including facials, waxing, massages, body scrubs, manicure and pedicure. Find your moment of care.",
  alternates: {
    canonical: "/beauty",
  },
  openGraph: {
    title: "Beauty Treatments | Beauty in the Jungle",
    description:
      "Explore beauty treatments and discover your next moment of care.",
    url: "/beauty",
    images: [
      {
        url: "/images/contact-beauty.jpg",
        alt: "Beauty treatments at Beauty in the Jungle",
      },
    ],
  },
};

export default function BeautyPage() {
  return <BeautyServicesPage />;
}
