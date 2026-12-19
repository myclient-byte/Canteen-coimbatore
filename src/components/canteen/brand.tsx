import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Cake,
  Clock3,
  Home,
  Instagram,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Music2,
  Newspaper,
  Phone,
  Star,
  Users,
  Utensils,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  ADDRESS_SHORT,
  EVENT_ENQUIRIES,
  INSTAGRAM_URL,
  MAPS_URL,
  NAV_ITEMS,
  PHONE_COMPACT,
  PHONE_HREF,
  WORKING_HOURS,
  type CanteenPath,
} from "@/components/canteen/data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function CanteenLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label="Canteen Coimbatore circular logo"
      className={cn("shrink-0", className)}
    >
      <circle cx="120" cy="120" r="118" fill="#9E4F36" />
      <circle cx="20" cy="116" r="5" fill="#FFFCFB" />
      <circle cx="220" cy="116" r="5" fill="#FFFCFB" />
      <text
        x="120"
        y="128"
        textAnchor="middle"
        fill="#FFFCFB"
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "38px",
          fontWeight: 700,
          letterSpacing: "0.03em",
        }}
      >
        CANTEEN
      </text>
      <text
        x="120"
        y="151"
        textAnchor="middle"
        fill="#FFFCFB"
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "11.5px",
          fontWeight: 600,
          letterSpacing: "0.22em",
        }}
      >
        COIMBATORE
      </text>
    </svg>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={cn("wordmark", light && "wordmark-light")}>
      <span>CANTEEN</span>
      <small>COIMBATORE</small>
    </span>
  );
}

