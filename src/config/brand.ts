/**
 * Branding is configurable. "India Arrival" is a working name: change it here
 * or through environment variables without touching components.
 */
export const brand = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME ?? "India Arrival",
  shortName: process.env.NEXT_PUBLIC_BRAND_SHORT_NAME ?? "Arrival",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  themeColor: "#174C3C",
  backgroundColor: "#FAF9F6",
} as const;

export type Brand = typeof brand;
