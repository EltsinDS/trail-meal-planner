import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trail Meal Planner",
    short_name: "Trail Meals",
    lang: "ru",
    start_url: "/preset",
    display: "standalone",
    background_color: "#f8f9fa",
    theme_color: "#166653",
  };
}
