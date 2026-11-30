export type PlaceType = "hotel" | "attraction" | "food" | "shop" | "refill" | "transit" | "workshop";

export const placeTypes: Record<PlaceType, { label: string; icon: string }> = {
  hotel: { label: "Hotels", icon: "🏨" },
  attraction: { label: "Attractions", icon: "🌴" },
  food: { label: "Local & plant-based food", icon: "🥗" },
  shop: { label: "Local shops", icon: "🛍️" },
  refill: { label: "Refill stations", icon: "💧" },
  transit: { label: "Transit stops", icon: "🚇" },
  workshop: { label: "Craft workshops", icon: "🧵" },
};

export const ecoCriteria = [
  { key: "energy", label: "Renewable energy" },
  { key: "waste", label: "Waste reduction" },
  { key: "local", label: "Local sourcing" },
  { key: "cert", label: "Certification" },
] as const;
export type EcoBreakdown = Record<(typeof ecoCriteria)[number]["key"], number>; // each 0–25

export type Place = {
  id: string; name: string; type: PlaceType; area: string; lat: number; lng: number;
  blurb: string; hours: string; score: EcoBreakdown; offer?: string;
};

const s = (energy: number, waste: number, local: number, cert: number): EcoBreakdown => ({ energy, waste, local, cert });

