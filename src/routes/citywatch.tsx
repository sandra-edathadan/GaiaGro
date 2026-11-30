import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/site-nav";
import { reportCategories, type ReportStatus } from "@/lib/data";
import { useEco } from "@/lib/eco-store";

export const Route = createFileRoute("/citywatch")({
  head: () => ({
    meta: [
      { title: "CityWatch — GaiaGro" },
      { name: "description", content: "Report environmental issues in Dubai to the right authority and track every case publicly." },
      { property: "og:title", content: "CityWatch — GaiaGro" },
      { property: "og:description", content: "Report issues and see how many get solved." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CityWatch,
});

const statusStyle: Record<ReportStatus, string> = {
  Reported: "bg-sun",
  "In progress": "bg-sky",
  Resolved: "bg-leaf",
};

function CityWatch() {
  const { reports, addReport } = useEco();
  const cats = Object.keys(reportCategories);
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState(cats[0] ?? "");
  const count = (s: ReportStatus) => reports.filter((r) => r.status === s).length;

  return (
    <main>
      <PageTitle kicker="report issues" title="citywatch">Spot a problem? Send it to the right authority. Every case and its status is public.</PageTitle>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["total", reports.length, "bg-card"], ["reported", count("Reported"), "bg-sun"], ["in progress", count("In progress"), "bg-sky"], ["resolved", count("Resolved"), "bg-leaf"]].map(([l, n, c]) => (
            <div key={l} className={`rounded-3xl border-2 border-foreground p-5 ${c}`}>
              <p className="font-display text-5xl font-extrabold">{n}</p>
              <p className="mt-1 font-display text-xs font-semibold">{l}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[380px_1fr]">
          <form className="h-fit space-y-4 rounded-3xl border-2 border-foreground bg-card p-6" onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim() || !area.trim()) return;
            const id = addReport({ title: title.trim(), area: area.trim(), category, authority: reportCategories[category] ?? "Dubai Municipality" });
            toast.success(`${id} sent to ${reportCategories[category]} · +10 Eco Coins`);
            setTitle(""); setArea("");
          }}>
            <h2 className="font-display text-xl font-bold">new report</h2>
            <label className="block text-sm">What's the issue?
              <input value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2" placeholder="e.g. Litter piling up on the beach" />
            </label>
            <label className="block text-sm">Category
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2">
                {cats.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="block text-sm">Area
              <input value={area} onChange={(e) => setArea(e.target.value)} required className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2" placeholder="e.g. Kite Beach" />
            </label>
            <label className="block text-sm">Photo (optional)
              <input type="file" accept="image/*" className="mt-1 w-full text-sm" />
            </label>
            <p className="rounded-xl bg-secondary p-3 text-xs text-secondary-foreground">Goes to: <strong>{reportCategories[category]}</strong></p>
            <button className="w-full rounded-full bg-foreground py-3 font-display text-xs font-bold text-background">send report</button>
          </form>

          <div className="overflow-hidden rounded-3xl border-2 border-foreground bg-card">
            <h2 className="border-b-2 border-foreground px-6 py-4 font-display text-xl font-bold">all cases</h2>
            <ul className="divide-y divide-foreground/15">
              {reports.map((r) => (
                <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-6 py-4">
                  <div className="min-w-0">
                    <p className="font-display text-[11px] text-muted-foreground">{r.id} · {r.date} · {r.area}</p>
                    <p className="truncate font-medium">{r.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{r.authority}</p>
                  </div>
                  <span className={`shrink-0 rounded-full border border-foreground px-3 py-1 font-display text-[10px] font-bold ${statusStyle[r.status]}`}>{r.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
