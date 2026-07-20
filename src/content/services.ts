export type ServiceGroupId =
  | "everyday"
  | "premium"
  | "home"
  | "commercial";

export type Service = {
  id: string;
  group: ServiceGroupId;
  turnaroundKey: string;
  bestForKey: string;
};

export const serviceGroups: ServiceGroupId[] = [
  "everyday",
  "premium",
  "home",
  "commercial",
];

export const services: Service[] = [
  {
    id: "laundry",
    group: "everyday",
    turnaroundKey: "sameNext",
    bestForKey: "dailyWear",
  },
  {
    id: "ironing",
    group: "everyday",
    turnaroundKey: "sameDay",
    bestForKey: "officeSchool",
  },
  {
    id: "steamIroning",
    group: "everyday",
    turnaroundKey: "sameNext",
    bestForKey: "freshFinish",
  },
  {
    id: "washFold",
    group: "everyday",
    turnaroundKey: "oneTwoDays",
    bestForKey: "busyFamilies",
  },
  {
    id: "dryCleaning",
    group: "premium",
    turnaroundKey: "twoThreeDays",
    bestForKey: "formalsDelicate",
  },
  {
    id: "starchFinish",
    group: "premium",
    turnaroundKey: "sameNext",
    bestForKey: "crispShirts",
  },
  {
    id: "weddingWear",
    group: "premium",
    turnaroundKey: "askCounter",
    bestForKey: "sareeSherwani",
  },
  {
    id: "shoeCleaning",
    group: "premium",
    turnaroundKey: "twoThreeDays",
    bestForKey: "footwear",
  },
  {
    id: "blanketCleaning",
    group: "home",
    turnaroundKey: "twoFourDays",
    bestForKey: "blanketsQuilts",
  },
  {
    id: "curtainCleaning",
    group: "home",
    turnaroundKey: "twoFourDays",
    bestForKey: "curtains",
  },
  {
    id: "carpetCleaning",
    group: "home",
    turnaroundKey: "askCounter",
    bestForKey: "rugsCarpets",
  },
  {
    id: "sofaCleaning",
    group: "home",
    turnaroundKey: "askCounter",
    bestForKey: "upholstery",
  },
  {
    id: "commercialLaundry",
    group: "commercial",
    turnaroundKey: "scheduled",
    bestForKey: "localBusiness",
  },
  {
    id: "hotelLaundry",
    group: "commercial",
    turnaroundKey: "scheduled",
    bestForKey: "hospitality",
  },
  {
    id: "hostelUniform",
    group: "commercial",
    turnaroundKey: "oneTwoDays",
    bestForKey: "studentsStaff",
  },
];

export const featuredServiceIds = [
  "laundry",
  "dryCleaning",
  "ironing",
  "steamIroning",
  "washFold",
  "blanketCleaning",
] as const;