export const places: Place[] = [
  { id: "sustainable-city", name: "The Sustainable City", type: "attraction", area: "Al Qudra Rd", lat: 25.026, lng: 55.282, blurb: "Net-zero community with solar homes, urban farms and car-free streets.", hours: "Open 24 hours", score: s(25, 22, 20, 22) },
  { id: "miracle-garden", name: "Dubai Miracle Garden", type: "attraction", area: "Al Barsha South", lat: 25.06, lng: 55.244, blurb: "150 million flowers, watered with recycled water.", hours: "9am – 9pm", score: s(12, 18, 15, 10), offer: "10% off entry for 100 coins" },
  { id: "ras-al-khor", name: "Ras Al Khor Wildlife Sanctuary", type: "attraction", area: "Ras Al Khor", lat: 25.188, lng: 55.33, blurb: "Flamingo wetlands right inside the city.", hours: "7:30am – 5:30pm", score: s(15, 22, 20, 25) },
  { id: "al-qudra", name: "Al Qudra Lakes", type: "attraction", area: "Saih Al Salam", lat: 24.835, lng: 55.37, blurb: "Desert lakes, cycling tracks and bird watching.", hours: "Open 24 hours", score: s(10, 15, 18, 12) },
  { id: "expo-terra", name: "Terra – Sustainability Pavilion", type: "attraction", area: "Expo City", lat: 24.963, lng: 55.152, blurb: "Net-zero pavilion with a solar canopy and water from the air.", hours: "10am – 7pm", score: s(25, 24, 18, 25), offer: "10% off entry for 100 coins" },
  { id: "green-planet", name: "The Green Planet", type: "attraction", area: "City Walk", lat: 25.205, lng: 55.262, blurb: "Indoor tropical rainforest with 3,000 plants and animals.", hours: "10am – 6pm", score: s(14, 16, 12, 18) },
  { id: "zabeel-park", name: "Zabeel Park", type: "attraction", area: "Zabeel", lat: 25.235, lng: 55.298, blurb: "Big green park with a solar-powered science zone.", hours: "8am – 11pm", score: s(16, 14, 12, 10) },
  { id: "coca-cola-arena-garden", name: "Quranic Park", type: "attraction", area: "Al Khawaneej", lat: 25.234, lng: 55.497, blurb: "Botanical park of plants named in the Quran.", hours: "8am – 10pm", score: s(10, 14, 18, 8) },
  { id: "rove-downtown", name: "Rove Downtown", type: "hotel", area: "Downtown", lat: 25.19, lng: 55.283, blurb: "Green Key certified, refill stations on every floor.", hours: "Check-in 3pm", score: s(14, 20, 12, 22) },
  { id: "bab-al-shams", name: "Bab Al Shams Desert Resort", type: "hotel", area: "Desert", lat: 24.817, lng: 55.236, blurb: "Low-impact desert stay with local produce.", hours: "Check-in 3pm", score: s(12, 16, 22, 15) },
  { id: "al-naseem", name: "Jumeirah Al Naseem", type: "hotel", area: "Umm Suqeim", lat: 25.135, lng: 55.186, blurb: "Turtle rehabilitation project and plastic-free rooms.", hours: "Check-in 3pm", score: s(15, 22, 16, 23) },
  { id: "hilton-sustainable", name: "Hilton Garden Inn Al Mina", type: "hotel", area: "Al Mina", lat: 25.24, lng: 55.282, blurb: "LEED Gold building with a rooftop solar array.", hours: "Check-in 2pm", score: s(18, 14, 8, 20) },
  { id: "bee-cafe", name: "Wild & The Moon", type: "food", area: "Alserkal Avenue", lat: 25.14, lng: 55.226, blurb: "Plant-based, organic and zero-waste kitchen.", hours: "8am – 9pm", score: s(10, 24, 20, 18), offer: "Free drink for 250 coins" },
  { id: "folly", name: "Seva Table", type: "food", area: "Jumeirah", lat: 25.205, lng: 55.248, blurb: "Vegan café in a garden villa.", hours: "8am – 10pm", score: s(8, 20, 18, 10), offer: "Free drink for 250 coins" },
  { id: "teible", name: "Teible", type: "food", area: "Jameel Arts Centre", lat: 25.226, lng: 55.343, blurb: "Farm-to-table menu built on UAE growers.", hours: "12pm – 10pm", score: s(10, 18, 25, 12) },
  { id: "arabian-tea-house", name: "Arabian Tea House", type: "food", area: "Al Fahidi", lat: 25.264, lng: 55.299, blurb: "Emirati breakfast with local dates and camel milk.", hours: "7:30am – 10pm", score: s(6, 12, 22, 6) },
  { id: "farmers-market", name: "Ripe Market", type: "shop", area: "Academy Park", lat: 25.111, lng: 55.164, blurb: "Weekend market of local farmers and makers.", hours: "Fri–Sat 9am – 6pm", score: s(8, 18, 25, 10), offer: "AED 50 voucher for 500 coins" },
  { id: "refill-store", name: "The Refill Store", type: "shop", area: "Al Quoz", lat: 25.14, lng: 55.232, blurb: "Bring-your-own-jar store for food and cleaning goods.", hours: "9am – 8pm", score: s(10, 25, 16, 12) },
  { id: "al-fahidi-souk", name: "Al Fahidi Craft Souk", type: "shop", area: "Al Fahidi", lat: 25.263, lng: 55.3, blurb: "Emirati crafts sold by the people who make them.", hours: "10am – 10pm", score: s(5, 12, 24, 8) },
  { id: "kite-refill", name: "#DubaiCan refill – Kite Beach", type: "refill", area: "Kite Beach", lat: 25.159, lng: 55.204, blurb: "Free chilled water refill fountain.", hours: "Open 24 hours", score: s(10, 25, 15, 20) },
  { id: "marina-refill", name: "#DubaiCan refill – Marina Walk", type: "refill", area: "Dubai Marina", lat: 25.08, lng: 55.14, blurb: "Free refill on the marina walk.", hours: "Open 24 hours", score: s(10, 25, 15, 20) },
  { id: "seef-refill", name: "#DubaiCan refill – Al Seef", type: "refill", area: "Al Seef", lat: 25.264, lng: 55.304, blurb: "Heritage district refill point.", hours: "Open 24 hours", score: s(10, 25, 15, 20) },
  { id: "jbr-refill", name: "#DubaiCan refill – JBR", type: "refill", area: "JBR", lat: 25.078, lng: 55.133, blurb: "Beachside refill by The Walk.", hours: "Open 24 hours", score: s(10, 25, 15, 20) },
  { id: "creek-refill", name: "#DubaiCan refill – Creek Park", type: "refill", area: "Creek Park", lat: 25.24, lng: 55.33, blurb: "Refill by the park's main gate.", hours: "8am – 11pm", score: s(10, 25, 15, 20) },
  { id: "burjuman-metro", name: "BurJuman Metro", type: "transit", area: "Bur Dubai", lat: 25.254, lng: 55.304, blurb: "Red and Green line interchange.", hours: "5am – 12am", score: s(18, 12, 10, 15) },
  { id: "creek-metro", name: "Creek Metro", type: "transit", area: "Al Jaddaf", lat: 25.219, lng: 55.339, blurb: "Green line stop by the creek.", hours: "5am – 12am", score: s(18, 12, 10, 15) },
  { id: "dubai-mall-metro", name: "Burj Khalifa / Dubai Mall Metro", type: "transit", area: "Downtown", lat: 25.201, lng: 55.269, blurb: "Red line stop for Downtown.", hours: "5am – 12am", score: s(18, 12, 10, 15) },
  { id: "marina-tram", name: "Dubai Marina Tram", type: "transit", area: "Dubai Marina", lat: 25.08, lng: 55.146, blurb: "Tram stop on the marina loop.", hours: "6am – 1am", score: s(18, 12, 10, 15) },
  { id: "expo-metro", name: "Expo 2020 Metro", type: "transit", area: "Expo City", lat: 24.964, lng: 55.145, blurb: "End of the Red line, next to Expo City.", hours: "5am – 12am", score: s(18, 12, 10, 15) },
  { id: "abra-station", name: "Al Ghubaiba Abra Station", type: "transit", area: "Bur Dubai", lat: 25.264, lng: 55.293, blurb: "Traditional boats across the creek for 1 dirham.", hours: "5am – 12am", score: s(10, 14, 20, 10) },
  { id: "sikka-weaving", name: "Al Sadu Weaving Workshop", type: "workshop", area: "Al Fahidi", lat: 25.264, lng: 55.298, blurb: "Learn the Emirati Al Sadu weaving craft.", hours: "Sessions Sat 4pm", score: s(6, 14, 25, 14) },
  { id: "pottery-studio", name: "Clay & Co. Pottery", type: "workshop", area: "Alserkal Avenue", lat: 25.141, lng: 55.225, blurb: "Pottery classes with locally sourced clay.", hours: "Sessions Thu 6pm", score: s(8, 18, 20, 8) },
  { id: "khoos-workshop", name: "Palm Leaf Khoos Class", type: "workshop", area: "Hatta", lat: 24.8, lng: 56.12, blurb: "Weave baskets from palm fronds with local artisans.", hours: "Sessions Fri 10am", score: s(6, 20, 25, 10) },
];

