import { createFileRoute } from "@tanstack/react-router";

import { DesignBoard } from "@/components/canteen/design-board";
import { normalizeMenuCategory } from "@/components/canteen/data";

export const Route = createFileRoute("/design-preview")({
  validateSearch: (search): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () => ({
    meta: [
      { title: "Design Preview | Canteen Coimbatore" },
      {
        name: "description",
        content:
          "The complete Canteen Coimbatore website presented as a five-page branded design showcase.",
      },
      { property: "og:title", content: "Design Preview | Canteen Coimbatore" },
      {
        property: "og:description",
        content: "Explore Canteen Coimbatore's Home, Menu, Our Story, Reviews and Visit Us designs together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignPreviewPage,
});

function DesignPreviewPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <DesignBoard
      menuCategory={normalizeMenuCategory(search.category)}
      onMenuCategoryChange={(category) =>
        navigate({ to: ".", search: { category }, replace: true })
      }
    />
  );
}
