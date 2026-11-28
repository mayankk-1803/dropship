export type Category =
  | "All Drops"
  | "Desk & Tech"
  | "Ambient Lighting"
  | "Everyday Carry";

export type SortOption = "featured" | "price-asc" | "rating-desc";

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<Category, "All Drops">;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  stockLeft: number;
  maxStock: number;
  badge?: string;
  image: string;
  variants: ProductVariant[];
  highlights: string[];
  description: string;
  featuredOrder: number;
}

export const CATEGORIES: Category[] = [
  "All Drops",
  "Desk & Tech",
  "Ambient Lighting",
  "Everyday Carry",
];

export const FREE_SHIPPING_THRESHOLD = 1999;
export const STANDARD_SHIPPING_FEE = 99;
export const PROMO_CODE = "DROP20";
export const PROMO_DISCOUNT_RATE = 0.2;

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export const PRODUCTS: Product[] = [
  {
    id: "aether-desk-lamp",
    name: "Aether Architectural Desk Lamp",
    tagline: "Weighted matte-black aluminum task lamp with stepless touch dimming",
    category: "Ambient Lighting",
    price: 2999,
    originalPrice: 4499,
    rating: 4.9,
    reviewsCount: 1842,
    stockLeft: 3,
    maxStock: 25,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Matte Coal", hex: "#141414" },
      { name: "Brushed Graphite", hex: "#3f3f46" },
      { name: "Chalk White", hex: "#e4e4e7" },
    ],
    highlights: [
      "Precision-machined aluminum arm with zero-wobble weighted base",
      "3-tone touch dimming (2700K Warm, 4000K Neutral, 6000K Daylight)",
      "CRI > 96 flicker-free illumination for late-night work sessions",
      "Braided USB-C power cable with Indian 5V/2A adapter included",
    ],
    description:
      "Designed for uncluttered, high-focus Indian workspaces. The Aether Architectural Desk Lamp pairs a monolith matte silhouette with glare-free warm-to-daylight optics.",
    featuredOrder: 1,
  },
  {
    id: "kinetix-75-keyboard",
    name: "Kinetix 75% CNC Keyboard",
    tagline: "Gasket-mounted aerospace aluminum mechanical deck with rotary dial",
    category: "Desk & Tech",
    price: 5499,
    originalPrice: 7999,
    rating: 4.9,
    reviewsCount: 964,
    stockLeft: 4,
    maxStock: 20,
    badge: "31% OFF",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Stealth Coal", hex: "#111113" },
      { name: "Slate Gray", hex: "#52525b" },
      { name: "Off-White", hex: "#e4e4e7" },
    ],
    highlights: [
      "Full 6063 CNC-machined anodized aluminum chassis (1.8kg)",
      "Pre-lubed linear switches with 5-layer acoustic foam stack",
      "Tri-mode wireless: 2.4GHz 1000Hz, Bluetooth 5.3, USB-C",
      "Hot-swappable PCB + tactile CNC volume encoder",
    ],
    description:
      "Built for tactile obsession. Five layers of acoustic dampening meet factory-lubed switches and a heavy aluminum body for an unmistakable deep sound profile.",
    featuredOrder: 2,
  },
  {
    id: "maglock-carbon-wallet",
    name: "MagLock Carbon EDC Wallet",
    tagline: "Forged 3K carbon fiber card vault with quick-eject trigger",
    category: "Everyday Carry",
    price: 1799,
    originalPrice: 2499,
    rating: 4.8,
    reviewsCount: 1320,
    stockLeft: 6,
    maxStock: 30,
    badge: "TOP RATED",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Forged Carbon", hex: "#18181b" },
      { name: "Titanium Slate", hex: "#52525b" },
      { name: "Obsidian Matte", hex: "#09090b" },
    ],
    highlights: [
      "One-thumb fanned card ejection mechanism (holds up to 8 cards)",
      "RFID & NFC skimming shield for Indian contactless cards",
      "Integrated cash strap sized cleanly for INR notes",
      "Ultra-slim 8.5mm profile with scratch-proof matte weave",
    ],
    description:
      "Ditch the bulky leather brick. Machined from aerospace carbon fiber with a silky-smooth mechanical trigger that fans your cards in one motion.",
    featuredOrder: 3,
  },
  {
    id: "lumina-halo-lightbar",
    name: "Lumina Halo Monitor Bar",
    tagline: "Asymmetric zero-glare task lighting with wireless rotary puck",
    category: "Ambient Lighting",
    price: 2299,
    originalPrice: 3499,
    rating: 4.8,
    reviewsCount: 748,
    stockLeft: 5,
    maxStock: 24,
    badge: "NEW DROP",
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Anodized Black", hex: "#141417" },
      { name: "Space Gray", hex: "#3f3f46" },
    ],
    highlights: [
      "Asymmetric optical lens illuminates desk with 0% screen glare",
      "Wireless magnetic puck controller for brightness & Kelvin",
      "Dual-zone rear ambient backlight for eye-strain relief",
      "CRI > 97 true-color accuracy for creators & late-night sessions",
    ],
    description:
      "Engineered to light your workspace—never your display. Features a weighted universal clamp and a tactile wireless puck that sits right beside your mouse.",
    featuredOrder: 4,
  },
  {
    id: "obsidian-qi2-dock",
    name: "Monolith 3-in-1 Qi2 Dock",
    tagline: "Weighted 15W magnetic fast charger for phone, watch & buds",
    category: "Desk & Tech",
    price: 2699,
    originalPrice: 3999,
    rating: 4.9,
    reviewsCount: 1105,
    stockLeft: 2,
    maxStock: 18,
    badge: "LOW STOCK",
    image:
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Coal Zinc", hex: "#09090b" },
      { name: "Gunmetal", hex: "#27272a" },
    ],
    highlights: [
      "Official Qi2 15W MagSafe-compatible magnetic alignment",
      "Weighted zinc-alloy base stays planted for one-hand detach",
      "Foldable travel-ready watch & earbuds charging wing",
      "Subtle night-dimmed white status indicator",
    ],
    description:
      "One sculptural monolith to replace three tangled cables. Weighted at 420g so your phone snaps off cleanly with one hand every morning.",
    featuredOrder: 5,
  },
  {
    id: "prism-ambient-tube",
    name: "Mono Bar Ambient Tube",
    tagline: "Minimalist architectural warm-to-cool LED light column",
    category: "Ambient Lighting",
    price: 1699,
    originalPrice: 2599,
    rating: 4.7,
    reviewsCount: 629,
    stockLeft: 7,
    maxStock: 30,
    badge: "35% OFF",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Frosted Coal", hex: "#18181b" },
      { name: "Alabaster", hex: "#d4d4d8" },
    ],
    highlights: [
      "64 diffused LEDs behind an architectural milky polycarbonate lens",
      "Vertical or horizontal magnetic stand orientation",
      "Stepless warm tungsten (2200K) to crisp studio white (5500K)",
      "USB-C powered with tactile inline dimmer switch",
    ],
    description:
      "Instant studio atmosphere without visual clutter. Place behind your monitor or bookshelf to cast clean, architectural wall washes.",
    featuredOrder: 6,
  },
  {
    id: "vortex-titanium-light",
    name: "Vortex Titanium EDC Light",
    tagline: "1200-lumen micro-torch machined from solid Grade-5 titanium",
    category: "Everyday Carry",
    price: 1499,
    originalPrice: 2299,
    rating: 4.8,
    reviewsCount: 518,
    stockLeft: 5,
    maxStock: 22,
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Sandblasted Ti", hex: "#71717a" },
      { name: "DLC Black", hex: "#09090b" },
    ],
    highlights: [
      "1200 lumens turbo output from a thumb-sized 58mm body",
      "Hidden USB-C fast-charge port under waterproof bezel",
      "Magnetic tail cap for hands-free utility",
      "IP68 waterproof & 2-meter drop rated",
    ],
    description:
      "Smaller than a car key, brighter than a headlight. Precision knurling and a magnetic base make it the ultimate everyday pocket tool.",
    featuredOrder: 7,
  },
  {
    id: "stealth-desk-mat",
    name: "Stealth Wool-Felt Desk Mat",
    tagline: "Merino wool-blend acoustic desk pad with magnetic cable anchor",
    category: "Desk & Tech",
    price: 1299,
    originalPrice: 1999,
    rating: 4.7,
    reviewsCount: 890,
    stockLeft: 8,
    maxStock: 35,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
    variants: [
      { name: "Charcoal Merino", hex: "#27272a" },
      { name: "Pitch Black", hex: "#09090b" },
    ],
    highlights: [
      "900 x 400mm oversized architectural workspace footprint",
      "Includes solid machined magnetic cable anchor puck",
      "Water-repellent micro-weave with anti-fray stitched edge",
      "Natural rubber non-slip underside",
    ],
    description:
      "Anchors your entire setup visually and acoustically. Softens keyboard resonance while keeping charging cables locked right where you reach.",
    featuredOrder: 8,
  },
];

