import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.toontoneplay.com";
  const routes = ["", "/play", "/practice", "/flashcards", "/privacy-policy", "/terms-of-service", "/cookie-policy"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
