import type { MetadataRoute } from "next";
import { color } from "@/design/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "वि · V by square.",
    short_name: "वि",
    description: "A therapeutic object concept for leaving nicotine behind. Research stage.",
    start_url: "/",
    display: "standalone",
    background_color: color.paper,
    theme_color: color.oscuro,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
