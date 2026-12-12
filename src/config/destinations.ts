/**
 * Launch destinations (Phase 2 will add researched content for each).
 * Only names and their state or union territory are listed here; no travel
 * facts are published until they are researched, sourced and reviewed.
 */
export const LAUNCH_DESTINATIONS = [
  { slug: "delhi", name: "Delhi", region: "Delhi (National Capital Territory)" },
  { slug: "agra", name: "Agra", region: "Uttar Pradesh" },
  { slug: "jaipur", name: "Jaipur", region: "Rajasthan" },
  { slug: "udaipur", name: "Udaipur", region: "Rajasthan" },
  { slug: "jodhpur", name: "Jodhpur", region: "Rajasthan" },
  { slug: "varanasi", name: "Varanasi", region: "Uttar Pradesh" },
  { slug: "mumbai", name: "Mumbai", region: "Maharashtra" },
  { slug: "goa", name: "Goa", region: "Goa" },
  { slug: "kochi", name: "Kochi", region: "Kerala" },
  { slug: "munnar", name: "Munnar", region: "Kerala" },
  { slug: "bengaluru", name: "Bengaluru", region: "Karnataka" },
  { slug: "hyderabad", name: "Hyderabad", region: "Telangana" },
  { slug: "chennai", name: "Chennai", region: "Tamil Nadu" },
  { slug: "kolkata", name: "Kolkata", region: "West Bengal" },
  { slug: "rishikesh", name: "Rishikesh", region: "Uttarakhand" },
  { slug: "amritsar", name: "Amritsar", region: "Punjab" },
  { slug: "dharamshala", name: "Dharamshala", region: "Himachal Pradesh" },
  { slug: "manali", name: "Manali", region: "Himachal Pradesh" },
  { slug: "mathura", name: "Mathura", region: "Uttar Pradesh" },
  { slug: "vrindavan", name: "Vrindavan", region: "Uttar Pradesh" },
] as const;

export type LaunchDestination = (typeof LAUNCH_DESTINATIONS)[number];

/** Destinations featured on the homepage (a short list keeps the page light). */
export const FEATURED_DESTINATIONS = ["delhi", "jaipur", "varanasi", "kochi", "goa", "rishikesh"] as const;
