import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { COUPON_DAYS, NOW, badges, missions, places, reportCategories, rewards, seedReports, type Report, type ReportCategory, type ReportStatus } from "./data";
import { balance, cappedAmount, isAccepted, type LedgerEntry } from "./eco-rules";

export type User = { name: string; email: string; role: "user" | "admin"; company?: string; remember: boolean };
export type Coupon = { id: string; rewardId: string; code: string; issuedAt: number; expiresAt: number; status: "active" | "used" | "expired" };
export type CheckIn = { placeId: string; at: number };
export type Notice = { id: string; text: string; at: number; read: boolean };
export type CheckInResult = { ok: true; completed?: { coins: number } } | { ok: false; reason: "far" | "already" | "invalid" | "order" };

type Store = {
  user: User | null; signIn: (u: User) => void; signOut: () => void;
  coins: number; ledger: LedgerEntry[];
  coupons: Coupon[]; redeem: (rewardId: string) => Coupon | null; markUsed: (id: string) => void;
  started: string[]; startMission: (id: string) => void;
  checkIns: CheckIn[]; missionDone: Record<string, string[]>; completed: string[];
  checkIn: (placeId: string, missionId?: string) => CheckInResult;
  earned: string[];
  reports: Report[]; addReport: (r: Pick<Report, "title" | "category" | "area" | "lat" | "lng" | "photo">) => string;
  upvote: (id: string) => void; upvoted: string[];
  setStatus: (id: string, status: ReportStatus, note?: string, duplicateOf?: string) => void;
  notices: Notice[]; readNotices: () => void;
};

const Ctx = createContext<Store | null>(null);
const DAY = 86_400_000;
const uid = () => Math.random().toString(36).slice(2, 8).toUpperCase();
const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();

const seedLedger: LedgerEntry[] = [
  { id: "l1", label: "Welcome bonus", amount: 50, at: NOW - 20 * DAY },
  { id: "l2", label: "Green Food Trail", amount: 50, at: NOW - 12 * DAY },
  { id: "l3", label: "Report confirmed · CW-1033", amount: 20, at: NOW - 18 * DAY },
  { id: "l4", label: "Shop Local, Travel Better", amount: 60, at: NOW - 9 * DAY },
  { id: "l5", label: "Coupon redeemed · 10% off attraction", amount: -100, at: NOW - 8 * DAY },
  { id: "l6", label: "Explore Without an Engine", amount: 80, at: NOW - 3 * DAY },
];
const seedCoupons: Coupon[] = [
  { id: "k1", rewardId: "attraction-10", code: "GAIA-7Q2M-XK", issuedAt: NOW - 8 * DAY, expiresAt: NOW + 22 * DAY, status: "used" },
  { id: "k2", rewardId: "attraction-10", code: "GAIA-3HT8-PA", issuedAt: NOW - 40 * DAY, expiresAt: NOW - 10 * DAY, status: "expired" },
];

