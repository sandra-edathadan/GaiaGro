export type PlaceType = "hotel" | "attraction" | "refill" | "district";

export const placeTypes: Record<PlaceType, { label: string; color: string }> = {
  hotel: { label: "Eco hotels", color: "var(--leaf)" },
  attraction: { label: "Eco attractions", color: "var(--sun)" },
  refill: { label: "Water refill", color: "var(--sky)" },
  district: { label: "Eco districts", color: "var(--plum)" },
};

export type Place = { id: string; name: string; type: PlaceType; lat: number; lng: number; blurb: string };

export const places: Place[] = [
  { id: "1", name: "Sustainable City", type: "district", lat: 25.026, lng: 55.282, blurb: "Net-zero community with solar homes and urban farms." },
  { id: "2", name: "Al Barari", type: "district", lat: 25.105, lng: 55.323, blurb: "Lush green residential sanctuary with botanical gardens." },
  { id: "3", name: "Dubai Miracle Garden", type: "attraction", lat: 25.06, lng: 55.244, blurb: "Over 150 million flowers, watered with recycled water." },
  { id: "4", name: "Ras Al Khor Wildlife Sanctuary", type: "attraction", lat: 25.188, lng: 55.33, blurb: "Flamingo wetlands right inside the city." },
  { id: "5", name: "Al Qudra Lakes", type: "attraction", lat: 24.835, lng: 55.37, blurb: "Desert lakes, cycling tracks and bird watching." },
  { id: "6", name: "Rove Downtown", type: "hotel", lat: 25.19, lng: 55.283, blurb: "Green Key certified, refill stations on every floor." },
  { id: "7", name: "Bab Al Shams Desert Resort", type: "hotel", lat: 24.817, lng: 55.236, blurb: "Low-impact desert stay with local produce." },
  { id: "8", name: "Jumeirah Al Naseem", type: "hotel", lat: 25.135, lng: 55.186, blurb: "Turtle rehabilitation project and plastic-free rooms." },
  { id: "9", name: "#DubaiCan refill – Kite Beach", type: "refill", lat: 25.159, lng: 55.204, blurb: "Free chilled water refill fountain." },
  { id: "10", name: "#DubaiCan refill – Dubai Marina", type: "refill", lat: 25.08, lng: 55.14, blurb: "Free refill on the marina walk." },
  { id: "11", name: "#DubaiCan refill – Al Seef", type: "refill", lat: 25.264, lng: 55.304, blurb: "Heritage district refill point." },
  { id: "12", name: "Expo City Dubai", type: "district", lat: 24.963, lng: 55.152, blurb: "LEED Platinum buildings and Terra sustainability pavilion." },
];

export type Mission = { id: string; title: string; desc: string; coins: number; steps: number; tag: string };

export const missions: Mission[] = [
  { id: "commute", title: "Green Commute", desc: "Take the metro, tram or a bike instead of a taxi.", coins: 30, steps: 3, tag: "move" },
  { id: "refill", title: "Refill & Save", desc: "Refill your bottle at a #DubaiCan station.", coins: 20, steps: 5, tag: "water" },
  { id: "beach", title: "Beach Clean-up", desc: "Collect a bag of litter at any public beach.", coins: 60, steps: 1, tag: "clean" },
  { id: "local", title: "Eat Local", desc: "Order a meal made from UAE-grown produce.", coins: 25, steps: 2, tag: "food" },
  { id: "plant", title: "Plant a Ghaf", desc: "Join a tree-planting drive for the national tree.", coins: 80, steps: 1, tag: "grow" },
  { id: "noplastic", title: "Plastic-Free Day", desc: "Go a full day with no single-use plastic.", coins: 40, steps: 1, tag: "waste" },
];

export type Traveller = { id: string; name: string; from: string; age: number; interests: string[]; plan: string; dates: string; women?: boolean };

export const travellers: Traveller[] = [
  { id: "t1", name: "Aisha", from: "Morocco", age: 26, interests: ["outdoor", "photography"], plan: "Sunrise cycle at Al Qudra Lakes", dates: "Dec 3–8", women: true },
  { id: "t2", name: "Leo", from: "Germany", age: 31, interests: ["food", "culture"], plan: "Al Seef souk & local food crawl", dates: "Dec 1–5" },
  { id: "t3", name: "Priya", from: "India", age: 24, interests: ["outdoor", "volunteering"], plan: "Kite Beach clean-up Saturday", dates: "Nov 29–Dec 10", women: true },
  { id: "t4", name: "Mateo", from: "Chile", age: 28, interests: ["outdoor", "wildlife"], plan: "Flamingo spotting at Ras Al Khor", dates: "Dec 4–9" },
  { id: "t5", name: "Yuki", from: "Japan", age: 33, interests: ["architecture", "culture"], plan: "Expo City sustainability tour", dates: "Dec 2–6", women: true },
  { id: "t6", name: "Omar", from: "Egypt", age: 29, interests: ["food", "volunteering"], plan: "Ghaf tree planting drive", dates: "Dec 5–12" },
];

export type ReportStatus = "Reported" | "In progress" | "Resolved";
export type Report = { id: string; title: string; category: string; area: string; status: ReportStatus; date: string; authority: string };

export const reportCategories: Record<string, string> = {
  "Litter / dumping": "Dubai Municipality – Waste Management",
  "Water leak": "DEWA",
  "Broken streetlight": "Roads & Transport Authority (RTA)",
  "Damaged greenery": "Dubai Municipality – Public Parks",
  "Air / noise pollution": "Dubai Municipality – Environment",
};

export const seedReports: Report[] = [
  { id: "CW-1042", title: "Overflowing bins near JBR walk", category: "Litter / dumping", area: "JBR", status: "Resolved", date: "Nov 21", authority: "Dubai Municipality – Waste Management" },
  { id: "CW-1043", title: "Leaking pipe on sidewalk", category: "Water leak", area: "Al Barsha", status: "In progress", date: "Nov 24", authority: "DEWA" },
  { id: "CW-1044", title: "Construction debris dumped in desert", category: "Litter / dumping", area: "Al Qudra", status: "Reported", date: "Nov 27", authority: "Dubai Municipality – Waste Management" },
  { id: "CW-1045", title: "Streetlights out on cycle track", category: "Broken streetlight", area: "Al Qudra", status: "In progress", date: "Nov 28", authority: "Roads & Transport Authority (RTA)" },
  { id: "CW-1046", title: "Dead palm trees in park", category: "Damaged greenery", area: "Zabeel Park", status: "Resolved", date: "Nov 18", authority: "Dubai Municipality – Public Parks" },
];

export type Coupon = { id: string; brand: string; offer: string; cost: number; color: string };

export const coupons: Coupon[] = [
  { id: "c1", brand: "Dubai Metro", offer: "AED 20 Nol top-up", cost: 150, color: "var(--sky)" },
  { id: "c2", brand: "Farm-to-table café", offer: "20% off brunch", cost: 100, color: "var(--sun)" },
  { id: "c3", brand: "Refill store", offer: "Free reusable bottle", cost: 80, color: "var(--leaf)" },
  { id: "c4", brand: "Eco desert tour", offer: "AED 75 off a tour", cost: 300, color: "var(--plum)" },
];
