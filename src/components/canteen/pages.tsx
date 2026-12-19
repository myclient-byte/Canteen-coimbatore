import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Armchair,
  Clock3,
  CupSoda,
  IceCreamBowl,
  Image as ImageIcon,
  IndianRupee,
  Instagram,
  Leaf,
  MapPin,
  Music2,
  Phone,
  Soup,
  Star,
  Sun,
  Users,
  Utensils,
} from "lucide-react";
import type { ComponentType } from "react";

import { Botanical, InstagramLink, PageShell, SiteHeader } from "@/components/canteen/brand";
import {
  ADDRESS,
  filterMenuSections,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  type MenuCategory,
} from "@/components/canteen/data";
import { GoogleLogo, MapPreview, RatingStars } from "@/components/canteen/shared";
import { MenuBook } from "@/components/canteen/menu-book";
import { GOOGLE_REVIEWS } from "@/components/canteen/reviews-data";
import { cn } from "@/lib/utils";

type PreviewProps = { preview?: boolean };

const homeFeatures = [
  { title: "Pure", subtitle: "Vegetarian", icon: Leaf },
  { title: "Warm", subtitle: "Ambience", icon: Sun },
  { title: "Made for", subtitle: "Gathering", icon: Users },
  { title: "Musical", subtitle: "Evenings", icon: Music2 },
];

function FeatureStrip({ preview = false }: PreviewProps) {
  return (
    <section className={cn("feature-strip", preview && "feature-strip-mini")} aria-label="Café highlights">
      {homeFeatures.map((feature) => (
        <div className="feature-item" key={feature.subtitle}>
          <feature.icon aria-hidden="true" />
          <p>
            {feature.title}
            <span>{feature.subtitle}</span>
          </p>
        </div>
      ))}
    </section>
  );
}

const spaceShowcaseItems = [
  {
    id: "evening-entrance",
    number: "02",
    eyebrow: "The Evening Entrance",
    title: "Glowing Evenings Under the Pergola",
    description:
      "As dusk settles over R.S. Puram, fairy lights shimmer across the glass canopy and lush tropical greenery frames our signature illuminated entrance.",
    image: "/spaces/evening-entrance.jpg",
    alt: "Illuminated Canteen Coimbatore entrance sign with string lights and lush greenery at dusk",
    aspect: "626 / 440",
    portrait: false,
    reverse: true,
  },
  {
    id: "stepped-lounge",
    number: "03",
    eyebrow: "The Stepped Lounge",
    title: "A Cozy Tiered Terracotta Corner",
    description:
      "Sink into plush round cushions beside low wooden tables on our signature stepped terracotta seating — made for long catch-ups and relaxed evenings.",
    image: "/spaces/stepped-lounge.jpg",
    alt: "Tiered terracotta amphitheatre lounge seating with round cushions and low wooden tables",
    aspect: "383 / 459",
    portrait: true,
    reverse: false,
  },
  {
    id: "open-courtyard",
    number: "04",
    eyebrow: "The Open Courtyard",
    title: "Under the Fairy Lights",
    description:
      "Breezy outdoor gravel seating lit by woven hanging lamps and warm pathway lanterns — the ideal spot for unhurried dinners and musical nights.",
    image: "/spaces/open-courtyard.jpg",
    alt: "Open-air courtyard seating with sage chairs, woven pendant lamps, and pathway lanterns at night",
    aspect: "568 / 388",
    portrait: false,
    reverse: true,
  },
  {
    id: "indoor-cafe",
    number: "05",
    eyebrow: "The Indoor Café",
    title: "Warm Timber, Rattan & Daylight",
    description:
      "Classic cane-back chairs, soft rattan chandeliers, and our sage-tiled counter come together in a bright, inviting dining room that feels welcoming all day.",
    image: "/spaces/indoor-cafe.jpg",
    alt: "Indoor café dining room with cane-back wooden chairs, rattan pendant lights, and sage-tiled counter",
    aspect: "580 / 455",
    portrait: false,
    reverse: false,
  },
] as const;

