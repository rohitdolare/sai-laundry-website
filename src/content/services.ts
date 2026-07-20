export type Service = {
  id: string;
  icon: string;
};

export const services: Service[] = [
  { id: "laundry", icon: "shirt" },
  { id: "dryCleaning", icon: "sparkles" },
  { id: "ironing", icon: "iron" },
  { id: "steamIroning", icon: "steam" },
  { id: "washFold", icon: "fold" },
  { id: "shoeCleaning", icon: "shoe" },
  { id: "blanketCleaning", icon: "blanket" },
  { id: "curtainCleaning", icon: "curtain" },
  { id: "carpetCleaning", icon: "carpet" },
  { id: "sofaCleaning", icon: "sofa" },
  { id: "commercialLaundry", icon: "building" },
  { id: "hotelLaundry", icon: "hotel" },
];

export const featuredServiceIds = [
  "laundry",
  "dryCleaning",
  "ironing",
  "steamIroning",
  "washFold",
  "blanketCleaning",
] as const;
