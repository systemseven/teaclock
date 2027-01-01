export type Product = {
  slug: string;
  category: "tea" | "clock";
  name: string;
  /** In cents, as Stripe expects. */
  price: number;
  summary: string;
  description: string;
  details: string[];
  /** Picks the drawing and its main color. Colors are defined in app/globals.css. */
  art: "tin" | "timer" | "mantel";
  color: "rust" | "ochre" | "sage" | "enamel" | "walnut";
  /** Shaded on the dial of the drawing. */
  minutes: number;
};

export const products: Product[] = [
  {
    slug: "morning-bell",
    category: "tea",
    name: "Morning Bell",
    price: 1400,
    summary: "A brisk black tea for the first cup of the day.",
    description:
      "Malty Assam with a little Ceylon for brightness. It stands up to milk and is strong enough to replace your alarm.",
    details: ["100 g loose leaf", "Steep 4 minutes at 205°F", "High caffeine"],
    art: "tin",
    color: "rust",
    minutes: 4,
  },
  {
    slug: "slow-jasmine",
    category: "tea",
    name: "Slow Jasmine",
    price: 1600,
    summary: "Green tea scented with jasmine, for an unhurried afternoon.",
    description:
      "Soft green leaves layered with jasmine blossom. Floral without tasting like soap, and good for a second steep.",
    details: ["80 g loose leaf", "Steep 3 minutes at 175°F", "Medium caffeine"],
    art: "tin",
    color: "ochre",
    minutes: 3,
  },
  {
    slug: "midnight-mint",
    category: "tea",
    name: "Midnight Mint",
    price: 1200,
    summary: "Peppermint and chamomile for the end of the day.",
    description:
      "Cool peppermint, mellow chamomile and nothing to keep you up. Forget it in the pot and it only gets better.",
    details: ["60 g loose leaf", "Steep 7 minutes at 212°F", "Caffeine free"],
    art: "tin",
    color: "sage",
    minutes: 7,
  },
  {
    slug: "the-steeper",
    category: "clock",
    name: "The Steeper",
    price: 3800,
    summary: "A wind-up kitchen timer made for tea.",
    description:
      "Turn the dial, pour the water, walk away. One clear ring tells you the leaves are done.",
    details: ["Enameled steel", "Times up to 60 minutes", "Winds by hand, no batteries"],
    art: "timer",
    color: "enamel",
    minutes: 5,
  },
  {
    slug: "four-oclock",
    category: "clock",
    name: "The Four O’Clock",
    price: 6400,
    summary: "A walnut mantel clock that knows when tea is.",
    description:
      "A quiet mantel clock with a shaded stretch on the dial, so everyone in the house can see that teatime is coming.",
    details: ["Solid walnut case", "9 inches tall", "Silent sweep movement, one AA battery"],
    art: "mantel",
    color: "walnut",
    minutes: 20,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
