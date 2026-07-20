import {
  Shirt,
  Sparkles,
  Wind,
  Layers,
  Footprints,
  BedDouble,
  PanelsTopLeft,
  Sofa,
  Building2,
  Hotel,
  GraduationCap,
  SprayCan,
  Crown,
  Package,
  Flame,
  type LucideIcon,
} from "lucide-react";

/** Map service IDs to Lucide icons — gold-accent friendly stroke icons */
export const serviceIcons: Record<string, LucideIcon> = {
  laundry: Shirt,
  ironing: Flame,
  steamIroning: Wind,
  washFold: Package,
  dryCleaning: Sparkles,
  starchFinish: SprayCan,
  weddingWear: Crown,
  shoeCleaning: Footprints,
  blanketCleaning: BedDouble,
  curtainCleaning: PanelsTopLeft,
  carpetCleaning: Layers,
  sofaCleaning: Sofa,
  commercialLaundry: Building2,
  hotelLaundry: Hotel,
  hostelUniform: GraduationCap,
};

export const howStepIcons = {
  bring: Package,
  care: Sparkles,
  collect: Shirt,
} as const;

export const whyIcons = {
  family: Crown,
  quality: Sparkles,
  pricing: Layers,
  fast: Wind,
  care: Shirt,
  community: Building2,
} as const;

/** Icons for popular price cards */
export const popularItemIcons: Record<string, LucideIcon> = {
  pantShirt: Shirt,
  saree6: Sparkles,
  blazer: Crown,
  punjabiOdhani: Layers,
  schoolUniform: GraduationCap,
  shirtStarch: SprayCan,
};
