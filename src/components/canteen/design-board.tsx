import type { ReactNode } from "react";

import { ShowcaseFooter, ShowcaseSidebar } from "@/components/canteen/brand";
import type { MenuCategory } from "@/components/canteen/data";
import {
  HomeContent,
  MenuContent,
  ReviewsContent,
  StoryContent,
  VisitContent,
} from "@/components/canteen/pages";
import { cn } from "@/lib/utils";

function PagePanel({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <section className={cn("page-panel", className)} aria-label={`${label} preview`}>
      <div className="panel-tab">{label}</div>
      <div className="panel-body">{children}</div>
    </section>
  );
}

export function DesignBoard({
  menuCategory,
  onMenuCategoryChange,
}: {
  menuCategory: MenuCategory;
  onMenuCategoryChange: (category: MenuCategory) => void;
}) {
  return (
    <main className="design-preview-page">
      <h1 className="sr-only">Canteen Coimbatore website design preview</h1>
      <div className="design-board">
        <ShowcaseSidebar />
        <div className="design-panels">
          <div className="design-top-row">
            <PagePanel label="Home Page" className="panel-home">
              <HomeContent preview />
            </PagePanel>
            <PagePanel label="Visit Us Page" className="panel-visit">
              <VisitContent preview />
            </PagePanel>
          </div>
          <div className="design-bottom-row">
            <PagePanel label="Our Story Page" className="panel-story">
              <StoryContent preview />
            </PagePanel>
            <PagePanel label="Menu Page" className="panel-menu">
              <MenuContent preview category={menuCategory} onCategoryChange={onMenuCategoryChange} />
            </PagePanel>
            <PagePanel label="Reviews Page" className="panel-reviews">
              <ReviewsContent preview />
            </PagePanel>
          </div>
        </div>
        <ShowcaseFooter />
      </div>
    </main>
  );
}
