import { z } from "zod";
import { DestinationSchema, findMissingSourceIds, type Destination } from "./schema";
import { delhi } from "./destinations/delhi";
import { agra } from "./destinations/agra";
import { jaipur } from "./destinations/jaipur";

export type DestinationInput = z.input<typeof DestinationSchema>;

export const REGIONS: Record<string, string> = {
  delhi: "Delhi (National Capital Territory)",
  "uttar-pradesh": "Uttar Pradesh",
  rajasthan: "Rajasthan",
  maharashtra: "Maharashtra",
  goa: "Goa",
  kerala: "Kerala",
  karnataka: "Karnataka",
  telangana: "Telangana",
  "tamil-nadu": "Tamil Nadu",
  "west-bengal": "West Bengal",
  uttarakhand: "Uttarakhand",
  punjab: "Punjab",
  "himachal-pradesh": "Himachal Pradesh",
};

/** Parse and cross-check every record at build time; a broken record fails the build. */
function load(input: DestinationInput): Destination {
  const dest = DestinationSchema.parse(input);
  const missing = findMissingSourceIds(dest);
  if (missing.length) throw new Error(`${dest.slug}: unknown sourceIds ${missing.join(", ")}`);
  if (!REGIONS[dest.region]) throw new Error(`${dest.slug}: unknown region ${dest.region}`);
  return dest;
}

const ALL: Destination[] = [delhi, agra, jaipur].map(load);

/** Guides that are visible on the site: under review (shown with a draft notice) or published. */
export function getDestinations(): Destination[] {
  return ALL.filter((d) => d.verification.status === "published" || d.verification.status === "under_review");
}

export function getDestination(slug: string): Destination | undefined {
  return getDestinations().find((d) => d.slug === slug);
}

export function hasGuide(slug: string): boolean {
  return getDestinations().some((d) => d.slug === slug);
}
