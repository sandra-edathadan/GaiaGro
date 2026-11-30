import { createContext, useContext, useState, type ReactNode } from "react";
import { seedReports, type Report } from "./data";

type Store = {
  coins: number;
  progress: Record<string, number>;
  reports: Report[];
  redeemed: Record<string, string>;
  logStep: (id: string, steps: number, coins: number) => void;
  addReport: (r: Omit<Report, "id" | "status" | "date">) => string;
  redeem: (id: string, cost: number) => string | null;
};

const Ctx = createContext<Store | null>(null);

export function EcoProvider({ children }: { children: ReactNode }) {
  const [coins, setCoins] = useState(120);
  const [progress, setProgress] = useState<Record<string, number>>({ refill: 2 });
  const [reports, setReports] = useState<Report[]>(seedReports);
  const [redeemed, setRedeemed] = useState<Record<string, string>>({});

  const logStep: Store["logStep"] = (id, steps, reward) => {
    const cur = progress[id] ?? 0;
    if (cur >= steps) return;
    setProgress({ ...progress, [id]: cur + 1 });
    if (cur + 1 === steps) setCoins((c) => c + reward);
  };
  const addReport: Store["addReport"] = (r) => {
    const id = `CW-${1047 + reports.length - seedReports.length}`;
    setReports([{ ...r, id, status: "Reported", date: "Today" }, ...reports]);
    setCoins((c) => c + 10);
    return id;
  };
  const redeem: Store["redeem"] = (id, cost) => {
    if (coins < cost || redeemed[id]) return null;
    const code = `GAIA-${id.toUpperCase()}-${(coins * 7 + cost).toString(36).toUpperCase()}`;
    setCoins(coins - cost);
    setRedeemed({ ...redeemed, [id]: code });
    return code;
  };

  return <Ctx.Provider value={{ coins, progress, reports, redeemed, logStep, addReport, redeem }}>{children}</Ctx.Provider>;
}

export function useEco() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useEco outside EcoProvider");
  return s;
}
