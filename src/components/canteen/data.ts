export const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Our Story", to: "/our-story" },
  { label: "Reviews", to: "/reviews" },
  { label: "Visit Us", to: "/visit-us" },
] as const;

export type CanteenPath = (typeof NAV_ITEMS)[number]["to"];

export const PHONE_DISPLAY = "095972 71855";
export const PHONE_COMPACT = "09597271855";
export const PHONE_HREF = "tel:+919597271855";
export const WHATSAPP_NUMBER = "919597271855";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const EVENT_ENQUIRIES = [
  {
    id: "birthday",
    title: "Birthday Party",
    subtitle: "Private seating, custom food & warm celebrations",
    href: buildWhatsAppUrl(
      "Hi Canteen Coimbatore! I'd like to enquire about hosting a birthday party at your café. Could you share availability and details?",
    ),
  },
  {
    id: "musical-stage",
    title: "Musical Stage / Live Event",
    subtitle: "50-seat amphitheatre, open mics & acoustic evenings",
    href: buildWhatsAppUrl(
      "Hi Canteen Coimbatore! I'd like to enquire about booking your musical stage / amphitheatre for a live event. Could you share availability and details?",
    ),
  },
  {
    id: "gathering",
    title: "Workshops & Gatherings",
    subtitle: "Group bookings, meetups & creative sessions",
    href: buildWhatsAppUrl(
      "Hi Canteen Coimbatore! I'd like to enquire about hosting a workshop or private gathering at your café. Could you share the details?",
    ),
  },
] as const;
export const ADDRESS =
  "67, Venkatasamy Road West, Near Green Trends, R.S. Puram, Coimbatore, Tamil Nadu 641002";
export const ADDRESS_SHORT =
  "67, Venkatasamy Rd W, Near Green Trends, R.S. Puram, Coimbatore, Tamil Nadu 641002";

export const WORKING_HOURS = [
  { day: "Saturday", hours: "10 AM–10 PM" },
  { day: "Sunday", hours: "10 AM–10 PM" },
  { day: "Monday", hours: "10 AM–10 PM" },
  { day: "Tuesday", hours: "10 AM–10 PM" },
  { day: "Wednesday", hours: "10 AM–10 PM" },
  { day: "Thursday", hours: "10 AM–10 PM" },
  { day: "Friday", sublabel: "(Christmas Day)", hours: "10 AM–10 PM", note: "Hours might differ" },
] as const;
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Canteen+Coimbatore+67+Venkatasamy+Road+West+RS+Puram+Coimbatore";
export const INSTAGRAM_URL = "https://www.instagram.com/canteencoimbatore/?hl=en";

export type MenuCategory = "all" | "food" | "drinks";

export type MenuSection = {
  id: string;
  label: string;
  category: Exclude<MenuCategory, "all">;
  note: string;
};

export const MENU_SECTIONS: MenuSection[] = [
  { id: "small-plates", label: "Small Plates", category: "food", note: "Ask about today’s selection" },
  { id: "cafe-favourites", label: "Café Favourites", category: "food", note: "Ask about today’s selection" },
  { id: "fresh-sips", label: "Fresh Sips", category: "drinks", note: "Ask about today’s selection" },
  { id: "sweet-finish", label: "Sweet Finish", category: "food", note: "Ask about today’s selection" },
];

export function normalizeMenuCategory(value: string | undefined): MenuCategory {
  return value === "food" || value === "drinks" ? value : "all";
}

export function filterMenuSections(category: MenuCategory): MenuSection[] {
  if (category === "all") return MENU_SECTIONS;
  return MENU_SECTIONS.filter((section) => section.category === category);
}
