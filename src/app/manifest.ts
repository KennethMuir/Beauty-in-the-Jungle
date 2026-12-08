import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beauty in the Jungle",
    short_name: "Beauty in the Jungle",
    description: "Beauty, fashion and considered home décor.",
    start_url: "/beauty",
    display: "standalone",
    background_color: "#f8f5ed",
    theme_color: "#173d2b",
    lang: "en",
  };
}
