import type { Metadata } from "next";
import "./globals.css";
import { Storefront } from "@/components/storefront";

export const metadata: Metadata = {
  title: "Beauty in the Jungle | Discover Your Wild Side",
  description: "A luxury tropical boutique for beauty, considered home decor and expressive fashion.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Storefront>{children}</Storefront></body></html>;
}
