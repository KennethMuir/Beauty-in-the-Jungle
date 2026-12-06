import type { Metadata } from "next";
import { AboutIsabelPage } from "@/components/about-isabel-page";

export const metadata: Metadata = {
  title: "Meet Isabel Njoki | Beauty in the Jungle",
  description: "Meet Isabel Njoki — beauty professional, trained groomer and creative stylist with a love for fashion and beautiful spaces in Naivasha.",
};

export default function AboutPage() {
  return <AboutIsabelPage />;
}