export function EcoProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ledger, setLedger] = useState<LedgerEntry[]>(seedLedger);
  const [coupons, setCoupons] = useState<Coupon[]>(seedCoupons);
  const [started, setStarted] = useState<string[]>(["low-carbon-explorer"]);
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [missionDone, setMissionDone] = useState<Record<string, string[]>>({ "low-carbon-explorer": ["green-planet", "dubai-mall-metro"] });
  const [completed, setCompleted] = useState<string[]>(["green-food-trail", "shop-local", "engine-free"]);
  const [earned, setEarned] = useState<string[]>(["first-report", "first-mission"]);
  const [reports, setReports] = useState<Report[]>(seedReports);
  const [upvoted, setUpvoted] = useState<string[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);

  const notify = (text: string) => setNotices((n) => [{ id: uid(), text, at: Date.now(), read: false }, ...n]);
  const earn = (label: string, amount: number) => {
    const got = cappedAmount(ledger, amount, Date.now());
    if (got > 0) setLedger((l) => [{ id: uid(), label, amount: got, at: Date.now() }, ...l]);
    else toast.info("Daily earning cap reached — come back tomorrow");
    return got;
  };

  const award = (b: string) => setEarned((e) => {
    if (e.includes(b)) return e;
    const badge = badges.find((x) => x.id === b);
    if (badge) toast.success(`Badge unlocked: ${badge.icon} ${badge.name}`);
    return [...e, b];
  });

  const checkIn: Store["checkIn"] = (placeId, missionId) => {
    const now = Date.now();
    if (checkIns.some((c) => c.placeId === placeId && sameDay(c.at, now))) return { ok: false, reason: "already" };
    const nextCheckIns = [...checkIns, { placeId, at: now }];
    setCheckIns(nextCheckIns);
    const todays = new Set(nextCheckIns.filter((c) => sameDay(c.at, now)).map((c) => places.find((p) => p.id === c.placeId)?.type));
    if (["transit", "attraction", "food", "refill"].every((t) => todays.has(t as never))) award("green-traveller-24h");
    if (!missionId) return { ok: true };
    const m = missions.find((x) => x.id === missionId);
    if (!m) return { ok: true };
    const done = missionDone[missionId] ?? [];
    const next = [...done, placeId];
    setMissionDone({ ...missionDone, [missionId]: next });
    if (next.length >= m.steps.length) {
      setCompleted((c) => [...c, missionId]);
      const got = earn(m.title, m.coins);
      award("first-mission");
      return { ok: true, completed: { coins: got } };
    }
    return { ok: true };
  };

  const redeem: Store["redeem"] = (rewardId) => {
    const rw = rewards.find((x) => x.id === rewardId);
    if (!rw || balance(ledger) < rw.cost) return null;
    const now = Date.now();
    const c: Coupon = { id: uid(), rewardId, code: `GAIA-${uid().slice(0, 4)}-${uid().slice(0, 2)}`, issuedAt: now, expiresAt: now + COUPON_DAYS * DAY, status: "active" };
    setLedger((l) => [{ id: uid(), label: `Coupon redeemed · ${rw.offer}`, amount: -rw.cost, at: now }, ...l]);
    setCoupons([c, ...coupons]);
    return c;
  };

  const addReport: Store["addReport"] = (r) => {
    const id = `CW-${1045 + reports.length - seedReports.length}`;
    const now = Date.now();
    setReports([{ ...r, id, status: "Submitted", createdAt: now, upvotes: 0, mine: true, timeline: [{ status: "Submitted", at: now }] }, ...reports]);
    return id;
  };

  const setStatus: Store["setStatus"] = (id, status, note, duplicateOf) => {
    const now = Date.now();
    const cur = reports.find((x) => x.id === id);
    if (!cur) return;
    const shouldPay = cur.mine && !cur.coinsAwarded && isAccepted(status);
    setReports(reports.map((x) => x.id !== id ? x : {
      ...x, status, coinsAwarded: !!(x.coinsAwarded || shouldPay),
      timeline: [...x.timeline, { status, at: now, ...(note ? { note } : {}) }],
      ...(status === "Resolved" ? { resolvedAt: now } : {}), ...(duplicateOf ? { duplicateOf } : {}),
    }));
    if (cur.mine) {
      notify(`${id} is now "${status}"${note ? ` — ${note}` : ""}`);
      if (shouldPay) { earn(`Report confirmed · ${id}`, 20); award("first-report"); }
    }
  };

  const value: Store = {
    user, signIn: setUser, signOut: () => setUser(null),
    coins: balance(ledger), ledger, coupons, redeem,
    markUsed: (id) => setCoupons(coupons.map((c) => (c.id === id ? { ...c, status: "used" } : c))),
    started, startMission: (id) => setStarted(started.includes(id) ? started : [...started, id]),
    checkIns, missionDone, completed, checkIn, earned,
    reports, addReport, upvoted,
    upvote: (id) => { if (upvoted.includes(id)) return; setUpvoted([...upvoted, id]); setReports(reports.map((x) => (x.id === id ? { ...x, upvotes: x.upvotes + 1 } : x))); },
    setStatus, notices, readNotices: () => setNotices(notices.map((n) => ({ ...n, read: true }))),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEco() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useEco outside EcoProvider");
  return s;
}

export const categoryOf = (c: ReportCategory) => reportCategories[c];
export const fmtDate = (t: number) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Dubai" });
