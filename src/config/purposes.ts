export const PURPOSES = ["vacation", "medical", "education", "business", "spirituality", "family"] as const;
export type Purpose = (typeof PURPOSES)[number];

/** Vacation, Medical and Education are the primary product journeys. */
export const PRIMARY_PURPOSES: readonly Purpose[] = ["vacation", "medical", "education"];

export function isPurpose(value: unknown): value is Purpose {
  return typeof value === "string" && (PURPOSES as readonly string[]).includes(value);
}

/** Planned capabilities per purpose and the roadmap phase that delivers them. Labels live in messages. */
export const PURPOSE_FEATURES: Record<Purpose, { key: string; phase: number }[]> = {
  vacation: [
    { key: "destinations", phase: 2 },
    { key: "hiddenGems", phase: 2 },
    { key: "itinerary", phase: 4 },
    { key: "transport", phase: 5 },
    { key: "stays", phase: 7 },
  ],
  medical: [
    { key: "hospitals", phase: 8 },
    { key: "nearbyStays", phase: 8 },
    { key: "companion", phase: 8 },
    { key: "checklist", phase: 8 },
    { key: "transport", phase: 5 },
  ],
  education: [
    { key: "universities", phase: 9 },
    { key: "scholarships", phase: 9 },
    { key: "compare", phase: 9 },
    { key: "relocation", phase: 9 },
    { key: "housing", phase: 9 },
  ],
  business: [
    { key: "districts", phase: 10 },
    { key: "coworking", phase: 10 },
    { key: "etiquette", phase: 10 },
    { key: "transport", phase: 5 },
  ],
  spirituality: [
    { key: "yoga", phase: 10 },
    { key: "pilgrimage", phase: 10 },
    { key: "templeEtiquette", phase: 10 },
    { key: "destinations", phase: 2 },
  ],
  family: [
    { key: "airport", phase: 5 },
    { key: "intercity", phase: 5 },
    { key: "familyActivities", phase: 10 },
    { key: "itinerary", phase: 4 },
  ],
};