export const ecoScore = (p: Place) => p.score.energy + p.score.waste + p.score.local + p.score.cert;
export const scoreBand = (n: number): "high" | "mid" | "low" => (n >= 70 ? "high" : n >= 45 ? "mid" : "low");
export const bandColor = { high: "var(--leaf)", mid: "var(--sun)", low: "var(--stone)" } as const;

export type MissionStep = { placeId: string; hint: string };
export type Mission = {
  id: string; title: string; desc: string; coins: number; difficulty: "Easy" | "Medium" | "Hard";
  steps: MissionStep[]; verification: string;
};

export const missions: Mission[] = [
  { id: "low-carbon-explorer", title: "Low-Carbon Explorer", desc: "Visit three attractions using public transport instead of a private car.", coins: 120, difficulty: "Medium",
    verification: "Check in at each attraction, with a check-in at a metro or bus stop between each pair.",
    steps: [
      { placeId: "green-planet", hint: "Attraction 1" }, { placeId: "dubai-mall-metro", hint: "Ride the metro" },
      { placeId: "ras-al-khor", hint: "Attraction 2" }, { placeId: "creek-metro", hint: "Ride the metro" },
      { placeId: "zabeel-park", hint: "Attraction 3" },
    ] },
  { id: "engine-free", title: "Explore Without an Engine", desc: "Walk or cycle the Marina–JBR waterfront route.", coins: 80, difficulty: "Easy",
    verification: "Check in at each waypoint in order, with a minimum time between waypoints.",
    steps: [
      { placeId: "marina-tram", hint: "Start" }, { placeId: "marina-refill", hint: "Waypoint 2" },
      { placeId: "jbr-refill", hint: "Waypoint 3" }, { placeId: "farmers-market", hint: "Waypoint 4" },
      { placeId: "kite-refill", hint: "Finish" },
    ] },
  { id: "shop-local", title: "Shop Local, Travel Better", desc: "Visit three participating local businesses.", coins: 60, difficulty: "Easy",
    verification: "Venue QR and location check at each shop.",
    steps: [{ placeId: "farmers-market", hint: "Shop 1" }, { placeId: "refill-store", hint: "Shop 2" }, { placeId: "al-fahidi-souk", hint: "Shop 3" }] },
  { id: "green-food-trail", title: "The Green Food Trail", desc: "Try a local or plant-based dish at three participating restaurants.", coins: 50, difficulty: "Easy",
    verification: "Venue QR and location check at each restaurant.",
    steps: [{ placeId: "bee-cafe", hint: "Restaurant 1" }, { placeId: "teible", hint: "Restaurant 2" }, { placeId: "arabian-tea-house", hint: "Restaurant 3" }] },
  { id: "culture-sustainability", title: "Culture Meets Sustainability", desc: "Attend a local craft workshop.", coins: 70, difficulty: "Hard",
    verification: "Check in at the workshop venue at the scheduled session time.",
    steps: [{ placeId: "sikka-weaving", hint: "Workshop session" }] },
];

