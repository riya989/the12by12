export type MenuCategory = "waffles" | "bowls";

export interface WaffleMenuItem {
  id: string;
  name: string;
  category: "waffles";
  description: string;
  candyPrice: number;
  sandwichPrice: number | null;
  bestSeller?: boolean;
  special?: boolean;
  image: string;
  imagePosition?: string;
  imageScale?: number;
}

export interface BowlMenuItem {
  id: string;
  name: string;
  category: "bowls";
  description: string;
  regularPrice: number;
  largePrice: number;
  bestSeller?: boolean;
  special?: boolean;
  image: string;
  imagePosition?: string;
  imageScale?: number;
}

export type MenuItem = WaffleMenuItem | BowlMenuItem;

export interface FeaturedCategoryCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  targetFilter: "waffles" | "bowls" | "specials";
}

export const featuredHighlights: FeaturedCategoryCard[] = [
  {
    id: "featured-waffles",
    title: "Waffle's Flavours",
    description:
      "Crisp golden waffles dressed in dark, milk, white, Biscoff, Oreo, and berry chocolates — served as Candy or Sandwich.",
    image: "/src/assets/images/waffle_triple_kitkat_1797601880100.jpg",
    imageAlt: "Crisp golden Belgian waffle layered with dark, milk, and white chocolate and crunchy wafer chunks",
    targetFilter: "waffles",
  },
  {
    id: "featured-bowls",
    title: "Chocolate Dessert Bowls",
    description:
      "Cake base crumbs layered with light whipping cream and warm melted chocolate, available in Regular and Large bowls.",
    image: "/src/assets/images/bowl_chocolate_signature_1797601883759.jpg",
    imageAlt: "Layered chocolate dessert bowl with cake crumbs, whipping cream, and triple chocolate curls",
    targetFilter: "bowls",
  },
  {
    id: "featured-specials",
    title: "Chocolate Specials",
    description:
      "Crowd-favourite best sellers and signature creations topped with Nutella, Lotus Biscoff, KitKat, and fresh strawberries.",
    image: "/src/assets/images/special_nutella_biscoff_1797601883696.jpg",
    imageAlt: "Caramelized Lotus Biscoff waffle beside a hazelnut Nutella chocolate dessert bowl",
    targetFilter: "specials",
  },
];

