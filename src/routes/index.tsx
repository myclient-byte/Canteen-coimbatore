import { createFileRoute } from "@tanstack/react-router";

import { HomeContent } from "@/components/canteen/pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Canteen Coimbatore | A Place to Pause" },
      {
        name: "description",
        content:
          "Canteen Coimbatore is a pure vegetarian café in R.S. Puram for good food, easy evenings and time well spent.",
      },
      { property: "og:title", content: "Canteen Coimbatore | A Place to Pause" },
      {
        property: "og:description",
        content: "A pure vegetarian café in Coimbatore for good food, easy evenings and memorable gatherings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return <HomeContent />;
}
