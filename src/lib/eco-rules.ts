import { DAILY_CAP, type Report, type ReportCategory } from "./data";

export type LedgerEntry = { id: string; label: string; amount: number; at: number };

const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);

/** Coins earned so far on the same day as `now`. */
export function earnedToday(ledger: LedgerEntry[], now: number) {
  const k = dayKey(now);
  return ledger.filter((e) => e.amount > 0 && dayKey(e.at) === k).reduce((a, e) => a + e.amount, 0);
}

/** How many of `amount` coins can still be earned today under the daily cap. */
export function cappedAmount(ledger: LedgerEntry[], amount: number, now: number, cap = DAILY_CAP) {
  return Math.max(0, Math.min(amount, cap - earnedToday(ledger, now)));
}

export const balance = (ledger: LedgerEntry[]) => ledger.reduce((a, e) => a + e.amount, 0);

/** A report is "accepted" once the authority moves it past review. */
export const isAccepted = (status: Report["status"]) => status === "In progress" || status === "Resolved";

/** Distance in metres between two points. */
export function distanceM(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6_371_000, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** An open report of the same category within `radius` metres, to upvote instead of duplicating. */
export function findDuplicate(reports: Report[], category: ReportCategory, at: { lat: number; lng: number }, radius = 300) {
  return reports.find((r) => r.category === category && r.status !== "Resolved" && r.status !== "Rejected" && distanceM(r, at) <= radius);
}

/** Next reward tier the balance hasn't reached yet. */
export function nextTier(coins: number, costs: number[]) {
  return [...costs].sort((a, b) => a - b).find((c) => c > coins);
}