export const waffleMenuItems: WaffleMenuItem[] = [
  {
    id: "waffle-dark-delight",
    name: "Dark Delight",
    category: "waffles",
    description: "Warm golden waffle finished with velvety 70% dark chocolate ganache and cocoa richness.",
    candyPrice: 59,
    sandwichPrice: 99,
    image: "/src/assets/images/photo_waffle_dark_choc_1797602995288.jpg",
    imagePosition: "50% 24%",
    imageScale: 1.24,
  },
  {
    id: "waffle-milk-delight",
    name: "Milk Delight",
    category: "waffles",
    description: "Crisp baked waffle generously coated in smooth, creamy classic milk chocolate.",
    candyPrice: 69,
    sandwichPrice: 109,
    image: "/src/assets/images/hero_dessert_showcase_1797601883263.jpg",
    imagePosition: "72% 58%",
    imageScale: 1.28,
  },
  {
    id: "waffle-white-delight",
    name: "White Delight",
    category: "waffles",
    description: "Freshly pressed waffle glazed with sweet, silky ivory white chocolate.",
    candyPrice: 69,
    sandwichPrice: 109,
    image: "/src/assets/images/photo_waffle_white_choc_1797602996074.jpg",
    imagePosition: "50% 50%",
  },
  {
    id: "waffle-dark-white-delight",
    name: "Dark White Delight",
    category: "waffles",
    description: "Balanced contrast of bold dark chocolate paired with creamy white chocolate drizzle.",
    candyPrice: 79,
    sandwichPrice: 119,
    image: "/assets/aistudio/Screenshot_2026-12-18_at_7.31.52_PM_6beb534d.png",
    imagePosition: "50% 55%",
  },
  {
    id: "waffle-triple-chocolate",
    name: "Triple Chocolate",
    category: "waffles",
    description: "Signature trio of dark, milk, and white melted chocolate layered over a crisp golden waffle.",
    candyPrice: 89,
    sandwichPrice: 139,
    bestSeller: true,
    special: true,
    image: "/src/assets/images/waffle_triple_kitkat_1797601880100.jpg",
    imagePosition: "50% 45%",
  },
  {
    id: "waffle-oreo-chocolate",
    name: "Oreo Chocolate",
    category: "waffles",
    description: "Smooth chocolate waffle loaded with crunchy crushed Oreo cookies and cream.",
    candyPrice: 89,
    sandwichPrice: 139,
    image: "/src/assets/images/photo_waffle_oreo_choc_1797602994913.jpg",
    imagePosition: "50% 50%",
  },
  {
    id: "waffle-kitkat-delight",
    name: "Kitkat Delight",
    category: "waffles",
    description: "Rich chocolate waffle topped with crisp KitKat wafer chunks for an irresistible crunch.",
    candyPrice: 89,
    sandwichPrice: 139,
    bestSeller: true,
    special: true,
    image: "/src/assets/images/waffle_triple_kitkat_1797601880100.jpg",
    imagePosition: "50% 58%",
    imageScale: 1.16,
  },
  {
    id: "waffle-nutella-nirvana",
    name: "Nutella Nirvana",
    category: "waffles",
    description: "Warm waffle lavished with authentic hazelnut Nutella spread and chocolate warmth.",
    candyPrice: 109,
    sandwichPrice: 169,
    special: true,
    image: "/src/assets/images/special_nutella_biscoff_1797601883696.jpg",
    imagePosition: "80% 58%",
    imageScale: 1.24,
  },
  {
    id: "waffle-lotus-biscoff",
    name: "Lotus Biscoff",
    category: "waffles",
    description: "Golden waffle coated in caramelized Lotus Biscoff spread and spiced speculoos crumbs.",
    candyPrice: 109,
    sandwichPrice: 169,
    special: true,
    image: "/assets/aistudio/Screenshot_2026-12-18_at_7.37.17_PM_c2c18aa7.png",
    imagePosition: "50% 54%",
  },
  {
    id: "waffle-blueberry-bliss",
    name: "Blueberry Bliss",
    category: "waffles",
    description: "Crisp waffle paired with tangy-sweet blueberry compote and velvety chocolate accents.",
    candyPrice: 109,
    sandwichPrice: 169,
    image: "/src/assets/images/photo_waffle_blueberry_1797602993185.jpg",
    imagePosition: "50% 50%",
  },
  {
    id: "waffle-strawberry-chocolate",
    name: "Strawberry Chocolate",
    category: "waffles",
    description: "Crisp chocolate waffle topped with fresh sliced strawberries and glossy chocolate drizzle.",
    candyPrice: 179,
    sandwichPrice: null,
    special: true,
    image: "/src/assets/images/special_strawberry_berry_1797601883001.jpg",
    imagePosition: "76% 56%",
    imageScale: 1.25,
  },
  {
    id: "waffle-strawberry-tripple-chocolate",
    name: "Strawberry Tripple Chocolate",
    category: "waffles",
    description: "Fresh strawberries over triple dark, milk, and white chocolate layers for berry-chocolate bliss.",
    candyPrice: 199,
    sandwichPrice: null,
    special: true,
    image: "/src/assets/images/photo_waffle_dark_choc_1797602995288.jpg",
    imagePosition: "50% 54%",
  },
];

