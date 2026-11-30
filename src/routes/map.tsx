import { createFileRoute } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import { PageTitle } from "@/components/site-nav";
import { places, placeTypes, type PlaceType } from "@/lib/data";

const EcoMap = lazy(() => import("@/components/eco-map"));

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "EcoMaps — GaiaGro" },
      { name: "description", content: "Interactive map of eco hotels, attractions, water refill points and green districts in Dubai." },
      { property: "og:title", content: "EcoMaps — GaiaGro" },
      { property: "og:description", content: "Find eco-friendly places across Dubai." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MapPage,
});

const all = Object.keys(placeTypes) as PlaceType[];

function MapPage() {
  const [active, setActive] = useState<PlaceType[]>(all);
  const toggle = (t: PlaceType) => setActive(active.includes(t) ? active.filter((x) => x !== t) : [...active, t]);
  return (
    <main>
      <PageTitle kicker="explore" title="eco maps">Every green stop in Dubai, from flamingo wetlands to free water refills.</PageTitle>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-4 flex flex-wrap gap-2">
          {all.map((t) => (
            <button key={t} onClick={() => toggle(t)}
              className={`flex items-center gap-2 rounded-full border-2 border-foreground px-4 py-1.5 font-display text-xs font-semibold ${active.includes(t) ? "bg-foreground text-background" : ""}`}>
              <span className="h-3 w-3 rounded-full border border-foreground" style={{ background: placeTypes[t].color }} />
              {placeTypes[t].label}
            </button>
          ))}
        </div>
        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="h-[560px] overflow-hidden rounded-3xl border-2 border-foreground">
            <ClientOnly fallback={<div className="h-full w-full animate-pulse bg-muted" />}>
              <Suspense fallback={<div className="h-full w-full animate-pulse bg-muted" />}><EcoMap active={active} /></Suspense>
            </ClientOnly>
          </div>
          <ul className="max-h-[560px] space-y-3 overflow-y-auto pr-1">
            {places.filter((p) => active.includes(p.type)).map((p) => (
              <li key={p.id} className="rounded-2xl border border-foreground/20 bg-card p-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: placeTypes[p.type].color }} />
                  <h3 className="font-display text-sm font-bold">{p.name}</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