export const badges = [
  { id: "green-traveller-24h", name: "24-Hour Green Traveller", icon: "🌍", desc: "Check in at transport, an attraction, a restaurant and a refill station in one day." },
  { id: "first-report", name: "City Guardian", icon: "🔔", desc: "Have your first report accepted." },
  { id: "first-mission", name: "Mission Starter", icon: "🎯", desc: "Finish your first mission." },
] as const;

export type Traveller = { id: string; name: string; from: string; age: number; interests: string[]; plan: string; dates: string; women?: boolean };
export const travellers: Traveller[] = [
  { id: "t1", name: "Aisha", from: "Morocco", age: 26, interests: ["outdoor", "photography"], plan: "Sunrise cycle at Al Qudra Lakes", dates: "Dec 3–8", women: true },
  { id: "t2", name: "Leo", from: "Germany", age: 31, interests: ["food", "culture"], plan: "Al Seef souk & local food crawl", dates: "Dec 1–5" },
  { id: "t3", name: "Priya", from: "India", age: 24, interests: ["outdoor", "volunteering"], plan: "Kite Beach clean-up Saturday", dates: "Nov 29–Dec 10", women: true },
  { id: "t4", name: "Mateo", from: "Chile", age: 28, interests: ["outdoor", "wildlife"], plan: "Flamingo spotting at Ras Al Khor", dates: "Dec 4–9" },
  { id: "t5", name: "Yuki", from: "Japan", age: 33, interests: ["architecture", "culture"], plan: "Expo City sustainability tour", dates: "Dec 2–6", women: true },
  { id: "t6", name: "Omar", from: "Egypt", age: 29, interests: ["food", "volunteering"], plan: "Ghaf tree planting drive", dates: "Dec 5–12" },
];

export type ReportStatus = "Submitted" | "Under review" | "In progress" | "Resolved" | "Rejected";
export const reportStatuses: ReportStatus[] = ["Submitted", "Under review", "In progress", "Resolved", "Rejected"];
export const statusColor: Record<ReportStatus, string> = {
  Submitted: "var(--destructive)", "Under review": "var(--sun)", "In progress": "var(--ember)", Resolved: "var(--leaf)", Rejected: "var(--stone)",
};

export const reportCategories = {
  litter: { label: "Litter", icon: "🗑️", authority: "Dubai Municipality – Waste Management" },
  dumping: { label: "Illegal dumping", icon: "🚛", authority: "Dubai Municipality – Waste Management" },
  streetlight: { label: "Broken streetlight", icon: "💡", authority: "Roads & Transport Authority (RTA)" },
  pavement: { label: "Damaged pavement", icon: "🚧", authority: "Roads & Transport Authority (RTA)" },
  leak: { label: "Water leak", icon: "🚰", authority: "DEWA" },
  facility: { label: "Damaged facility", icon: "🪑", authority: "Dubai Municipality – Public Parks" },
} as const;
export type ReportCategory = keyof typeof reportCategories;

export type TimelineEntry = { status: ReportStatus; at: number; note?: string };
export type Report = {
  id: string; title: string; category: ReportCategory; area: string; lat: number; lng: number;
  status: ReportStatus; createdAt: number; resolvedAt?: number; upvotes: number; photo?: string;
  mine?: boolean; timeline: TimelineEntry[]; duplicateOf?: string; coinsAwarded?: boolean;
};

