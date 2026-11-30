import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Check } from "lucide-react";
import { CheckInDialog } from "@/components/check-in-dialog";
import { MapFrame } from "@/components/map-frame";
import { missions, places, placeTypes, type Place } from "@/lib/data";
import { useEco } from "@/lib/eco-store";
export const Route = createFileRoute("/missions/$missionId")({
  loader: ({ params }) => { const m = missions.find((x) => x.id === params.missionId); if (!m) throw notFound(); return { title: m.title, desc: m.desc }; },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? "Mission"} — GaiaGro` }, { name: "description", content: loaderData?.desc ?? "" }, { property: "og:title", content: loaderData?.title ?? "Mission" }, { property: "og:description", content: loaderData?.desc ?? "" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  notFoundComponent: () => <p className="p-10 text-center">Mission not found.</p>,
  errorComponent: () => <p className="p-10 text-center">Couldn't load this mission.</p>,
  component: MissionPage,
});
function MissionPage() {
  const { missionId } = Route.useParams(); const m = missions.find((x) => x.id === missionId);
  const { started, startMission, missionDone, completed } = useEco();
  const [target, setTarget] = useState<Place | null>(null);
  if (!m) return null;
  const done = missionDone[m.id] ?? []; const isStarted = started.includes(m.id); const fin = completed.includes(m.id);
  const stepPlaces = m.steps.map((s) => places.find((p) => p.id === s.placeId)).filter((p): p is Place => !!p);
  const nextIdx = done.length;
  return (<main className="mx-auto max-w-5xl px-4 py-12">
    <p className="font-display text-xs uppercase tracking-widest text-accent">{m.difficulty} · +{m.coins} coins</p>
    <h1 className="font-display text-5xl font-bold">{m.title}</h1><p className="mt-3 text-lg text-muted-foreground">{m.desc}</p>
    <p className="mt-2 text-sm">How it's verified: {m.verification}</p>
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <ol className="space-y-3">{m.steps.map((s, i) => { const p = stepPlaces[i]; const ok = fin || i < done.length; return (
        <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 border-foreground bg-card p-4">
          <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground font-display text-xs font-bold ${ok ? "bg-leaf" : ""}`}>{ok ? <Check className="h-4 w-4" /> : i + 1}</span>
          <span className="min-w-0"><span className="block text-xs text-muted-foreground">{s.hint}</span><span className="block truncate font-medium">{p ? `${placeTypes[p.type].icon} ${p.name}` : ""}</span></span>
          {isStarted && !fin && i === nextIdx && p && <button onClick={() => setTarget(p)} className="rounded-full bg-foreground px-3 py-1.5 font-display text-[11px] font-bold text-background">check in</button>}
        </li>); })}</ol>
      <div className="h-80 overflow-hidden rounded-3xl border-2 border-foreground md:h-auto"><MapFrame markers={stepPlaces.map((p, i) => ({ id: p.id, lat: p.lat, lng: p.lng, icon: String(i + 1), color: i < done.length || fin ? "var(--leaf)" : "var(--sun)" }))} fit={stepPlaces.map((p) => [p.lat, p.lng] as [number, number])} /></div>
    </div>
    {fin ? <p className="mt-6 rounded-full bg-secondary py-3 text-center font-display text-sm font-bold">mission complete ✓</p>
      : !isStarted && <button onClick={() => startMission(m.id)} className="mt-6 w-full rounded-full bg-foreground py-3 font-display text-sm font-bold text-background">start mission</button>}
    <CheckInDialog place={target} missionId={m.id} open={!!target} onOpenChange={(o) => { if (!o) setTarget(null); }} />
  </main>);
}
