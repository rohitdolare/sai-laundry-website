/** Shared business policies — single source for Home, FAQ, Pricing, Branches */
export const policies = {
  serviceArea: "Shiroli Pulachi only",
  walkInOnly: true,
  pickupDelivery: false,
  ratesSameAtBothBranches: true,
  turnaround: {
    ironing: "Same day or next day (depending on load)",
    dryCleaning: "Typically 2–3 days",
    household: "2–4 days or as confirmed at counter",
    express: "Available on request — ask at counter",
  },
  howItWorks: [
    { id: "bring", step: 1 },
    { id: "care", step: 2 },
    { id: "collect", step: 3 },
  ] as const,
} as const;
