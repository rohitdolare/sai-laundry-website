export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  span?: "tall" | "wide" | "normal";
};

/** Stock placeholders — replace files in /public/images/gallery later */
export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1200&q=80",
    alt: "Fresh pressed shirts on hangers",
    span: "wide",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800&q=80",
    alt: "Neatly folded laundry stack",
    span: "tall",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&q=80",
    alt: "Steam iron on fabric",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&q=80",
    alt: "Clean white textiles",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1489274495757-95c7c837b541?w=1200&q=80",
    alt: "Premium garment care",
    span: "wide",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1604335399105-a0c98948ee02?w=800&q=80",
    alt: "Laundry service workspace",
  },
];

export const heroImage =
  "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1920&q=85";