function SpacesShowcaseSection() {
  return (
    <section className="spaces-section" aria-labelledby="spaces-showcase-heading">
      <div className="spaces-inner">
        <div className="spaces-header">
          <p className="spaces-kicker">Inside Canteen</p>
          <h2 id="spaces-showcase-heading">Spaces Made to Linger</h2>
          <span className="spaces-rule" aria-hidden="true" />
          <p className="spaces-intro">
            From glowing evenings under the pergola to cozy stepped seating inside, every corner is
            thoughtfully designed for good food and unhurried company.
          </p>
        </div>

        <article className="spaces-row spaces-row-video">
          <div className="spaces-media-wrap spaces-video-wrap">
            <video
              src="/spaces/showcase-video.mp4"
              aria-label="A glimpse inside Canteen Coimbatore's ambience and spaces"
              width={502}
              height={773}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="spaces-media"
              {...({ loading: "lazy" } as Record<string, string>)}
            />
          </div>
          <div className="spaces-copy">
            <span className="spaces-number">01 · The Atmosphere</span>
            <h3>Feel the Evening Come Alive</h3>
            <p>
              Warm pendant glow, leafy shadows, and the easy rhythm of conversation — step inside
              Canteen Coimbatore and experience the ambience that keeps guests lingering a little
              longer every visit.
            </p>
          </div>
        </article>

        <div className="spaces-diagonal-list">
          {spaceShowcaseItems.map((item) => (
            <article
              key={item.id}
              className={cn(
                "spaces-row",
                item.reverse && "spaces-row-reverse",
                item.portrait && "spaces-row-portrait",
              )}
            >
              <div
                className={cn("spaces-media-wrap", item.portrait && "spaces-media-portrait")}
                style={{ aspectRatio: item.aspect }}
              >
                <img src={item.image} alt={item.alt} loading="lazy" className="spaces-media" />
              </div>
              <div className="spaces-copy">
                <span className="spaces-number">
                  {item.number} · {item.eyebrow}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const customerVideos = [
  { id: "customer-1", src: "/videos/customer-1.mp4", label: "Customer moment 1 at Canteen Coimbatore" },
  { id: "customer-2", src: "/videos/customer-2.mp4", label: "Customer moment 2 at Canteen Coimbatore" },
  { id: "customer-3", src: "/videos/customer-3.mp4", label: "Customer moment 3 at Canteen Coimbatore" },
  { id: "customer-4", src: "/videos/customer-4.mp4", label: "Customer moment 4 at Canteen Coimbatore" },
  { id: "customer-5", src: "/videos/customer-5.mp4", label: "Customer moment 5 at Canteen Coimbatore" },
  { id: "customer-6", src: "/videos/customer-6.mp4", label: "Customer moment 6 at Canteen Coimbatore" },
];

function BelovedCustomersSection() {
  return (
    <section className="beloved-section" aria-labelledby="beloved-customers-heading">
      <div className="beloved-header">
        <h2 id="beloved-customers-heading">Beloved Customers</h2>
        <span className="beloved-rule" aria-hidden="true" />
      </div>
      <div className="beloved-marquee-viewport">
        <div className="beloved-marquee-track">
          {[0, 1].map((copyIndex) => (
            <div
              className="beloved-marquee-group"
              key={copyIndex}
              aria-hidden={copyIndex === 1 ? "true" : undefined}
            >
              {customerVideos.map((video) => (
                <div className="beloved-video-card" key={`${copyIndex}-${video.id}`}>
                  <video
                    src={video.src}
                    aria-label={copyIndex === 0 ? video.label : undefined}
                    width={493}
                    height={823}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="beloved-video"
                    {...({ loading: "lazy" } as Record<string, string>)}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContent({ preview = false }: PreviewProps) {
  const Heading = preview ? "h2" : "h1";
  const content = (
    <>
      <section className={cn("home-hero", preview && "home-hero-mini")}>
        <img
          src="/canteen-exterior.jpg"
          alt="The leafy terracotta exterior of Canteen Coimbatore"
          className="home-hero-image"
          loading="eager"
          fetchPriority={preview ? "auto" : "high"}
        />
        <div className="home-hero-overlay" aria-hidden="true" />
        <div className="home-hero-content">
          <Heading>
            A PLACE
            <br />
            TO PAUSE.
          </Heading>
          <p className="home-hero-lead">
            Good food. Easy evenings.
            <br />
            A little time well spent.
          </p>
          <span className="hero-rule" aria-hidden="true" />
          <p className="home-hero-description">Pure vegetarian café in Coimbatore.</p>
          <div className="home-hero-actions">
            <Link to="/menu" className="btn-primary">
              Explore the Menu <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-quiet"
              title="Visit our Instagram page"
            >
              <Instagram aria-hidden="true" /> Our Page
            </a>
          </div>
        </div>
      </section>
      <FeatureStrip preview={preview} />
      {!preview && <SpacesShowcaseSection />}
      {!preview && <BelovedCustomersSection />}
    </>
  );

  if (preview) {
    return (
      <div className="mini-page home-mini">
        <SiteHeader active="/" preview />
        {content}
      </div>
    );
  }

  return <PageShell active="/">{content}</PageShell>;
}

const visitDetails = [
  { label: "Address", value: ADDRESS, icon: MapPin, href: MAPS_URL },
  { label: "Phone", value: PHONE_DISPLAY, icon: Phone, href: PHONE_HREF },
  { label: "Opening hours", value: "Every day · 10 AM – 10 PM", icon: Clock3 },
  { label: "Price", value: "₹200–400 per person", icon: IndianRupee },
  { label: "Google rating", value: "4.2 / 5 · 213 Google reviews", icon: Star },
];

export function VisitContent({ preview = false }: PreviewProps) {
  const Heading = preview ? "h2" : "h1";
  const content = (
    <main className={cn("visit-content", preview && "visit-content-mini")}>
      <div className="visit-main">
        <div className="visit-copy">
          <Heading>
            Come find
            <br />
            your corner.
          </Heading>
          <p className="visit-script">at CANTEEN</p>
          <div className="visit-details">
            {visitDetails.map((detail) => {
              const text = <span>{detail.value}</span>;
              return (
                <div className="visit-detail" key={detail.label}>
                  <detail.icon aria-hidden="true" />
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel={detail.href.startsWith("http") ? "noreferrer" : undefined}
                      aria-label={detail.href === MAPS_URL ? "Open Canteen address in Google Maps" : `Call Canteen Coimbatore on ${PHONE_DISPLAY}`}
                    >
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="visit-map-column">
          <MapPreview preview={preview} />
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Get Directions <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className={cn("visit-photo-strip", !preview && "visit-photo-strip-single")}>
        <img
          src="/spaces/visit-evening-enhanced.jpg"
          alt="Canteen Coimbatore's illuminated evening entrance with string lights and lush greenery"
          loading={preview ? "eager" : "lazy"}
        />
        {preview && (
          <img
            src="/spaces/indoor-cafe.jpg"
            alt="Canteen Coimbatore's welcoming indoor café counter"
            loading="eager"
          />
        )}
      </div>
      <Botanical className="visit-botanical" />
    </main>
  );

  if (preview) {
    return (
      <div className="mini-page visit-mini">
        <SiteHeader active="/visit-us" preview />
        {content}
      </div>
    );
  }
  return <PageShell active="/visit-us">{content}</PageShell>;
}

const STORY_VIDEO_EMBED_URL =
  "https://drive.google.com/file/d/1QROPIc_j_OOlGUoItK5l7FNwDFfWpp7S/preview";
const STORY_VIDEO_VIEW_URL =
  "https://drive.google.com/file/d/1QROPIc_j_OOlGUoItK5l7FNwDFfWpp7S/view?usp=sharing";

function StoryFilmShowcase() {
  return (
    <section className="story-showcase-section" aria-labelledby="story-video-heading">
      <div className="story-showcase-header">
        <p className="story-kicker">Our Film &amp; Beginnings</p>
        <h2 id="story-video-heading">The Story of Canteen</h2>
        <span className="story-center-rule" aria-hidden="true" />
      </div>

      <div className="story-showcase-grid">
        <div className="story-video-card">
          <div className="story-video-wrap">
            <iframe
              src={STORY_VIDEO_EMBED_URL}
              title="Canteen Coimbatore — Our Story video"
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="lazy"
              className="story-video-el"
            />
          </div>
          <p className="story-video-caption">
            <span>Our journey from empty lot to warm neighborhood pause.</span>
            <a href={STORY_VIDEO_VIEW_URL} target="_blank" rel="noreferrer">
              Drive <ArrowUpRight aria-hidden="true" />
            </a>
          </p>
        </div>

        <figure className="story-group-card">
          <img
            src="/story/team-group.jpg"
            alt="The Canteen Coimbatore team celebrating together at the café"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            Because beginnings feel better together — the people who built Canteen Coimbatore from
            the ground up.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const storyPillars = [
  {
    number: "01",
    title: "From an Empty Site to “A Pause That Feels Like Home.”",
    description:
      "Our café on Venkatasamy Road West in R.S. Puram started as a bare lot and was built hands-on without outsourcing — turning home kitchens into recipe test labs and late-night conversations into floor blueprints.",
  },
  {
    number: "02",
    title: "The Philosophy Behind the Name.",
    description:
      "“Canteen” isn’t about cafeteria trays or rushing through lunch; it is designed as a nostalgic, unhurried neighborhood pause where time slows down and stories brew over chai, filter coffee, and comfort food.",
  },
  {
    number: "03",
    title: "A Kitchen Built for Every Craving.",
    description:
      "Our 100% pure-vegetarian menu (including dedicated Jain and Chaumasa options) pairs nostalgic street-food favorites like Dilli Samosa Chaat and Bombay Masala Toast with wood-fired-style pizzas, pastas, and kullad sherbets.",
  },
  {
    number: "04",
    title: "More Than Dining — A Community Stage.",
    description:
      "Featuring our 50-seat open-air amphitheatre, book corner, and footwear-free relaxation zone — where Saturday evening sing-alongs, open mics, and local workshops (like miniature gardening) turn guests into regulars.",
  },
];

const storyFeatures = [
  { title: "Thoughtful", subtitle: "spaces", icon: Armchair },
  { title: "Vegetarian", subtitle: "by choice", icon: Leaf },
  { title: "Evenings", subtitle: "together", icon: Users },
];

export function StoryContent({ preview = false }: PreviewProps) {
  const Heading = preview ? "h2" : "h1";
  const content = (
    <main className={cn("story-content", preview && "story-content-mini")}>
      <Botanical className="story-botanical story-botanical-top" />
      <div className="story-main">
        <div className="story-copy">
          <Heading>
            Pause here.
            <br />
            Begin again.
          </Heading>
          <span className="story-rule" aria-hidden="true" />
          <p>
            A pure vegetarian café in Coimbatore, made for good food, unhurried conversations and
            memorable evenings.
          </p>
        </div>
        <div className="story-image-wrap">
          <img
            src="/spaces/evening-entrance.jpg"
            alt="Glowing evening entrance of Canteen Coimbatore under string lights and lush greenery"
            loading={preview ? "eager" : "lazy"}
          />
        </div>
      </div>

      {!preview && <StoryFilmShowcase />}

      <div className="story-features">
        {storyFeatures.map((feature) => (
          <article className="story-feature" key={feature.subtitle}>
            <feature.icon aria-hidden="true" />
            <h3>
              {feature.title}
              <span>{feature.subtitle}</span>
            </h3>
          </article>
        ))}
      </div>

      {!preview && (
        <section className="story-pillars-section" aria-labelledby="story-pillars-heading">
          <div className="story-section-header">
            <p className="story-kicker">Our Journey</p>
            <h2 id="story-pillars-heading">How It Came Together</h2>
            <span className="story-center-rule" aria-hidden="true" />
          </div>
          <div className="story-pillars-grid">
            {storyPillars.map((pillar) => (
              <article className="story-pillar-card" key={pillar.number}>
                <span className="story-pillar-number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {preview && (
        <div className="story-photo-strip">
          <img
            src="/spaces/open-courtyard.jpg"
            alt="Outdoor tables glowing under lights at Canteen Coimbatore"
            loading="lazy"
          />
        </div>
      )}
      <Botanical className="story-botanical story-botanical-bottom" />
    </main>
  );

  if (preview) {
    return (
      <div className="mini-page story-mini">
        <SiteHeader active="/our-story" preview />
        {content}
      </div>
    );
  }
  return <PageShell active="/our-story">{content}</PageShell>;
}

const menuIcons: Record<string, ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>> = {
  "small-plates": Soup,
  "cafe-favourites": Utensils,
  "fresh-sips": CupSoda,
  "sweet-finish": IceCreamBowl,
};

type MenuProps = PreviewProps & {
  category: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
};

export function MenuContent({ preview = false, category, onCategoryChange }: MenuProps) {
  const Heading = preview ? "h2" : "h1";
  const sections = filterMenuSections(category);
  const content = (
    <main className={cn("menu-content", preview && "menu-content-mini")}>
      <Botanical className="menu-botanical menu-botanical-left" />
      <Botanical className="menu-botanical menu-botanical-right" />
      <div className="menu-heading-wrap">
        <Heading>
          Something good
          <br />
          is waiting<span>.</span>
        </Heading>
        <i aria-hidden="true" />
      </div>
      <div className="menu-filters" aria-label="Filter menu sections">
        {(["all", "food", "drinks"] as const).map((filter) => (
          <button
            type="button"
            key={filter}
            onClick={() => onCategoryChange(filter)}
            className={cn("menu-filter", category === filter && "menu-filter-active")}
            aria-pressed={category === filter}
          >
            {filter === "all" ? "All" : filter === "food" ? "Food" : "Drinks"}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {sections.length} menu {sections.length === 1 ? "section" : "sections"}.
      </p>
      {preview ? (
        <div className="menu-grid">
          {sections.map((section) => {
            const Icon = menuIcons[section.id] ?? Utensils;
            return (
              <article className="menu-card" key={section.id}>
                <div className="menu-card-visual">
                  <Icon className="menu-card-icon" aria-hidden="true" />
                  <span>
                    <ImageIcon aria-hidden="true" /> Photography coming soon
                  </span>
                </div>
                <h3>{section.label}</h3>
                <p>{section.note}</p>
              </article>
            );
          })}
        </div>
      ) : (
        <MenuBook category={category} />
      )}
      <div className="menu-cta-wrap">
        <a href={PHONE_HREF} className="btn-primary">
          Ask us for today’s menu <ArrowRight aria-hidden="true" />
        </a>
        {!preview && <p>Call {PHONE_DISPLAY} for today’s verified food and drinks selection.</p>}
      </div>
    </main>
  );

  if (preview) {
    return (
      <div className="mini-page menu-mini">
        <SiteHeader active="/menu" preview />
        {content}
      </div>
    );
  }
  return <PageShell active="/menu">{content}</PageShell>;
}

const reviewFeatures = [
  { title: "Good Food", icon: Leaf },
  { title: "A Lovely Ambience", icon: Leaf },
  { title: "Evenings Worth Sharing", icon: Leaf },
];

export function ReviewsContent({ preview = false }: PreviewProps) {
  const Heading = preview ? "h2" : "h1";
  const content = (
    <main className={cn("reviews-content", preview && "reviews-content-mini")}>
      <img
        src="/spaces/visit-evening-enhanced.jpg"
        alt=""
        aria-hidden="true"
        className="reviews-background"
        loading={preview ? "eager" : "lazy"}
      />
      <div className="reviews-overlay" aria-hidden="true" />
      <div className="reviews-inner">
        <div className="reviews-rating">
          <GoogleLogo className="google-logo" />
          <Heading>4.2 / 5</Heading>
          <RatingStars />
          <p>213 Google reviews</p>
        </div>
        <div className="reviews-features">
          {reviewFeatures.map((feature) => (
            <article className="reviews-feature" key={feature.title}>
              <feature.icon aria-hidden="true" />
              <h3>{feature.title}</h3>
            </article>
          ))}
        </div>
        <div className="reviews-actions">
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="btn-primary">
            Read Google Reviews <ArrowUpRight aria-hidden="true" />
          </a>
          <InstagramLink className="reviews-instagram" />
        </div>
      </div>

      {!preview && (
        <section className="reviews-marquee-section" aria-label="Customer Google reviews">
          <div className="reviews-marquee-header">
            <p className="reviews-marquee-kicker">Straight From Google Maps</p>
            <h2>What Our Guests Say</h2>
            <span className="reviews-marquee-rule" aria-hidden="true" />
          </div>
          <div className="reviews-marquee-viewport">
            <div className="reviews-marquee-track">
              {[0, 1].map((copyIndex) => (
                <div
                  className="reviews-marquee-group"
                  key={copyIndex}
                  aria-hidden={copyIndex === 1 ? "true" : undefined}
                >
                  {GOOGLE_REVIEWS.map((review) => (
                    <article className="review-card" key={`${copyIndex}-${review.id}`}>
                      <header className="review-card-header">
                        <span className="review-avatar" aria-hidden="true">
                          {review.author.charAt(0).toUpperCase()}
                        </span>
                        <div className="review-author-wrap">
                          <a
                            href={review.profileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="review-author"
                            tabIndex={copyIndex === 1 ? -1 : undefined}
                          >
                            {review.author}
                          </a>
                          <span className="review-meta">{review.meta}</span>
                        </div>
                        <GoogleLogo className="review-google-mini" />
                      </header>

                      <div className="review-submeta">
                        <span>{review.timeAgo}</span>
                        {review.badge && <span className="review-badge-new">{review.badge}</span>}
                        {review.priceInfo && <span className="review-price">{review.priceInfo}</span>}
                        {review.reaction && <span className="review-reaction">{review.reaction}</span>}
                      </div>

                      <p className="review-text">{review.text}</p>

                      {review.ownerReply && (
                        <div className="review-owner-reply">
                          <div className="review-owner-head">
                            <strong>Canteen Coimbatore</strong>
                            <span>owner · {review.ownerReply.timeAgo}</span>
                          </div>
                          <p>{review.ownerReply.text}</p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <Botanical className="reviews-botanical" />
    </main>
  );

  if (preview) {
    return (
      <div className="mini-page reviews-mini">
        <SiteHeader active="/reviews" preview dark />
        {content}
      </div>
    );
  }
  return <PageShell active="/reviews" dark>{content}</PageShell>;
}