export const bowlMenuItems: BowlMenuItem[] = [
  {
    id: "bowl-dark-chocolate",
    name: "Dark Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with rich dark chocolate & premium chocolate garnish.",
    regularPrice: 110,
    largePrice: 170,
    image: "/src/assets/images/bowl_chocolate_signature_1797601883759.jpg",
    imagePosition: "50% 50%",
  },
  {
    id: "bowl-classic-chocolate",
    name: "Classic Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with smooth classic milk chocolate & premium chocolate garnish.",
    regularPrice: 120,
    largePrice: 180,
    image: "/assets/aistudio/Screenshot_2026-12-18_at_7.31.27_PM_1c1b008e.png",
    imagePosition: "50% 56%",
    imageScale: 1.12,
  },
  {
    id: "bowl-triple-chocolate",
    name: "Triple Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, with dark, milk & white chocolate & premium chocolate garnish.",
    regularPrice: 130,
    largePrice: 190,
    bestSeller: true,
    special: true,
    image: "/assets/aistudio/Screenshot_2026-12-18_at_7.33.26_PM_53057f30.png",
    imagePosition: "50% 62%",
    imageScale: 1.24,
  },
  {
    id: "bowl-oreo-chocolate",
    name: "Oreo Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with smooth classic milk chocolate & loaded crushed Oreo.",
    regularPrice: 140,
    largePrice: 190,
    image: "/src/assets/images/photo_bowl_oreo_choc_1797602993996.jpg",
    imagePosition: "50% 50%",
  },
  {
    id: "bowl-kitkat-chocolate",
    name: "Kit-kat Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with smooth classic milk chocolate & loaded with KitKat chunks.",
    regularPrice: 150,
    largePrice: 200,
    bestSeller: true,
    special: true,
    image: "/assets/aistudio/Screenshot_2026-12-18_at_7.36.06_PM_6d0e58d7.png",
    imagePosition: "50% 52%",
  },
  {
    id: "bowl-dry-fruit-chocolate",
    name: "Dry Fruit Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with smooth classic milk chocolate & loaded with crushed almonds & pistachios.",
    regularPrice: 160,
    largePrice: 200,
    image: "/src/assets/images/photo_bowl_dryfruit_1797602995990.jpg",
    imagePosition: "50% 50%",
  },
  {
    id: "bowl-strawberry-chocolate",
    name: "Strawberry Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with smooth classic milk chocolate & loaded with Sliced Strawberry.",
    regularPrice: 170,
    largePrice: 220,
    special: true,
    image: "/src/assets/images/special_strawberry_berry_1797601883001.jpg",
    imagePosition: "22% 46%",
    imageScale: 1.32,
  },
  {
    id: "bowl-lotus-biscoff",
    name: "Lotus Biscoff Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with smooth chocolate & biscoff cream, loaded with biscoff crumbs.",
    regularPrice: 200,
    largePrice: 300,
    special: true,
    image: "/src/assets/images/special_nutella_biscoff_1797601883696.jpg",
    imagePosition: "24% 55%",
    imageScale: 1.24,
  },
  {
    id: "bowl-nutella-chocolate",
    name: "Nutella Chocolate Bowl",
    category: "bowls",
    description:
      "Cake base crumbs layered with light whipping cream, topped with nutella chocolate & milk chocolate garnish.",
    regularPrice: 200,
    largePrice: 300,
    bestSeller: true,
    special: true,
    image: "/src/assets/images/special_nutella_biscoff_1797601883696.jpg",
    imagePosition: "78% 55%",
    imageScale: 1.28,
  },
];

export type MenuFilter = "all" | "waffles" | "bowls" | "specials";

export function filterMenuData(filter: MenuFilter): {
  waffles: WaffleMenuItem[];
  bowls: BowlMenuItem[];
} {
  if (filter === "waffles") {
    return { waffles: waffleMenuItems, bowls: [] };
  }
  if (filter === "bowls") {
    return { waffles: [], bowls: bowlMenuItems };
  }
  if (filter === "specials") {
    return {
      waffles: waffleMenuItems.filter((item) => item.bestSeller || item.special),
      bowls: bowlMenuItems.filter((item) => item.bestSeller || item.special),
    };
  }
  return { waffles: waffleMenuItems, bowls: bowlMenuItems };
}

export function formatRupees(amount: number): string {
  return `₹${amount}`;
}
