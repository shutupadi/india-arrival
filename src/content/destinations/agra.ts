import type { DestinationInput } from "../registry";

const VERIFIED = "2026-12-12";

export const agra: DestinationInput = {
  slug: "agra",
  name: "Agra",
  region: "uttar-pradesh",
  location: { lat: 27.1767, lng: 78.0081 },
  categories: ["heritage", "monuments", "architecture", "photography"],
  overview: {
    text: "Agra, on the Yamuna river in Uttar Pradesh, is home to the Taj Mahal, the white marble mausoleum Mughal Emperor Shah Jahan commissioned in 1631 in memory of Empress Mumtaz Mahal. The city's monuments include Agra Fort, Itimad-ud-Daulah and Akbar's Tomb at Sikandra, with Fatehpur Sikri nearby.",
    sourceIds: ["agra-nic-taj", "ii-taj", "taj-ticketing"],
  },
  bestMonths: {
    months: [11, 12, 1, 2],
    note: {
      text: "Incredible India's monthly temperature data shows the coolest months are December to February, and highs above 43°C from April to June.",
      sourceIds: ["ii-taj"],
    },
  },
  gettingThere: {
    airports: [{ name: "Agra Airport (Kheria)", code: "AGR" }],
    railwayStations: [{ name: "Agra Cantt", code: "AGC" }],
    note: {
      text: "The Taj Mahal is about 6 km from Agra Cantt railway station, 13 km from Agra Airport (Kheria) and 4 km from the inter-state bus terminal (ISBT).",
      sourceIds: ["agra-nic-taj"],
    },
  },
  localTransport: {
    text: "Petrol and diesel vehicles are not allowed within 500 m of the Taj Mahal. Free battery buses and paid golf carts run from the Shilpgram (Eastern Gate) and Western Gate parking areas.",
    sourceIds: ["agra-nic-taj"],
  },
  attractions: [
    {
      slug: "taj-mahal",
      name: "Taj Mahal",
      summary: {
        text: "A UNESCO World Heritage Site, the ivory-white marble mausoleum built for Mumtaz Mahal; Shah Jahan is buried here beside her. About 22,000 artisans worked on it over roughly 17 years.",
        sourceIds: ["ii-taj", "agra-nic-taj"],
      },
      categories: ["heritage", "monuments", "architecture"],
      location: { lat: 27.1751, lng: 78.0421 },
      openingHours: {
        text: "Opens 30 minutes before sunrise and closes 30 minutes before sunset. Closed on Fridays (the mosque opens only for Friday prayers). Night viewing runs 8:30 PM to 12:30 AM on the full-moon night and two days either side, except Fridays and during Ramzan, with a separate ticket.",
        sourceIds: ["taj-hours", "agra-nic-taj"],
      },
      tickets: {
        prices: [
          { label: "foreign", amountInr: 1100 },
          { label: "saarcBimstec", amountInr: 540 },
          { label: "indian", amountInr: 50 },
          { label: "mainMausoleum", amountInr: 200 },
          { label: "under15", amountInr: 0 },
        ],
        sourceIds: ["taj-hours", "taj-ticketing"],
      },
      officialUrl: "https://tajmahal.gov.in/",
    },
    {
      slug: "agra-fort",
      name: "Agra Fort",
      summary: {
        text: "A Mughal fort in the city, ticketed by the Archaeological Survey of India. Unlike the Taj Mahal, it is open on Fridays.",
        sourceIds: ["taj-ticketing"],
      },
      categories: ["heritage", "monuments"],
      tickets: {
        prices: [
          { label: "foreign", amountInr: 650 },
          { label: "saarcBimstec", amountInr: 90 },
          { label: "indian", amountInr: 50 },
          { label: "under15", amountInr: 0 },
        ],
        sourceIds: ["taj-ticketing"],
      },
    },
    {
      slug: "fatehpur-sikri",
      name: "Fatehpur Sikri",
      summary: {
        text: "A ticketed Mughal monument complex near Agra, managed by the Archaeological Survey of India.",
        sourceIds: ["taj-ticketing"],
      },
      categories: ["heritage", "monuments", "architecture"],
      tickets: {
        prices: [
          { label: "foreign", amountInr: 610 },
          { label: "saarcBimstec", amountInr: 50 },
          { label: "indian", amountInr: 50 },
          { label: "under15", amountInr: 0 },
        ],
        sourceIds: ["taj-ticketing"],
      },
    },
  ],
  commonDifficulties: [
    {
      text: "Weekday ticket prices are shown. Agra Fort, Fatehpur Sikri and other Agra monuments list slightly lower foreigner prices on Fridays and for visitors who already hold a Taj Mahal ticket for the same day.",
      sourceIds: ["taj-ticketing"],
    },
    {
      text: "Buying tickets online is cheaper: the official site lists ₹50 off each foreign Taj Mahal ticket and ₹5 off each Indian ticket.",
      sourceIds: ["taj-hours"],
    },
  ],
  nearby: ["delhi", "jaipur", "mathura", "vrindavan"],
  sources: [
    {
      id: "taj-hours",
      url: "https://tajmahal.gov.in/visiting-hours.aspx",
      publisher: "Taj Mahal official website (Government of Uttar Pradesh / ASI)",
      title: "Visiting hours and entry fee",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "taj-ticketing",
      url: "https://tajmahal.gov.in/ticketing.aspx",
      publisher: "Taj Mahal official website (Government of Uttar Pradesh / ASI)",
      title: "Ticketing and entry fee of monuments in Agra",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "agra-nic-taj",
      url: "https://agra.nic.in/tourist-place/tajmahal/",
      publisher: "District Administration Agra (NIC)",
      title: "Taj Mahal",
      isOfficial: true,
      accessed: VERIFIED,
    },
    {
      id: "ii-taj",
      url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal",
      publisher: "Incredible India, Ministry of Tourism",
      title: "Taj Mahal",
      isOfficial: true,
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
