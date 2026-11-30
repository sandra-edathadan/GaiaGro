import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CheckInDialog } from "@/components/check-in-dialog";
import { bandColor, ecoCriteria, ecoScore, missions, places, placeTypes, scoreBand } from "@/lib/data";
export const Route = createFileRoute("/places/$placeId")({
  loader: ({ params }) => { const p = places.find((x) => x.id === params.placeId); if (!p) throw notFound(); return { name: p.name, blurb: p.blurb }; },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name ?? "Place"} — GaiaGro` }, { name: "description", content: loaderData?.blurb ?? "Eco place in Dubai" }, { property: "og:title", content: loaderData?.name ?? "Place" }, { property: "og:description", content: loaderData?.blurb ?? "" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  notFoundComponent: () => <p className="p-10 text-center">Place not found.</p>,
  errorComponent: () => <p className="p-10 text-center">Couldn't load this place.</p>,
  component: PlacePage,
});
function PlacePage() {
  const { placeId } = Route.useParams(); const p = places.find((x) => x.id === placeId);
  const [open, setOpen] = useState(false); const [fav, setFav] = useState(false);
  if (!p) return null; const score = ecoScore(p);
  return (<main className="mx-auto max-w-4xl px-4 py-12">
    <div className="flex aspect-[21/9] items-center justify-center rounded-3xl border-2 border-foreground text-8xl" style={{ background: bandColor[scoreBand(score)] }}>{placeTypes[p.type].icon}</div>
    <p className="mt-6 font-display text-xs text-muted-foreground">{placeTypes[p.type].label} · {p.area} · {p.hours}</p>
    <h1 className="font-display text-4xl font-bold">{p.name}</h1><p className="mt-2 text-lg text-muted-foreground">{p.blurb}</p>
    {p.offer && <p className="mt-3 rounded-xl bg-sun/50 p-3 text-sm">🎁 Partner offer: {p.offer}</p>}
    <div className="mt-5 flex gap-2"><button onClick={() => setOpen(true)} className="rounded-full bg-foreground px-5 py-2.5 font-display text-xs font-bold text-background">check in</button><button onClick={() => setFav(!fav)} className="rounded-full border-2 border-foreground px-5 py-2 font-display text-xs font-bold">{fav ? "♥ saved" : "♡ save"}</button></div>
    <section className="mt-8 rounded-3xl border-2 border-foreground bg-card p-6"><h2 className="font-display text-xl font-bold">eco-score {score}/100</h2>
      {ecoCriteria.map((c) => <div key={c.key} className="mt-3"><p className="flex justify-between text-sm">{c.label}<span>{p.score[c.key]}/25</span></p><div className="mt-1 h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-accent" style={{ width: `${p.score[c.key] * 4}%` }} /></div></div>)}
    </section>
    <section className="mt-6"><h2 className="font-display text-xl font-bold">missions here</h2>{missions.filter((m) => m.steps.some((s) => s.placeId === p.id)).map((m) => <Link key={m.id} to="/missions/$missionId" params={{ missionId: m.id }} className="mt-2 block underline">🎯 {m.title} · +{m.coins}</Link>)}</section>
    <CheckInDialog place={p} open={open} onOpenChange={setOpen} />
  </main>);
}
