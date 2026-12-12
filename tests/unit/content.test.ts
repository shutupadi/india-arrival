import { describe, expect, it } from "vitest";
import { getDestinations } from "@/content/registry";
import { findMissingSourceIds } from "@/content/schema";
import { LAUNCH_DESTINATIONS } from "@/config/destinations";

describe("destination content", () => {
  const all = getDestinations();

  it("loads the first researched guides", () => {
    expect(all.map((d) => d.slug).sort()).toEqual(["agra", "delhi", "jaipur"]);
  });

  it("only references sources that exist", () => {
    for (const d of all) expect(findMissingSourceIds(d), d.slug).toEqual([]);
  });

  it("has at least one official source per guide", () => {
    for (const d of all)
      expect(
        d.sources.some((s) => s.isOfficial),
        d.slug,
      ).toBe(true);
  });

  it("uses https sources", () => {
    for (const d of all) for (const s of d.sources) expect(s.url.startsWith("https://"), s.url).toBe(true);
  });

  it("schedules the next review after the last verification", () => {
    for (const d of all) expect(d.verification.nextReviewBy > d.verification.lastVerified, d.slug).toBe(true);
  });

  it("only links nearby places that are launch destinations", () => {
    const slugs = new Set(LAUNCH_DESTINATIONS.map((d) => d.slug as string));
    for (const d of all) for (const n of d.nearby) expect(slugs.has(n), `${d.slug} → ${n}`).toBe(true);
  });

  it("every launch destination slug matches its guide", () => {
    const launch = new Set(LAUNCH_DESTINATIONS.map((d) => d.slug as string));
    for (const d of all) expect(launch.has(d.slug), d.slug).toBe(true);
  });
});