export const NOW = Date.parse("2026-11-30T12:00:00Z");
const DAY = 86_400_000;
const r = (id: string, title: string, category: ReportCategory, area: string, lat: number, lng: number, daysAgo: number, path: ReportStatus[], upvotes: number, mine = false): Report => {
  const created = NOW - daysAgo * DAY;
  const timeline = path.map((st, i) => ({ status: st, at: created + i * (daysAgo / Math.max(path.length, 1)) * DAY * 0.8 }));
  const last = path[path.length - 1] ?? "Submitted";
  const end = timeline[timeline.length - 1];
  return { id, title, category, area, lat, lng, status: last, createdAt: created, upvotes, mine, timeline, coinsAwarded: mine && last !== "Submitted" && last !== "Under review",
    ...(last === "Resolved" && end ? { resolvedAt: end.at } : {}) };
};
const full: ReportStatus[] = ["Submitted", "Under review", "In progress", "Resolved"];
export const seedReports: Report[] = [
  r("CW-1031", "Overflowing bins near JBR walk", "litter", "JBR", 25.079, 55.135, 26, full, 14),
  r("CW-1032", "Dead palm trees in park", "facility", "Zabeel Park", 25.236, 55.3, 24, full, 6),
  r("CW-1033", "Leaking pipe on sidewalk", "leak", "Al Barsha", 25.11, 55.2, 21, full, 9, true),
  r("CW-1034", "Broken bench by the lake", "facility", "Al Qudra", 24.84, 55.37, 19, full, 3),
  r("CW-1035", "Plastic washed up on beach", "litter", "Kite Beach", 25.16, 55.205, 15, full, 22),
  r("CW-1036", "Cracked cycle track", "pavement", "Al Qudra", 24.85, 55.36, 13, ["Submitted", "Under review", "In progress"], 11),
  r("CW-1037", "Construction debris in desert", "dumping", "Al Qudra", 24.86, 55.35, 10, ["Submitted", "Under review", "In progress"], 17),
  r("CW-1038", "Streetlights out on cycle track", "streetlight", "Al Qudra", 24.845, 55.365, 8, ["Submitted", "Under review"], 8),
  r("CW-1039", "Duplicate: bins at JBR", "litter", "JBR", 25.0795, 55.1352, 7, ["Submitted", "Rejected"], 0),
  r("CW-1040", "Water pooling under bridge", "leak", "Al Jaddaf", 25.22, 55.335, 6, full, 5),
  r("CW-1041", "Uneven pavement near metro", "pavement", "Bur Dubai", 25.255, 55.305, 4, ["Submitted", "Under review"], 4, true),
  r("CW-1042", "Dumped furniture on roadside", "dumping", "Al Quoz", 25.135, 55.235, 3, ["Submitted"], 2),
  r("CW-1043", "Streetlight flickering", "streetlight", "Dubai Marina", 25.081, 55.141, 2, ["Submitted"], 1),
  r("CW-1044", "Litter around Creek Park gate", "litter", "Creek Park", 25.241, 55.331, 1, ["Submitted"], 3),
];

export type Reward = { id: string; partner: string; offer: string; cost: number; terms: string; color: string };
export const rewards: Reward[] = [
  { id: "attraction-10", partner: "Partner attractions", offer: "10% off an eco attraction", cost: 100, terms: "One use per ticket. Valid at Terra and Miracle Garden.", color: "var(--sky)" },
  { id: "cafe-drink", partner: "Partner cafés", offer: "Free drink at a partner café", cost: 250, terms: "Any hot or cold drink up to AED 25.", color: "var(--sun)" },
  { id: "voucher-50", partner: "Ripe Market", offer: "AED 50 local market voucher", cost: 500, terms: "Spend at any stall. No cash back.", color: "var(--leaf)" },
  { id: "desert-tour", partner: "Eco desert tour", offer: "AED 100 off a low-impact desert tour", cost: 800, terms: "Book 48 hours ahead.", color: "var(--plum)" },
];

export const DAILY_CAP = 200;
export const COUPON_DAYS = 30;
