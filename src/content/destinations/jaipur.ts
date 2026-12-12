import type { DestinationInput } from "../registry";

const VERIFIED = "2026-12-12";

export const jaipur: DestinationInput = {
  slug: "jaipur",
  name: "Jaipur",
  region: "rajasthan",
  location: { lat: 26.9124, lng: 75.7873 },
  categories: ["heritage", "monuments", "architecture", "food", "shopping"],
  overview: {
    text: 'Rajasthan\'s capital, the "Pink City", was established in 1727 and forms the Golden Triangle with Delhi and Agra. It has two UNESCO World Heritage Sites, Amber Fort and Jantar Mantar, alongside Hawa Mahal, City Palace, Jal Mahal and the Nahargarh and Jaigarh forts.',
    sourceIds: ["ii-jaipur"],
  },
  bestMonths: {
    months: [11, 12, 1, 2],
    note: {
      text: "Incredible India's monthly temperature data ranges from about 3.5–27.6°C in January to about 22–45°C in May and June.",
      sourceIds: ["ii-jaipur"],
    },
  },
  gettingThere: {
    airports: [{ name: "Jaipur International Airport", code: "JAI" }],
    railwayStations: [{ name: "Jaipur Junction", code: "JP" }],
    note: {
      text: "Jaipur is about 5 hours from Delhi by road on NH 8, with private and state-run buses. Jaipur Junction has direct trains to major cities including Delhi.",
      sourceIds: ["ii-jaipur"],
    },
  },
  attractions: [
    {
      slug: "amber-fort",
      name: "Amber (Amer) Fort",
      summary: {
        text: "A UNESCO World Heritage Site commissioned by Maharaja Man Singh I in 1592, about 11 km from central Jaipur. Highlights include the Sheesh Mahal (mirror palace), Suraj Pol and Jaleb Chowk. The climb up is steep.",
        sourceIds: ["ii-amber"],
      },
      categories: ["heritage", "monuments", "architecture"],
      location: { lat: 26.9855, lng: 75.8513 },
      openingHours: {
        text: "9:00 AM to 6:00 PM. Evening light and sound show at 7:30 PM (English) and 8:00 PM (Hindi).",
        sourceIds: ["ii-amber"],
      },
    },
  ],
  etiquette: [],
  commonDifficulties: [
    {
      text: "Entry fees at Rajasthan state monuments, including Amber Fort and Hawa Mahal, were revised from 1 January 2026. We list prices only once we can confirm them on an official source, so check at the ticket counter or official booking site.",
      sourceIds: ["pinkcity-fees"],
    },
  ],
  nearby: ["delhi", "agra", "udaipur", "jodhpur"],
  sources: [
    {
      id: "ii-jaipur",
      url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur",
      publisher: "Incredible India, Ministry of Tourism",
      title: "Jaipur",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "ii-amber",
      url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/amber-fort",
      publisher: "Incredible India, Ministry of Tourism",
      title: "Amber Fort",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "pinkcity-fees",
      url: "https://www.pinkcitypost.com/visiting-jaipurs-heritage-sites-to-cost-more-from-jan-1-what-tourists-should-know/",
      publisher: "Pinkcity Post",
      title: "Visiting Jaipur's heritage sites to cost more from Jan 1",
      isOfficial: false,
      accessed: VERIFIED,
    },
  ],
  verification: {
    status: "under_review",
    lastVerified: VERIFIED,
    nextReviewBy: "2027-03-12",
    researchedBy: "India Arrival editorial (AI-assisted research)",
  },
};
