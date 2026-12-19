import { createFileRoute } from "@tanstack/react-router";

import { VisitContent } from "@/components/canteen/pages";

export const Route = createFileRoute("/visit-us")({
  head: () => ({
    meta: [
      { title: "Visit Us | Canteen Coimbatore" },
      {
        name: "description",
        content:
          "Visit Canteen Coimbatore at 67 Venkatasamy Road West, R.S. Puram. Open every day, 10 AM–10 PM.",
      },
      { property: "og:title", content: "Visit Us | Canteen Coimbatore" },
      {
        property: "og:description",
        content: "Find Canteen Coimbatore in R.S. Puram. Open every day, 10 AM–10 PM. Call 095972 71855.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return <VisitContent />;
}
