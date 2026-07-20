export type PriceValue = number | null;

export type PriceItem = {
  id: string;
  iron: PriceValue;
  dryClean: PriceValue;
  /** When true, show “Ask at counter” instead of inventing a rate */
  ask?: boolean;
  popular?: boolean;
  noteKey?: string;
};

export type PriceCategoryId =
  | "mens"
  | "womens"
  | "kids"
  | "household"
  | "addons";

export type PriceCategory = {
  id: PriceCategoryId;
  items: PriceItem[];
};

/**
 * Confirmed rates from business brief are set as numbers.
 * Unconfirmed / specialty items use ask: true — ready for real rates later.
 */
export const pricing: PriceCategory[] = [
  {
    id: "mens",
    items: [
      { id: "pantShirt", iron: 25, dryClean: 80, popular: true },
      { id: "singleItem", iron: 15, dryClean: 50, noteKey: "singleItemNote" },
      { id: "shirt", iron: 15, dryClean: 50 },
      { id: "pant", iron: 15, dryClean: 50 },
      { id: "shirtStarch", iron: 20, dryClean: 60, popular: true },
      { id: "pathani", iron: 20, dryClean: 100 },
      { id: "kurta", iron: 20, dryClean: 80 },
      { id: "blazer", iron: 50, dryClean: 150, popular: true },
      { id: "suit2pc", iron: 70, dryClean: 220 },
      { id: "coat", iron: 50, dryClean: 180 },
      { id: "waistcoat", iron: 30, dryClean: 100 },
      { id: "sherwani", iron: null, dryClean: null, ask: true },
      { id: "jeans", iron: 20, dryClean: 70 },
      { id: "tshirt", iron: 12, dryClean: 40 },
      { id: "tie", iron: 10, dryClean: 30 },
    ],
  },
  {
    id: "womens",
    items: [
      { id: "punjabiOdhani", iron: 35, dryClean: 120, popular: true },
      { id: "saree6", iron: 50, dryClean: 150, popular: true },
      { id: "saree9", iron: 70, dryClean: 150 },
      { id: "sareeRollPress", iron: 70, dryClean: 150 },
      { id: "silkSaree", iron: null, dryClean: null, ask: true, noteKey: "delicateNote" },
      { id: "blouse", iron: 10, dryClean: null },
      { id: "onePiece", iron: 20, dryClean: 100 },
      { id: "kurti", iron: 15, dryClean: 60 },
      { id: "lehenga", iron: null, dryClean: null, ask: true },
      { id: "gown", iron: null, dryClean: null, ask: true },
      { id: "dupatta", iron: 15, dryClean: 50 },
      { id: "shawl", iron: 25, dryClean: 80 },
      { id: "legginTop", iron: 20, dryClean: 70 },
    ],
  },
  {
    id: "kids",
    items: [
      { id: "kidsBlazer", iron: 30, dryClean: 120 },
      { id: "kidsDress", iron: 20, dryClean: 60 },
      { id: "kidsShirt", iron: 12, dryClean: 40 },
      { id: "kidsPant", iron: 12, dryClean: 40 },
      { id: "schoolUniform", iron: 20, dryClean: 60, popular: true },
      { id: "kidsEthnic", iron: 25, dryClean: 80 },
    ],
  },
  {
    id: "household",
    items: [
      { id: "blanketSingle", iron: null, dryClean: null, ask: true },
      { id: "blanketDouble", iron: null, dryClean: null, ask: true },
      { id: "bedsheetSingle", iron: 30, dryClean: 80 },
      { id: "bedsheetDouble", iron: 40, dryClean: 100 },
      { id: "curtainPerPanel", iron: null, dryClean: null, ask: true },
      { id: "carpetSmall", iron: null, dryClean: null, ask: true },
      { id: "carpetLarge", iron: null, dryClean: null, ask: true },
      { id: "sofaSeat", iron: null, dryClean: null, ask: true },
      { id: "cushionCover", iron: 15, dryClean: 40 },
      { id: "towel", iron: 15, dryClean: 40 },
    ],
  },
  {
    id: "addons",
    items: [
      { id: "shoePair", iron: null, dryClean: null, ask: true },
      { id: "steamIronExtra", iron: null, dryClean: null, ask: true, noteKey: "addonNote" },
      { id: "expressService", iron: null, dryClean: null, ask: true, noteKey: "expressNote" },
      { id: "starchExtra", iron: null, dryClean: null, ask: true },
      { id: "washFoldKg", iron: null, dryClean: null, ask: true, noteKey: "washFoldNote" },
      { id: "commercialQuote", iron: null, dryClean: null, ask: true, noteKey: "commercialNote" },
    ],
  },
];

export const popularItemRefs = [
  { categoryId: "mens" as const, itemId: "pantShirt" },
  { categoryId: "womens" as const, itemId: "saree6" },
  { categoryId: "mens" as const, itemId: "blazer" },
  { categoryId: "womens" as const, itemId: "punjabiOdhani" },
  { categoryId: "kids" as const, itemId: "schoolUniform" },
  { categoryId: "mens" as const, itemId: "shirtStarch" },
];

/** Thumbnail stock images for popular rate cards */
export const popularItemImages: Record<string, { src: string; alt: string }> = {
  pantShirt: {
    src: "https://images.unsplash.com/photo-1489987707025-afc232f7ea62?w=600&q=80",
    alt: "Pressed shirt and formal wear",
  },
  saree6: {
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    alt: "Elegant saree fabric",
  },
  blazer: {
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    alt: "Formal blazer",
  },
  punjabiOdhani: {
    src: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80",
    alt: "Traditional outfit fabric",
  },
  schoolUniform: {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    alt: "School uniform style clothing",
  },
  shirtStarch: {
    src: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600&q=80",
    alt: "Crisp starched shirts",
  },
};

export function getPopularItems() {
  return popularItemRefs
    .map((ref) => {
      const category = pricing.find((c) => c.id === ref.categoryId);
      const item = category?.items.find((i) => i.id === ref.itemId);
      if (!category || !item) return null;
      return {
        categoryId: category.id,
        item,
        image: popularItemImages[item.id],
      };
    })
    .filter(Boolean) as Array<{
    categoryId: PriceCategoryId;
    item: PriceItem;
    image?: { src: string; alt: string };
  }>;
}
