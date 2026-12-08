import type { Metadata } from "next";
import "./globals.css";
import { Storefront } from "@/components/storefront";

const siteUrl = "https://www.beautyinthejungle.com";
const defaultSocialImage = "/images/contact-beauty.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Beauty in the Jungle | Beauty, Fashion & Home Décor",
    template: "%s | Beauty in the Jungle",
  },
  description:
    "Discover Beauty in the Jungle, a luxury boutique offering beauty treatments, expressive fashion and considered home décor in Naivasha, Kenya.",
  applicationName: "Beauty in the Jungle",
  keywords: [
    "Beauty in the Jungle",
    "beauty treatments in Naivasha",
    "facials in Naivasha",
    "waxing in Naivasha",
    "massage in Naivasha",
    "manicure and pedicure",
    "fashion",
    "home décor",
    "Kenya beauty boutique",
  ],
  category: "beauty and lifestyle",
  authors: [{ name: "Beauty in the Jungle" }],
  creator: "Beauty in the Jungle",
  publisher: "Beauty in the Jungle",
  openGraph: {
    siteName: "Beauty in the Jungle",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: defaultSocialImage,
        width: 2400,
        height: 1600,
        alt: "Beauty in the Jungle beauty and lifestyle boutique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [defaultSocialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const businessStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Beauty in the Jungle",
      url: siteUrl,
      inLanguage: "en-KE",
    },
    {
      "@type": "BeautySalon",
      name: "Beauty in the Jungle",
      url: siteUrl,
      image: `${siteUrl}${defaultSocialImage}`,
      description:
        "A beauty boutique offering waxing, facials, massages, body scrubs, and manicure and pedicure treatments.",
      telephone: "+254722249414",
      areaServed: [
        {
          "@type": "City",
          name: "Naivasha",
        },
        {
          "@type": "Country",
          name: "Kenya",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Beauty Treatments",
        itemListElement: [
          "Waxing",
          "Facials",
          "Massages",
          "Body Scrub",
          "Manicure and Pedicure",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
          },
        })),
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Storefront>{children}</Storefront>
      </body>
    </html>
  );
}
