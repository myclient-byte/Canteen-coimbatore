import { ArrowRight, ChevronLeft, ChevronRight, Smile } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import type { MenuCategory } from "@/components/canteen/data";
import {
  MENU_BOOK_PAGES,
  MENU_CHAPTERS,
  type DietaryTag,
  type MenuBookPage,
  type MenuChapterId,
} from "@/components/canteen/menu-book-data";
import { cn } from "@/lib/utils";

function DietaryBadge({ tag }: { tag: DietaryTag }) {
  if (tag === "C") {
    return (
      <span className="menu-badge menu-badge-c" title="Canteen Signature" aria-label="Canteen Signature">
        C
      </span>
    );
  }
  if (tag === "J") {
    return (
      <span className="menu-badge menu-badge-j" title="Jain Option Available" aria-label="Jain Option Available">
        J
      </span>
    );
  }
  return (
    <span className="menu-badge menu-badge-k" title="Kids Favourite" aria-label="Kids Favourite">
      <Smile aria-hidden="true" />
    </span>
  );
}

function MenuPageSheet({ page }: { page: MenuBookPage }) {
  return (
    <article
      key={page.id}
      className={cn("menu-book-sheet", `menu-sheet-${page.theme}`)}
      aria-label={`${page.chapterLabel}: ${page.title}`}
    >
      <div className="menu-book-rings" aria-hidden="true">
        <span />
        <span />
      </div>

      <header className="menu-sheet-header">
        <p className="menu-sheet-chapter">{page.chapterLabel}</p>
        <h2>{page.title}</h2>
        <span className="menu-sheet-rule" aria-hidden="true" />
        {page.timing && <p className="menu-sheet-timing">{page.timing}</p>}
      </header>

      <div className={cn("menu-sheet-grid", page.groups.length === 1 && "menu-sheet-grid-single")}>
        {page.groups.map((group, idx) => (
          <section className="menu-sheet-group" key={group.heading ?? idx}>
            {group.heading && <h3>{group.heading}</h3>}
            <ul className="menu-sheet-list">
              {group.items.map((item) => (
                <li className="menu-sheet-item" key={item.name}>
                  <div className="menu-sheet-item-top">
                    <div className="menu-sheet-name-wrap">
                      <span className="menu-sheet-name">{item.name}</span>
                      {item.note && <span className="menu-sheet-note">({item.note})</span>}
                      {item.tags?.map((tag) => (
                        <DietaryBadge key={tag} tag={tag} />
                      ))}
                    </div>
                    {typeof item.price === "number" && (
                      <span className="menu-sheet-price">₹{item.price}</span>
                    )}
                  </div>
                  {item.description && <p className="menu-sheet-desc">{item.description}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {page.footnote && <p className="menu-sheet-footnote">{page.footnote}</p>}

      <footer className="menu-sheet-legend" aria-label="Menu key">
        <span>
          <DietaryBadge tag="C" /> Canteen Signature
        </span>
        <span>
          <DietaryBadge tag="K" /> Kids Favourite
        </span>
        <span>
          <DietaryBadge tag="J" /> Jain Option Available
        </span>
      </footer>
    </article>
  );
}

const foodGalleryItems: {
  id: string;
  src: string;
  title: string;
  chapter: string;
  category: Exclude<MenuCategory, "all">;
}[] = [
  {
    id: "quarter-to-unwind",
    src: "/food/quarter-to-unwind.jpg",
    title: "A Quarter to Unwind",
    chapter: "Sips & Pauses",
    category: "drinks",
  },
  {
    id: "herb-garlic-pizza",
    src: "/food/herb-garlic-pizza.jpg",
    title: "Italian Herb & Garlic Pizza",
    chapter: "The Slow Mains",
    category: "food",
  },
  {
    id: "elaichi-chai",
    src: "/food/elaichi-chai.jpg",
    title: "Elaichi Chai",
    chapter: "Sips & Pauses",
    category: "drinks",
  },
  {
    id: "grilled-sandwich",
    src: "/food/grilled-sandwich.jpg",
    title: "Grilled Cheese Sandwich",
    chapter: "Small Comforts",
    category: "food",
  },
  {
    id: "bhel-puri",
    src: "/food/bhel-puri.jpg",
    title: "Agra Ki Bhel Puri",
    chapter: "Plates to Share",
    category: "food",
  },
  {
    id: "chocolate-waffle",
    src: "/food/chocolate-waffle.jpg",
    title: "Belgian Waffle",
    chapter: "Sweet Pauses",
    category: "food",
  },
  {
    id: "dahi-papdi-chaat",
    src: "/food/dahi-papdi-chaat.jpg",
    title: "Dahi Papdi Chaat",
    chapter: "Plates to Share",
    category: "food",
  },
  {
    id: "sev-puri",
    src: "/food/sev-puri.jpg",
    title: "Bombay Ki Sev Puri",
    chapter: "Plates to Share",
    category: "food",
  },
  {
    id: "classic-vada-pav",
    src: "/food/classic-vada-pav.jpg",
    title: "Classic Vada Pav",
    chapter: "Plates to Share",
    category: "food",
  },
  {
    id: "creamy-pasta",
    src: "/food/creamy-pasta.jpg",
    title: "Alfredo Penne Pasta",
    chapter: "The Slow Mains",
    category: "food",
  },
  {
    id: "masala-vada-pav",
    src: "/food/masala-vada-pav.jpg",
    title: "Special Vada Pav",
    chapter: "Plates to Share",
    category: "food",
  },
  {
    id: "green-bhel",
    src: "/food/green-bhel.jpg",
    title: "Canteen Bhel Puri",
    chapter: "Plates to Share",
    category: "food",
  },
];

function FoodPhotoGallery({ category }: { category: MenuCategory }) {
  const items =
    category === "all"
      ? foodGalleryItems
      : foodGalleryItems.filter((item) => item.category === category);

  return (
    <section className="food-gallery-section" aria-labelledby="food-gallery-heading">
      <div className="food-gallery-header">
        <p className="food-gallery-kicker">From Our Kitchen</p>
        <h2 id="food-gallery-heading">On the Table at Canteen</h2>
        <span className="food-gallery-rule" aria-hidden="true" />
      </div>

      <div className={cn("food-gallery-grid", items.length <= 2 && "food-gallery-grid-compact")}>
        {items.map((item) => (
          <figure className="food-gallery-card" key={item.id}>
            <div className="food-gallery-media">
              <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
            </div>
            <figcaption className="food-gallery-caption">
              <span className="food-gallery-chapter">{item.chapter}</span>
              <h3>{item.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function MenuCoverSheet({ onOpen }: { onOpen: () => void }) {
  return (
    <article className="menu-book-sheet menu-sheet-cover" aria-label="Canteen Coimbatore Menu Book Cover">
      <div className="menu-book-rings" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="menu-cover-inner">
        <img
          src="/canteen-sketch.jpg"
          alt="Hand-drawn illustration of the Canteen Coimbatore café facade"
          className="menu-cover-sketch"
        />

        <div className="menu-cover-poem">
          <p>
            Life, much like a beautiful melody,
            <br />
            isn’t just about the notes played, but also
            <br />
            about the pauses in between.
          </p>
          <p>
            In our constant pursuit of progress,
            <br />
            we often forget the profound importance
            <br />
            of these quiet moments.
          </p>
          <p>
            Just as a composer uses rests to give impact
            <br />
            to the next phrase, pauses in
            <br />
            life allow us to gather our thoughts, appreciate
            <br />
            the journey, and prepare for what’s next.
            <br />
            They aren’t empty spaces; they are moments of
          </p>
          <p className="menu-cover-emphasis">reflection, rejuvenation, and redirection.</p>
          <p>
            Embrace the stillness. Let the quiet moment nourish your soul,
            <br />
            offer new perspectives, and remind you that sometimes the most
            <br />
            profound growth happens when you simply pause.
          </p>
        </div>

        <div className="menu-cover-brand" aria-label="Canteen Coimbatore">
          <div className="menu-cover-wordmark">
            <span aria-hidden="true">•</span>
            <strong>CANTEEN</strong>
            <span aria-hidden="true">•</span>
          </div>
          <small>COIMBATORE</small>
        </div>

        <button type="button" onClick={onOpen} className="btn-primary menu-cover-cta">
          Open the Menu <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function MenuBook({ category }: { category: MenuCategory }) {
  const showCover = category === "all";

  const filteredPages = useMemo(
    () =>
      category === "all"
        ? MENU_BOOK_PAGES
        : MENU_BOOK_PAGES.filter((page) => page.category === category),
    [category],
  );

  const visibleChapters = useMemo(
    () =>
      category === "all"
        ? MENU_CHAPTERS
        : MENU_CHAPTERS.filter((chapter) => chapter.category === category),
    [category],
  );

  const totalPages = filteredPages.length + (showCover ? 1 : 0);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    setPageIndex(0);
  }, [category]);

  const safeIndex = Math.min(pageIndex, Math.max(totalPages - 1, 0));
  const isCover = showCover && safeIndex === 0;
  const contentIndex = showCover ? safeIndex - 1 : safeIndex;
  const currentPage = !isCover ? filteredPages[contentIndex] : undefined;

  if (!isCover && !currentPage) return null;

  const jumpToChapter = (chapterId: MenuChapterId) => {
    const idx = filteredPages.findIndex((page) => page.chapterId === chapterId);
    if (idx !== -1) setPageIndex(showCover ? idx + 1 : idx);
  };

  return (
    <section className="menu-book-wrap" aria-label="Canteen Coimbatore interactive menu book">
      <div className="menu-book-tabs" role="tablist" aria-label="Menu chapters">
        {showCover && (
          <button
            type="button"
            role="tab"
            aria-selected={isCover}
            onClick={() => setPageIndex(0)}
            className={cn(
              "menu-book-tab menu-tab-cover",
              isCover && "menu-book-tab-active",
            )}
          >
            Cover
          </button>
        )}
        {visibleChapters.map((chapter) => {
          const isActive = !isCover && currentPage?.chapterId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => jumpToChapter(chapter.id)}
              className={cn(
                "menu-book-tab",
                `menu-tab-${chapter.theme}`,
                isActive && "menu-book-tab-active",
              )}
            >
              {chapter.label}
            </button>
          );
        })}
      </div>

      <div className="menu-book-frame">
        {isCover ? (
          <MenuCoverSheet onOpen={() => setPageIndex(1)} />
        ) : (
          currentPage && <MenuPageSheet page={currentPage} />
        )}
      </div>

      <div className="menu-book-controls">
        <button
          type="button"
          className="menu-book-nav-btn"
          onClick={() => setPageIndex((prev) => Math.max(0, prev - 1))}
          disabled={safeIndex === 0}
          aria-label="Previous menu page"
        >
          <ChevronLeft aria-hidden="true" /> Prev
        </button>

        <div className="menu-book-dots" aria-label={`Page ${safeIndex + 1} of ${totalPages}`}>
          <span className="menu-book-counter">
            {isCover ? "Cover" : `Page ${safeIndex + 1} of ${totalPages}`}
          </span>
          <div className="menu-book-dot-row">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const label =
                showCover && idx === 0
                  ? "Cover"
                  : filteredPages[showCover ? idx - 1 : idx]?.title ?? `Page ${idx + 1}`;
              return (
                <button
                  key={`${idx}-${label}`}
                  type="button"
                  onClick={() => setPageIndex(idx)}
                  className={cn("menu-book-dot", idx === safeIndex && "menu-book-dot-active")}
                  aria-label={`Go to ${label}`}
                />
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="menu-book-nav-btn"
          onClick={() => setPageIndex((prev) => Math.min(totalPages - 1, prev + 1))}
          disabled={safeIndex >= totalPages - 1}
          aria-label="Next menu page"
        >
          Next <ChevronRight aria-hidden="true" />
        </button>
      </div>

      <FoodPhotoGallery category={category} />
    </section>
  );
}
