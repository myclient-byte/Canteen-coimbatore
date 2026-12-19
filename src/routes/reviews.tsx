import { createFileRoute } from "@tanstack/react-router";

import { ReviewsContent } from "@/components/canteen/pages";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews | Canteen Coimbatore" },
      {
        name: "description",
        content:
          "See Canteen Coimbatore's 4.2 out of 5 Google rating from 213 reviews and open the genuine Google listing.",
      },
      { property: "og:title", content: "Reviews | Canteen Coimbatore" },
      {
        property: "og:description",
        content: "Canteen Coimbatore is rated 4.2 out of 5 from 213 Google reviews.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return <ReviewsContent />;
}
