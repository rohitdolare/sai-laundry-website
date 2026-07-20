export type Branch = {
  id: string;
  name: string;
  manager: string;
  phone: string;
  whatsapp: string;
  addressLines: string[];
  mapEmbedUrl: string;
  mapLink: string;
};

export const hours = {
  openDays: "Wednesday – Monday",
  openHours: "9:00 AM – 8:00 PM",
  closedDay: "Tuesday",
} as const;

export const serviceAreaNote =
  "Shiroli Pulachi only · Walk-in only · No pickup or delivery";

export const branches: Branch[] = [
  {
    id: "korgaokar",
    name: "Branch 1 — Korgaokar Colony",
    manager: "Shri Sugriv Shivaji Dolare",
    phone: "9689907096",
    whatsapp: "919689907096",
    addressLines: [
      "Korgaokar Colony",
      "Shiroli Pulachi",
      "Kolhapur 416122",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Korgaokar+Colony+Shiroli+Pulachi+Kolhapur+416122&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Korgaokar+Colony+Shiroli+Pulachi+Kolhapur+416122",
  },
  {
    id: "main-road",
    name: "Branch 2 — Shiroli Main Road",
    manager: "Shri Ankush Dolare",
    phone: "9922937096",
    whatsapp: "919922937096",
    addressLines: [
      "Shiroli Main Road",
      "Near Saibaba Mandir",
      "Shiroli, Kolhapur 416122",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Saibaba+Mandir+Shiroli+Main+Road+Kolhapur+416122&output=embed",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Saibaba+Mandir+Shiroli+Main+Road+Kolhapur+416122",
  },
];

export const primaryBranch = branches[0];
