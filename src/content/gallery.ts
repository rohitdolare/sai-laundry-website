export type GalleryCategory = "all" | "press" | "fold" | "fabric" | "space";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "all">;
  span?: "tall" | "wide" | "normal" | "feature";
  captionKey?: string;
};

/** Stock placeholders — swap with real shop photos in /public/images/gallery later */
export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1400&q=80",
    alt: "Fresh pressed shirts on hangers",
    category: "press",
    span: "feature",
    captionKey: "shirts",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=900&q=80",
    alt: "Neatly folded laundry stack",
    category: "fold",
    span: "tall",
    captionKey: "folded",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=900&q=80",
    alt: "Steam iron on fabric",
    category: "press",
    captionKey: "steam",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=900&q=80",
    alt: "Clean white textiles",
    category: "fabric",
    captionKey: "linen",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1489274495757-95c7c837b541?w=1200&q=80",
    alt: "Premium garment care detail",
    category: "fabric",
    span: "wide",
    captionKey: "detail",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1604335399105-a0c98948ee02?w=900&q=80",
    alt: "Laundry service workspace",
    category: "space",
    captionKey: "workspace",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1489987707025-afc232f7ea62?w=900&q=80",
    alt: "Row of clean shirts",
    category: "press",
    captionKey: "row",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=80",
    alt: "Formal suit jacket",
    category: "press",
    span: "tall",
    captionKey: "formal",
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=80",
    alt: "Soft folded sweaters",
    category: "fold",
    captionKey: "knit",
  },
  {
    id: "10",
    src: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&q=80",
    alt: "Bright laundry room atmosphere",
    category: "space",
    span: "wide",
    captionKey: "room",
  },
  {
    id: "11",
    src: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=900&q=80",
    alt: "Hanging garments in soft light",
    category: "fabric",
    captionKey: "hanging",
  },
  {
    id: "12",
    src: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=80",
    alt: "Knitted texture close-up",
    category: "fabric",
    span: "tall",
    captionKey: "texture",
  },
  {
    id: "13",
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    alt: "Clothing racks in a boutique setting",
    category: "space",
    captionKey: "racks",
  },
  {
    id: "14",
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80",
    alt: "Fashion garments on display",
    category: "press",
    captionKey: "display",
  },
  {
    id: "15",
    src: "https://images.unsplash.com/photo-1467043153537-a8b3410b7659?w=900&q=80",
    alt: "Stacked clean towels",
    category: "fold",
    captionKey: "towels",
  },
  {
    id: "16",
    src: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=900&q=80",
    alt: "Fabric rolls and textile detail",
    category: "fabric",
    span: "wide",
    captionKey: "textile",
  },
];

export const galleryCategories: GalleryCategory[] = [
  "all",
  "press",
  "fold",
  "fabric",
  "space",
];

export const heroImage =
  "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1920&q=85";

export const homeGalleryPreview = galleryImages.filter((img) =>
  ["1", "2", "3", "8", "10", "12", "5", "15"].includes(img.id),
);