export interface SocialProofEvent {
  id: string;
  buyer: string;
  city: string;
  productName: string;
  timeAgo: string;
  image: string;
}

export const SOCIAL_PROOF_EVENTS: SocialProofEvent[] = [
  {
    id: "sp-1",
    buyer: "Rohan",
    city: "Mumbai",
    productName: "Aether Architectural Desk Lamp",
    timeAgo: "Just now",
    image: PRODUCTS[0].image,
  },
  {
    id: "sp-2",
    buyer: "Ananya",
    city: "Bengaluru",
    productName: "Kinetix 75% CNC Keyboard",
    timeAgo: "2 mins ago",
    image: PRODUCTS[1].image,
  },
  {
    id: "sp-3",
    buyer: "Kabir",
    city: "Delhi NCR",
    productName: "Monolith 3-in-1 Qi2 Dock",
    timeAgo: "4 mins ago",
    image: PRODUCTS[4].image,
  },
  {
    id: "sp-4",
    buyer: "Meera",
    city: "Pune",
    productName: "MagLock Carbon EDC Wallet",
    timeAgo: "6 mins ago",
    image: PRODUCTS[2].image,
  },
  {
    id: "sp-5",
    buyer: "Vikram",
    city: "Hyderabad",
    productName: "Lumina Halo Monitor Bar",
    timeAgo: "9 mins ago",
    image: PRODUCTS[3].image,
  },
];
