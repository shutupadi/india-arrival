import type { DestinationInput } from "../registry";

const VERIFIED = "2026-12-12";

export const delhi: DestinationInput = {
  slug: "delhi",
  name: "Delhi",
  region: "delhi",
  location: { lat: 28.6139, lng: 77.209 },
  categories: ["heritage", "monuments", "architecture", "food", "shopping"],
  overview: {
    text: "India's capital and the main international gateway for northern India. Its monuments span centuries, from the Qutub Minar, begun in 1199, to Humayun's Tomb, the first substantial example of Mughal architecture in India, and the Red Fort, built by Shah Jahan between 1638 and 1648.",
    sourceIds: ["dt-qutub", "dt-humayun", "ii-redfort"],
  },
  bestMonths: {
    months: [11, 12, 1, 2],
    note: {
      text: "Incredible India's monthly temperature data shows lows of 3–10°C from December to February and highs of 40°C or more from April to June.",
      sourceIds: ["ii-redfort"],
    },
  },
  gettingThere: {
    airports: [{ name: "Indira Gandhi International Airport", code: "DEL" }],
    railwayStations: [
      { name: "New Delhi", code: "NDLS" },
      { name: "Old Delhi (Delhi Junction)", code: "DLI" },
      { name: "Hazrat Nizamuddin", code: "NZM" },
    ],
    note: {
      text: "Delhi has three main railway stations (New Delhi, Old Delhi and Hazrat Nizamuddin) and inter-state bus terminals at Kashmiri Gate, Sarai Kale Khan and Anand Vihar. Check which station your train uses: they are in different parts of the city.",
      sourceIds: ["dt-reach"],
    },
  },
  notices: [
    {
      text: "Temporary ticketing change: from 4 December 2026 to 21 March 2027, entry to 11 ASI-protected Delhi monuments, including the Red Fort, Qutub Minar and Humayun's Tomb, is through the India Biennale pass instead of individual tickets. A one-day pass was reported at ₹100. Confirm current rules before you go.",
      sourceIds: ["timeout-biennale", "air-biennale"],
      validUntil: "2027-03-21",
    },
  ],
  attractions: [
    {
      slug: "red-fort",
      name: "Red Fort (Lal Qila)",
      summary: {
        text: "A UNESCO World Heritage Site built by Emperor Shah Jahan between 1638 and 1648, surrounded by an 18 m wall. It was the residence of the Mughal emperors for almost 200 years.",
        sourceIds: ["ii-redfort"],
      },
      categories: ["heritage", "monuments", "architecture"],
      location: { lat: 28.6562, lng: 77.241 },
      openingHours: {
        text: "Open every day, including Mondays, under an ASI order of 13 February 2026 (it was previously closed on Mondays). It can close at short notice for national events.",
        sourceIds: ["bs-redfort"],
      },
    },
    {
      slug: "qutub-minar",
      name: "Qutub Minar",
      summary: {
        text: "Qutbu'd-Din Aibak laid the foundation in 1199; his successor Iltutmish added three more storeys between 1211 and 1236.",
        sourceIds: ["dt-qutub"],
      },
      categories: ["heritage", "monuments", "architecture"],
      location: { lat: 28.5245, lng: 77.1855 },
      openingHours: { text: "Sunrise to 8:00 PM.", sourceIds: ["dt-qutub"] },
    },
    {
      slug: "humayuns-tomb",
      name: "Humayun's Tomb",
      summary: {
        text: "Built in 1565 by Bega Begam, nine years after Humayun's death, near the crossing of Mathura Road and Lodhi Road. The nearest metro station is JLN Stadium.",
        sourceIds: ["dt-humayun"],
      },
      categories: ["heritage", "monuments", "architecture"],
      location: { lat: 28.5933, lng: 77.2507 },
      openingHours: { text: "Daily, sunrise to sunset.", sourceIds: ["dt-humayun"] },
    },
  ],
  nearby: ["agra", "jaipur", "rishikesh", "amritsar"],
  sources: [
    {
      id: "dt-reach",
      url: "https://delhitourism.gov.in/aboutus/how_to_reach.html",
      publisher: "Delhi Tourism, Government of NCT of Delhi",
      title: "How to reach",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "dt-qutub",
      url: "https://www.delhitourism.gov.in/tourist_place/qutab_minar.html",
      publisher: "Delhi Tourism, Government of NCT of Delhi",
      title: "Qutab Minar",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "dt-humayun",
      url: "https://www.delhitourism.gov.in/tourist_place/humayun_tomb.html",
      publisher: "Delhi Tourism, Government of NCT of Delhi",
      title: "Humayun's Tomb",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "ii-redfort",
      url: "https://www.incredibleindia.gov.in/en/delhi/delhi/red-fort",
      publisher: "Incredible India, Ministry of Tourism",
      title: "Red Fort",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "bs-redfort",
      url: "https://www.business-standard.com/india-news/red-fort-to-remain-open-on-all-days-of-week-asi-126022100547_1.html",
      publisher: "Business Standard (reporting an ASI order)",
      title: "Red Fort to remain open on all days of the week",
      isOfficial: false,
      accessed: VERIFIED,
    },
    {
      id: "timeout-biennale",
      url: "https://www.timeout.com/delhi/news/entry-to-red-fort-qutub-minar-and-more-now-requires-an-india-biennale-pass-120726",
      publisher: "Time Out Delhi (reporting an ASI order)",
      title: "Entry to Red Fort, Qutub Minar and more now requires an India Biennale pass",
      isOfficial: false,
      accessed: VERIFIED,
    },
    {
      id: "air-biennale",
      url: "https://newsonair.gov.in/iaadb-2026-to-be-held-from-december-4-in-new-delhi/",
      publisher: "All India Radio News",
      title: "IAADB 2026 to be held from December 4 in New Delhi",
      isOfficial: true,
      accessed: VERIFIED,
    },
  ],
  verification: {
    status: "under_review",
    lastVerified: VERIFIED,
    nextReviewBy: "2027-03-01",
    researchedBy: "India Arrival editorial (AI-assisted research)",
  },
};