export function Botanical({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 170"
      fill="none"
      className={cn("pointer-events-none", className)}
    >
      <path d="M18 164C43 128 62 85 78 14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M69 54C45 48 35 34 34 17C53 19 67 32 69 54Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M58 88C80 83 94 68 98 48C77 50 62 65 58 88Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M43 122C22 116 10 101 9 83C29 86 42 100 43 122Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M74 35C89 32 101 22 106 7C90 7 77 18 74 35Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M31 145C51 143 66 132 73 114C53 113 37 125 31 145Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

type HeaderProps = {
  active: CanteenPath;
  preview?: boolean;
  dark?: boolean;
};

const enquiryIcons = {
  birthday: Cake,
  "musical-stage": Music2,
  gathering: Users,
} as const;

export function EventEnquiryButton({
  className,
  label = "Book an Event",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={cn("btn-primary", className)}>
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {label}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md border-olive/15 bg-ivory p-6 text-olive sm:rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl font-semibold text-olive">
            Host at Canteen
          </DialogTitle>
          <DialogDescription className="text-sm text-olive/70">
            Choose what you’re planning — we’ll open WhatsApp with your enquiry ready to send.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-3 flex flex-col gap-3">
          {EVENT_ENQUIRIES.map((item) => {
            const Icon = enquiryIcons[item.id];
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-olive/12 bg-sand/75 p-3.5 text-left transition-colors hover:border-terracotta/45 hover:bg-sand"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terracotta/12 text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-ivory">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-sm font-semibold text-olive">{item.title}</strong>
                  <span className="block text-xs text-olive/65">{item.subtitle}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-terracotta transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
        <p className="mt-2 text-center text-[11px] text-olive/55">
          Direct WhatsApp chat · {PHONE_COMPACT}
        </p>
      </DialogContent>
    </Dialog>
  );
}

export function SiteHeader({ active, preview = false, dark = false }: HeaderProps) {
  if (preview) {
    return (
      <header className={cn("mini-header", dark && "mini-header-dark")}>
        <Link to="/" className="mini-brand" aria-label="Canteen Coimbatore home">
          <CanteenLogo className="mini-logo" />
          <Wordmark light={dark} />
        </Link>
        <nav className="mini-nav" aria-label="Preview navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn("mini-nav-link", active === item.to && "mini-nav-active")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={EVENT_ENQUIRIES[0].href}
          target="_blank"
          rel="noreferrer"
          className="mini-menu-button"
        >
          Book Event <MessageCircle aria-hidden="true" />
        </a>
      </header>
    );
  }

  return (
    <header className={cn("site-header", dark && "site-header-dark")}>
      <div className="site-header-inner">
        <Link to="/" className="flex items-center gap-3" aria-label="Canteen Coimbatore home">
          <CanteenLogo className="h-14 w-14" />
          <Wordmark light={dark} />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn("site-nav-link", active === item.to && "site-nav-active")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <EventEnquiryButton className="hidden lg:inline-flex" />
        <Sheet>
          <SheetTrigger asChild>
            <button className="mobile-menu-trigger lg:hidden" aria-label="Open navigation">
              <MenuIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent className="border-olive/20 bg-olive px-7 text-ivory">
            <SheetHeader>
              <SheetTitle className="text-left text-ivory">
                <CanteenLogo className="mb-4 h-20 w-20" />
                Explore Canteen
              </SheetTitle>
              <SheetDescription className="text-left text-ivory/65">
                Pure vegetarian café in Coimbatore
              </SheetDescription>
            </SheetHeader>
            <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <SheetClose asChild key={item.to}>
                  <Link
                    to={item.to}
                    className={cn("mobile-nav-link", active === item.to && "mobile-nav-active")}
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-8">
              <EventEnquiryButton className="w-full" label="Events & Stage Enquiry" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

const sidebarItems = [
  { label: "Home", to: "/", icon: Home },
  { label: "Menu", to: "/menu", icon: Utensils },
  { label: "Our Story", to: "/our-story", icon: Newspaper },
  { label: "Reviews", to: "/reviews", icon: Star },
  { label: "Visit Us", to: "/visit-us", icon: MapPin },
] as const;

export function ShowcaseSidebar() {
  return (
    <aside className="design-sidebar" aria-label="Canteen brand and page navigation">
      <div className="sidebar-brand">
        <CanteenLogo className="sidebar-logo" />
        <p>PURE VEGETARIAN CAFE</p>
      </div>
      <nav className="sidebar-nav" aria-label="Showcase navigation">
        {sidebarItems.map((item) => (
          <Link key={item.to} to={item.to} className={cn("sidebar-link", item.to === "/" && "sidebar-active")}>
            <item.icon aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-tagline">
        <span>Gather.</span>
        <span>Dine.</span>
        <span>Unwind.</span>
        <i aria-hidden="true" />
      </div>
      <div className="sidebar-photo-wrap">
        <img
          src="/food/green-bhel.jpg"
          alt="A colourful plate at Canteen Coimbatore"
          className="sidebar-photo"
          width={382}
          height={510}
          loading="lazy"
          decoding="async"
        />
      </div>
    </aside>
  );
}

export function InstagramLink({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label="Follow Canteen Coimbatore on Instagram (opens in a new tab)"
    >
      {children ?? (
        <>
          <Instagram aria-hidden="true" /> Follow Us
        </>
      )}
    </a>
  );
}

export function ShowcaseFooter() {
  return (
    <footer className="design-footer">
      <Link to="/" className="footer-wordmark" aria-label="Canteen Coimbatore home">
        <span>CANTEEN</span>
        <small>COIMBATORE</small>
      </Link>
      <a href={MAPS_URL} target="_blank" rel="noreferrer" className="design-footer-item">
        <MapPin aria-hidden="true" /> <span>Pure Vegetarian</span>
      </a>
      <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="design-footer-item">
        <Music2 aria-hidden="true" /> <span>Musical Nights</span>
      </a>
      <InstagramLink className="design-footer-item" />
      <Botanical className="design-footer-botanical" />
    </footer>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-olive text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-3">
          <Link to="/" className="inline-flex" aria-label="Canteen Coimbatore home">
            <Wordmark light />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-ivory/65">
            Good food. Easy evenings. A little time well spent.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <div className="footer-site-link">
              <Leaf aria-hidden="true" />
              <span>Pure vegetarian café</span>
            </div>
            <InstagramLink className="footer-site-link transition-colors hover:text-amber" />
          </div>
        </div>

        <div className="lg:col-span-4">
          <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-amber uppercase">
            Address & Contact
          </h3>
          <div className="flex flex-col gap-4">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-site-link transition-colors hover:text-amber"
            >
              <MapPin aria-hidden="true" />
              <span>{ADDRESS_SHORT}</span>
            </a>
            <a
              href={PHONE_HREF}
              className="footer-site-link transition-colors hover:text-amber"
              aria-label={`Call Canteen Coimbatore on ${PHONE_COMPACT}`}
            >
              <Phone aria-hidden="true" />
              <span>{PHONE_COMPACT}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-amber uppercase">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            Working Hours
          </h3>
          <dl className="divide-y divide-ivory/10 text-sm">
            {WORKING_HOURS.map((entry) => (
              <div
                key={entry.day}
                className="flex items-start justify-between gap-4 py-1.5"
              >
                <dt className="text-ivory/85">
                  <span>{entry.day}</span>
                  {"sublabel" in entry && (
                    <span className="ml-1.5 text-xs text-ivory/55">
                      {entry.sublabel}
                    </span>
                  )}
                </dt>
                <dd className="text-right tabular-nums text-ivory/90">
                  <div>{entry.hours}</div>
                  {"note" in entry && (
                    <div className="text-[11px] text-amber/90">{entry.note}</div>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-ivory/15 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-xs tracking-wide text-ivory/60">
          <span>Designed by</span>
          <img
            src="/designer-logo.png"
            alt="Designer logo"
            className="h-7 w-7 rounded bg-white p-0.5 object-contain"
          />
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  active,
  dark = false,
  children,
}: {
  active: CanteenPath;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("min-h-screen", dark ? "bg-olive" : "bg-ivory")}>
      <SiteHeader active={active} dark={dark} />
      {children}
      <SiteFooter />
    </div>
  );
}
