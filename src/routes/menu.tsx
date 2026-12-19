import { createFileRoute } from "@tanstack/react-router";

import { normalizeMenuCategory } from "@/components/canteen/data";
import { MenuContent } from "@/components/canteen/pages";

export const Route = createFileRoute("/menu")({
  validateSearch: (search): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () => ({
    meta: [
      { title: "Menu | Canteen Coimbatore" },
      {
        name: "description",
        content: "Ask Canteen Coimbatore about today's verified pure vegetarian food and drinks selection.",
      },
      { property: "og:title", content: "Menu | Canteen Coimbatore" },
      {
        property: "og:description",
        content: "Explore menu sections and call Canteen Coimbatore for today's food and drinks selection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = normalizeMenuCategory(search.category);
  return (
    <MenuContent
      category={category}
      onCategoryChange={(nextCategory) =>
        navigate({ to: ".", search: { category: nextCategory }, replace: true })
      }
    />
  );
}
