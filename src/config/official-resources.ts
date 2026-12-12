/**
 * Verified official resources. Every entry records where it was checked and when.
 * Re-verify before `nextReviewBy`. Do not add entries without a source.
 */
export interface OfficialResource {
  id: string;
  url: string;
  /** Organisation that publishes the resource */
  publisher: string;
  lastVerified: string; // ISO date
  nextReviewBy: string; // ISO date
}

export const OFFICIAL_RESOURCES = {
  eVisa: {
    id: "eVisa",
    url: "https://indianvisaonline.gov.in/evisa/",
    publisher: "Government of India, Bureau of Immigration",
    lastVerified: "2026-12-12",
    nextReviewBy: "2027-03-12",
  },
  fakeVisaAdvisory: {
    id: "fakeVisaAdvisory",
    url: "https://www.cgisf.gov.in/page/important-advisory-on-fake-indian-e-visa-websites/",
    publisher: "Consulate General of India, San Francisco",
    lastVerified: "2026-12-12",
    nextReviewBy: "2027-03-12",
  },
  tourismMinistry: {
    id: "tourismMinistry",
    url: "https://tourism.gov.in/",
    publisher: "Ministry of Tourism, Government of India",
    lastVerified: "2026-12-12",
    nextReviewBy: "2027-06-12",
  },
  studyInIndia: {
    id: "studyInIndia",
    url: "https://studyinindia.gov.in/",
    publisher: "Ministry of Education, Government of India",
    lastVerified: "2026-12-12",
    nextReviewBy: "2027-06-12",
  },
  erss: {
    id: "erss",
    url: "https://www.mha.gov.in/en/commoncontent/emergency-response-support-system-erss",
    publisher: "Ministry of Home Affairs, Government of India",
    lastVerified: "2026-12-12",
    nextReviewBy: "2027-03-12",
  },
  touristHelpline: {
    id: "touristHelpline",
    url: "https://tourism.gov.in/sites/default/files/2026-02/Ministry%20of%20Tourism%20has%20set%20up%20a%2024x7%20Multi-Lingual%20Tourist%20Helpline.pdf",
    publisher: "Ministry of Tourism, Government of India (press release, 5 February 2026)",
    lastVerified: "2026-12-12",
    nextReviewBy: "2027-03-12",
  },
} as const satisfies Record<string, OfficialResource>;

export type OfficialResourceId = keyof typeof OFFICIAL_RESOURCES;

/** Verified emergency contacts shown in the Safety Centre. */
export const EMERGENCY_CONTACTS = [
  { id: "emergency", number: "112", tel: "112", source: "erss" },
  { id: "touristHelpline", number: "1800-11-1363", tel: "18001111363", source: "touristHelpline" },
  { id: "touristHelplineShort", number: "1363", tel: "1363", source: "touristHelpline" },
] as const satisfies readonly { id: string; number: string; tel: string; source: OfficialResourceId }[];

export const PURPOSE_RESOURCES: Record<string, OfficialResourceId[]> = {
  vacation: ["eVisa", "tourismMinistry", "fakeVisaAdvisory"],
  medical: ["eVisa", "fakeVisaAdvisory"],
  education: ["studyInIndia", "eVisa"],
  business: ["eVisa", "fakeVisaAdvisory"],
  spirituality: ["eVisa", "tourismMinistry"],
  family: ["eVisa", "fakeVisaAdvisory"],
};
