import { createFileRoute } from "@tanstack/react-router";

import { StoryContent } from "@/components/canteen/pages";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story | Canteen Coimbatore" },
      {
        name: "description",
        content:
          "Discover Canteen Coimbatore: thoughtful spaces, vegetarian food and unhurried evenings together in R.S. Puram.",
      },
      { property: "og:title", content: "Our Story | Canteen Coimbatore" },
      {
        property: "og:description",
        content: "A pure vegetarian café made for good food, unhurried conversations and memorable evenings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return <StoryContent />;
}
