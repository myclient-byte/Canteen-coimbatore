import type { MenuCategory } from "@/components/canteen/data";

export type DietaryTag = "C" | "K" | "J";

export type MenuBookItem = {
  name: string;
  note?: string;
  description?: string;
  price?: number;
  tags?: DietaryTag[];
};

export type MenuBookGroup = {
  heading?: string;
  items: MenuBookItem[];
};

export type MenuChapterId =
  | "sips"
  | "small-comforts"
  | "plates-to-share"
  | "slow-mains"
  | "sweet-pauses";

export type MenuBookPage = {
  id: string;
  chapterId: MenuChapterId;
  chapterLabel: string;
  category: Exclude<MenuCategory, "all">;
  title: string;
  timing?: string;
  footnote?: string;
  theme: "sips" | "small" | "plates" | "mains" | "sweet";
  groups: MenuBookGroup[];
};

export const MENU_CHAPTERS: {
  id: MenuChapterId;
  label: string;
  category: Exclude<MenuCategory, "all">;
  theme: MenuBookPage["theme"];
}[] = [
  { id: "sips", label: "Sips & Pauses", category: "drinks", theme: "sips" },
  { id: "small-comforts", label: "Small Comforts", category: "food", theme: "small" },
  { id: "plates-to-share", label: "Plates to Share", category: "food", theme: "plates" },
  { id: "slow-mains", label: "The Slow Mains", category: "food", theme: "mains" },
  { id: "sweet-pauses", label: "Sweet Pauses", category: "food", theme: "sweet" },
];

