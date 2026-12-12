import { z } from "zod";

/**
 * Content model for factual travel content (Phase 2).
 * Every factual record carries sources and verification metadata. Records are
 * typed files today and map 1:1 onto the database tables in DATABASE.md later.
 */

export const SourceSchema = z.object({
  id: z.string().min(1),
  url: z.url(),
  publisher: z.string().min(1),
  title: z.string().min(1),
  /** Government or the institution itself, as opposed to editorial or third-party sources. */
  isOfficial: z.boolean(),
  accessed: z.iso.date(),
});
export type Source = z.infer<typeof SourceSchema>;

export const ContentStatusSchema = z.enum(["draft", "under_review", "published", "archived"]);

export const VerificationSchema = z.object({
  status: ContentStatusSchema,
  lastVerified: z.iso.date(),
  nextReviewBy: z.iso.date(),
  researchedBy: z.string().min(1),
});

/** A fact with the sources that support it. Text without sources is not allowed. */
export const SourcedTextSchema = z.object({
  text: z.string().min(1),
  sourceIds: z.array(z.string()).min(1),
});
export type SourcedText = z.infer<typeof SourcedTextSchema>;

export const MonthSchema = z.number().int().min(1).max(12);

export const DESTINATION_CATEGORIES = [
  "mountains",
  "beaches",
  "heritage",
  "monuments",
  "wildlife",
  "adventure",
  "spiritual",
  "architecture",
  "food",
  "nightlife",
  "shopping",
  "rural",
  "luxury",
  "backpacking",
  "photography",
  "festivals",
  "wellness",
  "hiddenGems",
] as const;
export const CategorySchema = z.enum(DESTINATION_CATEGORIES);

/**
 * Photos are supplied by the team. Put files in public/media/destinations/<slug>/
 * and describe them here. Licence and credit are required before a photo is shown.
 */
export const PhotoSchema = z.object({
  /** Path under /public, e.g. "/media/destinations/jaipur/hawa-mahal.jpg" */
  src: z.string().startsWith("/media/"),
  alt: z.string().min(5),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  credit: z.string().min(1),
  licence: z.string().min(1),
  sourceUrl: z.url().optional(),
});
export type Photo = z.infer<typeof PhotoSchema>;

export const GeoPointSchema = z.object({ lat: z.number().min(6).max(38), lng: z.number().min(68).max(98) });

export const AttractionSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  summary: SourcedTextSchema,
  categories: z.array(CategorySchema).min(1),
  location: GeoPointSchema.optional(),
  /** Free text exactly as the official source states it, e.g. "Sunrise to sunset; closed Fridays". */
  openingHours: SourcedTextSchema.optional(),
  /** Ticket prices in INR as published by the official source. */
  tickets: z
    .object({
      prices: z.array(z.object({ label: z.string(), amountInr: z.number().int().nonnegative() })).min(1),
      sourceIds: z.array(z.string()).min(1),
    })
    .optional(),
  accessibility: SourcedTextSchema.optional(),
  officialUrl: z.url().optional(),
  photo: PhotoSchema.optional(),
});
export type Attraction = z.infer<typeof AttractionSchema>;

export const DestinationSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  /** State or union territory slug */
  region: z.string().min(1),
  location: GeoPointSchema,
  categories: z.array(CategorySchema).min(1),
  overview: SourcedTextSchema,
  heroPhoto: PhotoSchema.optional(),
  bestMonths: z.object({ months: z.array(MonthSchema).min(1), note: SourcedTextSchema }).optional(),
  suggestedDays: z.object({ min: z.number().int().positive(), max: z.number().int().positive() }).optional(),
  gettingThere: z
    .object({
      airports: z.array(z.object({ name: z.string(), code: z.string().length(3) })).default([]),
      railwayStations: z.array(z.object({ name: z.string(), code: z.string().min(2).max(5) })).default([]),
      note: SourcedTextSchema.optional(),
    })
    .optional(),
  localTransport: SourcedTextSchema.optional(),
  localLanguages: z.array(z.string()).default([]),
  etiquette: z.array(SourcedTextSchema).default([]),
  commonDifficulties: z.array(SourcedTextSchema).default([]),
  soloAndWomenNotes: z.array(SourcedTextSchema).default([]),
  attractions: z.array(AttractionSchema).default([]),
  /** Time-bound notices (temporary closures, ticketing changes). Hidden after validUntil. */
  notices: z.array(SourcedTextSchema.extend({ validUntil: z.iso.date() })).default([]),
  nearby: z.array(z.string()).default([]),
  sources: z.array(SourceSchema).min(1),
  verification: VerificationSchema,
});
export type Destination = z.infer<typeof DestinationSchema>;

/** Every sourceId referenced in a record must exist in its sources list. */
export function findMissingSourceIds(dest: Destination): string[] {
  const known = new Set(dest.sources.map((s) => s.id));
  const refs: string[] = [];
  const collect = (t?: SourcedText) => t && refs.push(...t.sourceIds);
  collect(dest.overview);
  collect(dest.bestMonths?.note);
  collect(dest.gettingThere?.note);
  collect(dest.localTransport);
  [...dest.etiquette, ...dest.commonDifficulties, ...dest.soloAndWomenNotes, ...dest.notices].forEach(collect);
  for (const a of dest.attractions) {
    collect(a.summary);
    collect(a.openingHours);
    collect(a.accessibility);
    if (a.tickets) refs.push(...a.tickets.sourceIds);
  }
  return [...new Set(refs.filter((id) => !known.has(id)))];
}
