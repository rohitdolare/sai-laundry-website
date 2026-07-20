export type PriceItem = {
  item: string;
  iron: number | null;
  dryClean: number | null;
};

export type PriceCategory = {
  id: "mens" | "womens" | "kids";
  items: PriceItem[];
};

export const pricing: PriceCategory[] = [
  {
    id: "mens",
    items: [
      { item: "Pant + Shirt", iron: 25, dryClean: 80 },
      { item: "Single Item", iron: 15, dryClean: 50 },
      { item: "Pathani Dress (Zhubba)", iron: 20, dryClean: 100 },
      { item: "Shirt (Starch)", iron: 20, dryClean: 60 },
      { item: "Blazer", iron: 50, dryClean: 150 },
    ],
  },
  {
    id: "kids",
    items: [
      { item: "Kid's Blazer", iron: 30, dryClean: 120 },
      { item: "Kid's Dress", iron: 20, dryClean: 60 },
    ],
  },
  {
    id: "womens",
    items: [
      { item: "Punjabi Dress + Odhani", iron: 35, dryClean: 120 },
      { item: "Saree (6 War)", iron: 50, dryClean: 150 },
      { item: "Saree (9 War)", iron: 70, dryClean: 150 },
      { item: "Saree Roll Press", iron: 70, dryClean: 150 },
      { item: "Blouse", iron: 10, dryClean: null },
      { item: "One Piece", iron: 20, dryClean: 100 },
    ],
  },
];

export const popularItems = [
  { categoryId: "mens" as const, item: "Pant + Shirt" },
  { categoryId: "womens" as const, item: "Saree (6 War)" },
  { categoryId: "mens" as const, item: "Blazer" },
];