export const MENU_BOOK_PAGES: MenuBookPage[] = [
  {
    id: "conversations-begin",
    chapterId: "sips",
    chapterLabel: "Sips & Pauses",
    category: "drinks",
    title: "Where Conversations Begin",
    theme: "sips",
    groups: [
      {
        heading: "Tea & Chai",
        items: [
          { name: "Black Tea", price: 30 },
          { name: "Lemon Tea", price: 35 },
          { name: "Classic Chai", price: 35 },
          { name: "Masala Chai", price: 40 },
          { name: "Adrak Chai", price: 40 },
          { name: "Elaichi Chai", price: 40 },
          { name: "Adrak Elaichi Chai", price: 45 },
          { name: "Kesar Chai", price: 55 },
          { name: "Masala Kesar Chai", price: 60 },
          { name: "Adrak Kesar Chai", price: 60 },
          { name: "Elaichi Kesar Chai", price: 60 },
        ],
      },
      {
        heading: "Coffee & Comfort Cups",
        items: [
          { name: "Chikkamagaluru Filter Coffee", price: 40, tags: ["C"] },
          { name: "Bournvita / Boost / Horlicks", price: 50, tags: ["K"] },
          { name: "Sukku Paal", price: 50, tags: ["K"] },
          { name: "Mexican Hot Chocolate", price: 150, tags: ["C"] },
        ],
      },
      {
        heading: "Green Tea",
        items: [
          {
            name: "Green Tea Selection",
            price: 50,
            description:
              "Detox / Earl Grey / Ginger / Jasmine / Kashmiri Kahwa / Lemon / Lemon & Honey / Mint / Tulsi / Turmeric",
          },
        ],
      },
    ],
  },
  {
    id: "unwind-slowly",
    chapterId: "sips",
    chapterLabel: "Sips & Pauses",
    category: "drinks",
    title: "Unwind. Slowly. Intentionally.",
    theme: "sips",
    groups: [
      {
        heading: "Coolers & Classics",
        items: [
          { name: "Lemon Juice" },
          { name: "Masala Thumbs Up / Soda" },
          { name: "Fresh Lime Soda", note: "Sweet / Salt" },
          { name: "Spicy Mor Milagai", tags: ["C"] },
        ],
      },
      {
        heading: "Rajasthani Specials",
        items: [
          { name: "Rajasthani Khus Khus Baraf", tags: ["C"] },
          {
            name: "Rajasthani Sherbet",
            tags: ["C"],
            description: "Bela / Kewara / Kesar Chandan / Laung Elaichi / White Rose",
          },
        ],
      },
      {
        heading: "Iced Teas & Popping Sips",
        items: [
          { name: "Lemon Iced Tea", tags: ["K"] },
          { name: "Berry Iced Tea", tags: ["K"] },
          { name: "Lychee Iced Tea", tags: ["K"] },
          { name: "Orange Iced Tea", tags: ["K"] },
          { name: "Peach Iced Tea", tags: ["K"] },
          { name: "Passion Fruit Iced Tea", tags: ["K"] },
          { name: "Popping Berry Bliss", tags: ["C", "K"] },
          { name: "Popping Blue Lagoon", tags: ["K"] },
        ],
      },
    ],
  },
  {
    id: "feel-good-indulgences",
    chapterId: "sips",
    chapterLabel: "Sips & Pauses",
    category: "drinks",
    title: "Feel-good Indulgences",
    theme: "sips",
    groups: [
      {
        heading: "Lassi & Cold Brews",
        items: [
          { name: "Punjab’s Lassi", price: 150 },
          { name: "Popping Rose Milk", price: 150, tags: ["K"] },
          { name: "Vietnamese Cold Coffee", price: 180, tags: ["C"] },
          { name: "Thai Cold Coffee", price: 180, tags: ["C"] },
          { name: "Surat’s Iced Cocoa", price: 180, tags: ["C"] },
        ],
      },
      {
        heading: "Shakes",
        items: [
          { name: "Bournvita Shake", price: 180, tags: ["K"] },
          { name: "Boost Shake", price: 180, tags: ["K"] },
          { name: "Horlicks Shake", price: 180, tags: ["K"] },
          { name: "Spicy Guava Shake", price: 180, tags: ["C"] },
          { name: "Gulkand Shake", price: 180 },
          { name: "Calcutta Calling Paan Shake", price: 180 },
          { name: "Oreo Rama Shake", price: 180, tags: ["K"] },
          { name: "Black Cocoa Shake", price: 180 },
          { name: "Biscoff Blast Shake", price: 180, tags: ["K"] },
          { name: "Anjeer Shake", price: 220 },
          { name: "Loaded Dry Fruit Shake", price: 220 },
        ],
      },
    ],
  },
  {
    id: "pauses-between-conversations",
    chapterId: "small-comforts",
    chapterLabel: "Small Comforts",
    category: "food",
    title: "Perfect Pauses Between Conversations",
    theme: "small",
    groups: [
      {
        heading: "Biscuits & Cookies",
        items: [
          { name: "Milk Bikis / Parle G", price: 10 },
          { name: "Khari", price: 30 },
          { name: "Whole Wheat Cookies", price: 30 },
          { name: "Osmania Cookies", price: 30 },
          { name: "Fruit and Nut Cookies", price: 30, tags: ["K"] },
        ],
      },
      {
        heading: "Buns & Puffs",
        items: [
          { name: "Maska Bun", price: 40, tags: ["K"] },
          { name: "Jam Maska Bun", price: 60, tags: ["K"] },
          { name: "Madurai Bun", price: 70, tags: ["K"] },
          { name: "Nutella Bun", price: 80, tags: ["K"] },
          { name: "Crunchy Biscoff Bun", price: 80, tags: ["C", "K"] },
          { name: "Grilled Canteen Puff", price: 70, tags: ["C"] },
          { name: "Grilled Cheese Canteen Puff", price: 90, tags: ["C"] },
        ],
      },
      {
        heading: "Rajasthani Crisp & Warm Bites",
        items: [
          {
            name: "Rajasthani Khichiya",
            price: 50,
            tags: ["J", "C"],
            description:
              "A staple from Rajasthan’s comfort table: crisp khichiya, warm ghee, and just enough chilli to feel familiar.",
          },
          {
            name: "Rajasthani Seengh Dana Khakhra",
            price: 60,
            tags: ["J", "C"],
            description:
              "Crisp khakhra brushed with ghee and a warm, nutty seengh dana chutney: a small, honest comfort from Rajasthan.",
          },
          { name: "Batata Vada" },
          { name: "Sabudana Vada" },
          { name: "Dilli Samosa" },
          { name: "Canteen Bread Pakora", tags: ["J"] },
          { name: "Chutney Cheese Bread Pakora", tags: ["J"] },
          { name: "Special Masala Bread Pakora" },
        ],
      },
    ],
  },
  {
    id: "everyday-comfort",
    chapterId: "small-comforts",
    chapterLabel: "Small Comforts",
    category: "food",
    title: "Everyday Comfort. Layered Just Right",
    theme: "small",
    groups: [
      {
        heading: "Toasts",
        items: [
          { name: "Chilli Cheese Toast", tags: ["J"] },
          { name: "Chilli Cheese Garlic Toast" },
          { name: "Peanut Butter Jam", note: "Plain / Toast", tags: ["K", "J"] },
          { name: "Cheesy Cinnamon Toast", tags: ["C", "J"] },
          { name: "Bread Butter", note: "Plain / Toast", tags: ["K", "J"] },
          { name: "Bread Butter Jam", note: "Plain / Toast", tags: ["K", "J"] },
        ],
      },
      {
        heading: "Sandwiches",
        items: [
          { name: "Bombay Sada Sandwich", tags: ["J"] },
          { name: "Bombay Sada Grilled Sandwich", tags: ["J"] },
          { name: "Chutney Sandwich", note: "Plain / Toast", tags: ["J"] },
          { name: "Bombay Aloo Masala Toast" },
          { name: "Triple Layer Grilled Sandwich" },
          { name: "Paneer Tikka Grilled Sandwich" },
          { name: "Murukku Sandwich", tags: ["K", "J"] },
          { name: "Grilled Bun Murukku Sandwich", tags: ["J"] },
          { name: "Add Cheese" },
        ],
      },
    ],
  },
  {
    id: "comfort-no-thinking",
    chapterId: "small-comforts",
    chapterLabel: "Small Comforts",
    category: "food",
    title: "Comfort You Don’t Need to Think About",
    theme: "small",
    groups: [
      {
        heading: "Chymee",
        items: [
          { name: "Classic Chymee", tags: ["K"] },
          { name: "Peri Peri Chymee" },
          { name: "Cheese Chymee", tags: ["K"] },
          { name: "Chilli Cheese Chymee", note: "Garlic Optional" },
          { name: "Butter Garlic Cheese Chymee" },
          { name: "Jhaal Muri Chymee", tags: ["C"] },
          { name: "Paneer Tikka Chymee" },
        ],
      },
      {
        heading: "Canteen Fries",
        items: [
          { name: "Classic Canteen Fries", tags: ["K"] },
          { name: "Peri Peri Canteen Fries" },
          { name: "Cheesy Canteen Fries", tags: ["K"] },
          { name: "Loaded Canteen Fries" },
          { name: "Paneer Tikka Canteen Fries" },
        ],
      },
      {
        heading: "Dips",
        items: [
          { name: "NRI Dip" },
          { name: "Asian Dip" },
          { name: "Cheesy Barbeque Dip" },
        ],
      },
    ],
  },
  {
    id: "pairings-slow-moments",
    chapterId: "plates-to-share",
    chapterLabel: "Plates to Share",
    category: "food",
    title: "Perfect Pairings for Slow Moments",
    timing: "Served between 12:00 pm – 3:00 pm / 6:30 pm – 10:00 pm",
    theme: "plates",
    groups: [
      {
        heading: "Garlic Bread & Nachos",
        items: [
          { name: "Plain Garlic Bread", tags: ["K"] },
          { name: "Cheesy Garlic Bread", tags: ["K"] },
          { name: "Loaded Cheesy Garlic Bread" },
          { name: "Canteen Made Nachos", note: "with Cheese n Salsa", tags: ["C"] },
          { name: "Loaded Nachos" },
        ],
      },
      {
        heading: "Sourdough Open Toasts",
        items: [
          { name: "Sourdough Bruschetta", tags: ["J"] },
          { name: "Sourdough Corn n Spinach Open Toast" },
          { name: "Sourdough Cottage Cheese Pesto Open Toast", tags: ["C"] },
          { name: "Sourdough Cottage Cheese Schezwan Open Toast" },
          { name: "Add Burrata Cheese" },
        ],
      },
      {
        heading: "Dips",
        items: [
          { name: "NRI Dip / Asian Dip" },
          { name: "Cheesy Barbeque Dip" },
        ],
      },
    ],
  },
  {
    id: "flavours-of-india",
    chapterId: "plates-to-share",
    chapterLabel: "Plates to Share",
    category: "food",
    title: "Flavours of India. Served One Bite at A Time",
    theme: "plates",
    groups: [
      {
        heading: "Chaats",
        items: [
          { name: "Agra Ki Bhel Puri", tags: ["J"] },
          { name: "Bombay Ki Sev Puri", tags: ["J"] },
          { name: "Dilli Ki Pani Puri", tags: ["J"] },
          { name: "Dahi Puri", tags: ["K", "J"] },
          { name: "Dahi Papdi Chaat", tags: ["K", "J"] },
          { name: "Khakhra Chaat", tags: ["J"] },
          { name: "Rajasthani Masala Khichiya", tags: ["C", "J"] },
          { name: "Bengali Chatpata Pineapple", tags: ["C", "J"] },
          { name: "Rajkot’s Mini Kachori Chaat", tags: ["C", "J"] },
          { name: "Shakarkand Chaat", tags: ["C"] },
          { name: "Dilli Ka Samosa Chaat" },
          { name: "Dilli Ka Dahi Samosa Chaat" },
        ],
      },
      {
        heading: "Pav & Street Favourites",
        items: [
          { name: "Bombay Pav Bhaji" },
          { name: "Bombay Cheese Pav Bhaji" },
          { name: "Classic Vada Pav" },
          { name: "Cheesy Vada Pav" },
          { name: "Special Vada Pav", tags: ["C"] },
          { name: "Sizzling Vada Pav", tags: ["C"] },
          { name: "Masala Patties Pav", tags: ["C"] },
          { name: "Corn Ribs", tags: ["C", "J"] },
        ],
      },
    ],
  },
  {
    id: "slow-cooked-pleasures",
    chapterId: "slow-mains",
    chapterLabel: "The Slow Mains",
    category: "food",
    title: "Slow Cooked. Simple Pleasures",
    timing: "Served between 12:00 pm – 3:00 pm / 6:30 pm – 10:00 pm",
    theme: "mains",
    groups: [
      {
        heading: "Pizzas",
        items: [
          { name: "Classic Margherita Pizza", tags: ["J", "K"] },
          { name: "Al Fungi Sicilia Pizza" },
          { name: "Neopoli Countryside Pizza", tags: ["J"] },
          { name: "Da Milano Pizza" },
          { name: "Tobasco Pizza", tags: ["J"] },
          { name: "Smoked Tikka Pizza" },
          {
            name: "Italian Herb & Garlic Pizza",
            price: 290,
            description:
              "Fragrant, light, and unhurried: garlic, herbs, onions, and spinach blending gently over our warm crust.",
          },
          {
            name: "Pesto Pizza",
            price: 350,
            description:
              "Fresh, mellow, and full of ease: our handmade basil pesto and mozzarella coming together in a soft, aromatic bite.",
          },
          {
            name: "Za’atar Pizza",
            price: 350,
            tags: ["J", "C"],
            description:
              "A gentle nod to Middle Eastern warmth with soft cheeses and fragrant za’atar coming together with bell peppers, cherry tomatoes, spinach, and olives.",
          },
          {
            name: "Craft Your Comfort Pizza",
            price: 350,
            tags: ["J", "C"],
            description:
              "Made the way you feel today with our house sauce, mozzarella, and five veggies of your choice.",
          },
          {
            name: "All in. All Heart Pizza",
            price: 390,
            tags: ["J"],
            description:
              "Everything we have, offered wholeheartedly: our house sauce, mozzarella, and all our veggies in one generous slice.",
          },
        ],
      },
      {
        heading: "Pastas & Add-ons",
        items: [
          { name: "Aglio e olio", note: "Spaghetti" },
          { name: "Alfredo Pasta", note: "Penne / Spaghetti", tags: ["J", "K"] },
          { name: "Arrabbiata Pasta", note: "Penne / Spaghetti" },
          { name: "Roze Pasta", note: "Penne / Spaghetti" },
          { name: "Pesto Pasta", note: "Penne / Spaghetti" },
          {
            name: "Extra Veggies",
            price: 30,
            description:
              "Black Olives / Cherry Tomatoes / Bell Peppers / Fresh Basil / Jalapenos / Spinach / Mushroom / Onion / Pickled Onion / Sun Dried Tomatoes",
          },
          { name: "Add Burrata Cheese", price: 90 },
        ],
      },
    ],
  },
  {
    id: "summer-all-year",
    chapterId: "sweet-pauses",
    chapterLabel: "Sweet Pauses",
    category: "food",
    title: "Summer. All Year Round",
    footnote: "Vegan & Sugar-free Options Available",
    theme: "sweet",
    groups: [
      {
        heading: "Kulfi & Ice Creams",
        items: [
          { name: "Kulfi Stick" },
          { name: "Kulfi Slice" },
          { name: "Matka Kulfi" },
          { name: "Rajasthani Rabdi" },
          { name: "Natural Ice Cream" },
          { name: "Fruit Sensation" },
          { name: "Family Packs" },
        ],
      },
      {
        heading: "Warm Desserts & Treats",
        items: [
          { name: "Shakarkand Halwa" },
          { name: "Walnut Brownie" },
          { name: "Choco Lava" },
          { name: "Sizzling Brownie", note: "with ice cream" },
          { name: "Falooda" },
          { name: "Sundaes" },
          { name: "Belgian Waffles" },
          { name: "Turkiye Kunafa" },
        ],
      },
      {
        heading: "Dessert Counter",
        items: [
          {
            name: "Build Your Own at the Dessert Counter",
            description: "With the spread, ice cream / kulfi & toppings of your choice",
          },
        ],
      },
    ],
  },
  {
    id: "unhurried-treats",
    chapterId: "sweet-pauses",
    chapterLabel: "Sweet Pauses",
    category: "food",
    title: "Unhurried Treats",
    theme: "sweet",
    groups: [
      {
        heading: "Sundaes",
        items: [
          {
            name: "Death By Chocolate Sundae",
            price: 199,
            description:
              "Madagascar Vanilla ice cream, soft brownie chunks, whipped cream, and chocolate sauce, for the days that need extra love.",
          },
          {
            name: "Chocoland Sundae",
            price: 199,
            description:
              "Chocochip ice cream, warm fudge, butterscotch bits, and cake coming together in a bowl that feels like comfort.",
          },
          {
            name: "Cookie Monster Sundae",
            price: 199,
            description:
              "Oreo ice cream with oreo chunks and a gentle chocolate drizzle: one bite and everything feels lighter.",
          },
          {
            name: "Jelly Belly Sundae",
            price: 199,
            description:
              "A little celebration in a bowl: vanilla cake, soft scoop of ice cream, jelly, tutti-frutti, gems, and marshmallows.",
          },
          {
            name: "Go Nuts Sundae",
            price: 199,
            description:
              "A comforting mix of roasted nuts, roasted almond ice cream, and caramel that lingers softly.",
          },
          {
            name: "Tiramisu Sundae",
            price: 199,
            description:
              "A dessert that feels like a long exhale, with a slow swirl of coffee and our creamiest Vietnamese coffee ice cream.",
          },
        ],
      },
      {
        heading: "Faloodas & Sizzling Brownie",
        items: [
          {
            name: "Malai Kulfi Falooda",
            price: 180,
            description:
              "Comfort you can eat one spoon at a time. Rich malai creamy rabdi, rose syrup, sev, sabja, and roasted cashews.",
          },
          {
            name: "Kesar Pista Kulfi Falooda",
            price: 180,
            description:
              "Kesar pista kulfi, rose syrup, rabdi, sev, and crunchy nuts, layered gently letting every flavour unfold slowly.",
          },
          {
            name: "Mango Kulfi Falooda",
            price: 180,
            description:
              "Sunny mango kulfi, rose syrup, sev, rabdi, nuts, and sabja coming together in mellow layers.",
          },
          {
            name: "Shahi Gulab Ice Cream Falooda",
            price: 180,
            description:
              "Unhurried sweet pause in every bite: rose syrup, sev, sabja, and shahi gulab ice cream layered lightly.",
          },
          {
            name: "Sizzling Brownie",
            note: "with Ice Cream",
            price: 220,
            description:
              "Brownie served sizzling, with a scoop of Madagascar vanilla melting slowly over it that makes the world pause for a moment.",
          },
        ],
      },
    ],
  },
];
