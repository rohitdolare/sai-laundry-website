import { branches, hours } from "@/content/branches";

export const siteConfig = {
  name: "Sai Laundry",
  tagline: "Trusted Care for Every Fabric Since 2001",
  description:
    "Premium laundry and dry cleaning in Shiroli Pulachi since 2001. Family-owned garment care with transparent pricing.",
  url: "https://sailaundry.in",
  established: 2001,
  founder: "Shri Shivaji Kondiba Dolare",
};

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    name: siteConfig.name,
    description: siteConfig.description,
    foundingDate: String(siteConfig.established),
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    areaServed: {
      "@type": "Place",
      name: "Shiroli Pulachi, Kolhapur",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
          "Monday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    specialOpeningHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Tuesday",
        opens: "00:00",
        closes: "00:00",
        description: `${hours.closedDay} Closed`,
      },
    ],
    department: branches.map((b) => ({
      "@type": "DryCleaningOrLaundry",
      name: `Sai Laundry — ${b.name}`,
      telephone: `+91${b.phone}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.addressLines[0],
        addressLocality: "Shiroli Pulachi",
        addressRegion: "Maharashtra",
        postalCode: "416122",
        addressCountry: "IN",
      },
    })),
  };
}
