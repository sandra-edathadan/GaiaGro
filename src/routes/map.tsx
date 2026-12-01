import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { List, LocateFixed, Map as MapIcon, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { MapFrame } from "@/components/map-frame";
import { CheckInDialog } from "@/components/check-in-dialog";
import { ReportDetail, ReportDialog } from "@/components/report-ui";
import { bandColor, ecoScore, missions, places, placeTypes, reportCategories, reportStatuses, scoreBand, statusColor, type PlaceType, type ReportCategory, type ReportStatus } from "@/lib/data";
import { distanceM } from "@/lib/eco-rules";
import { useEco } from "@/lib/eco-store";
import { useI18n } from "@/lib/i18n";
import { categoryText, localizeMission, localizePlace, placeTypeText, statusText } from "@/lib/localization";
import { placePreferenceProbability, trainPlacePreferenceModel } from "@/lib/place-recommender";

type Mode = "eco" | "city";
export const Route = createFileRoute("/map")({
  validateSearch: (s: Record<string, unknown>): { mode?: Mode; place?: string; report?: string } => ({
    ...(s["mode"] === "city" ? { mode: "city" as const } : {}),
    ...(typeof s["place"] === "string" ? { place: s["place"] } : {}),
    ...(typeof s["report"] === "string" ? { report: s["report"] } : {}),
  }),
  head: () => ({ meta: [
    { title: "Eco Map & CityWatch map — GaiaGro" },
    { name: "description", content: "One English-language map for Dubai's sustainable places, mission venues and public CityWatch reports." },
    { property: "og:title", content: "Eco Map & CityWatch map — GaiaGro" },
    { property: "og:description", content: "Find green places or track city issues on one connected map." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: MapPage,
});

const types = Object.keys(placeTypes) as PlaceType[];
const cats = Object.keys(reportCategories) as ReportCategory[];
const DOWNTOWN: [number, number] = [25.197, 55.274];
const missionPlaces = new Set(missions.flatMap((m) => m.steps.map((s) => s.placeId)));
const chip = (on: boolean) => `shrink-0 rounded-full border-2 border-foreground px-3 py-1 font-display text-[11px] font-semibold ${on ? "bg-foreground text-background" : "bg-card"}`;

function MapPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const mode: Mode = search.mode ?? "eco";
  const { reports, checkIns, started, missionDone, completed } = useEco();
  const { tx, language, formatNumber } = useI18n();
  const [q, setQ] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState<"map" | "list">("map");
  const [sort, setSort] = useState<"score" | "distance" | "match">("score");
  const [me, setMe] = useState<[number, number] | null>(null);
  const [flyTo, setFlyTo] = useState<[number, number] | undefined>();
  const [activeTypes, setActiveTypes] = useState<PlaceType[]>(types);
  const [minBand, setMinBand] = useState<"any" | "mid" | "high">("any");
  const [missionOnly, setMissionOnly] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);
  const [activeCats, setActiveCats] = useState<ReportCategory[]>(cats);
  const [activeStatus, setActiveStatus] = useState<ReportStatus[]>(reportStatuses.filter((s) => s !== "Rejected"));
  const [days, setDays] = useState<number>(30);
  const [reporting, setReporting] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);

  const select = (id: string | null) => navigate({ search: (p) => ({ ...(p.mode ? { mode: p.mode } : {}), ...(id ? (mode === "eco" ? { place: id } : { report: id }) : {}) }), replace: true });
  const setMode = (m: Mode) => navigate({ search: m === "city" ? { mode: "city" } : {}, replace: true });
  const planMission = missions.find((m) => m.id === plan);
  const preferenceModel = useMemo(() => {
    const positivePlaceIds = new Set(checkIns.map((checkIn) => checkIn.placeId));
    for (const missionId of [...started, ...completed]) {
      missions.find((mission) => mission.id === missionId)?.steps.forEach((step) => positivePlaceIds.add(step.placeId));
    }
    Object.values(missionDone).forEach((placeIds) => placeIds.forEach((placeId) => positivePlaceIds.add(placeId)));
    return trainPlacePreferenceModel(places, positivePlaceIds);
  }, [checkIns, started, missionDone, completed]);

  const ecoList = useMemo(() => {
    const ql = q.toLowerCase();
    const origin = me ?? DOWNTOWN;
    return places.map((p) => localizePlace(p, language))
      .filter((p) => (planMission ? planMission.steps.some((s) => s.placeId === p.id) : true))
      .filter((p) => activeTypes.includes(p.type))
      .filter((p) => minBand === "any" || (minBand === "mid" ? ecoScore(p) >= 45 : ecoScore(p) >= 70))
      .filter((p) => !missionOnly || missionPlaces.has(p.id))
      .filter((p) => !ql || `${p.name} ${p.area} ${places.find((raw) => raw.id === p.id)?.name ?? ""}`.toLowerCase().includes(ql))
      .map((p) => ({
        ...p,
        dist: distanceM({ lat: origin[0], lng: origin[1] }, p),
        match: placePreferenceProbability(preferenceModel, p),
      }))
      .sort((a, b) => (
        sort === "score"
          ? ecoScore(b) - ecoScore(a)
          : sort === "match"
            ? b.match - a.match
            : a.dist - b.dist
      ));
  }, [q, activeTypes, minBand, missionOnly, sort, me, planMission, language, preferenceModel]);

  const latest = Math.max(...reports.map((r) => r.createdAt));
  const cityList = reports.filter((r) => activeCats.includes(r.category) && activeStatus.includes(r.status))
    .filter((r) => r.createdAt >= latest - days * 86_400_000)
    .filter((r) => !q || `${r.title} ${r.area}`.toLowerCase().includes(q.toLowerCase()));
  const markers = mode === "eco"
    ? ecoList.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, icon: placeTypes[p.type].icon, color: bandColor[scoreBand(ecoScore(p))] }))
    : cityList.map((r) => ({ id: r.id, lat: r.lat, lng: r.lng, icon: reportCategories[r.category].icon, color: statusColor[r.status] }));
  const rawPlace = mode === "eco" ? places.find((p) => p.id === search.place) : undefined;
  const place = rawPlace ? localizePlace(rawPlace, language) : undefined;
  const report = mode === "city" ? reports.find((r) => r.id === search.report) : undefined;
  const nearby = rawPlace && distanceM({ lat: (me ?? DOWNTOWN)[0], lng: (me ?? DOWNTOWN)[1] }, rawPlace) < 1500;
  const locate = () => {
    const use = (p: [number, number]) => { setMe(p); setFlyTo(p); };
    if (!navigator.geolocation) return use(DOWNTOWN);
    navigator.geolocation.getCurrentPosition((p) => use([p.coords.latitude, p.coords.longitude]), () => use(DOWNTOWN), { timeout: 4000 });
  };
  const toggle = <T,>(arr: T[], v: T, set: (x: T[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return <main className="relative">
    <div className="relative h-[calc(100vh-57px)] min-h-[560px] overflow-hidden border-b-2 border-foreground">
      {view === "map" || mode === "city" ? <MapFrame markers={markers} selectedId={place?.id ?? report?.id ?? null} onSelect={select} me={me} flyTo={flyTo} zoom={11} {...(planMission ? { fit: planMission.steps.map((s) => { const p = places.find((x) => x.id === s.placeId); return [p?.lat ?? 0, p?.lng ?? 0] as [number, number]; }) } : {})} /> : <div className="h-full overflow-y-auto bg-background px-4 pb-10 pt-44">
        <div className="mx-auto max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">{tx("sort by", "ترتيب حسب")}<button className={chip(sort === "score")} onClick={() => setSort("score")}>{tx("eco-score", "التقييم البيئي")}</button><button className={chip(sort === "match")} onClick={() => setSort("match")}>{tx("AI match", "مطابقة ذكية")}</button><button className={chip(sort === "distance")} onClick={() => setSort("distance")}>{tx("distance", "المسافة")}</button></div>
          <ul className="space-y-3">{ecoList.map((p) => <li key={p.id}><Link to="/places/$placeId" params={{ placeId: p.id }} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border-2 border-foreground bg-card p-4"><span className="text-2xl">{placeTypes[p.type].icon}</span><span className="min-w-0"><span className="block truncate font-display text-sm font-bold">{p.name}</span><span className="block truncate text-xs text-muted-foreground">{placeTypeText(p.type, language)} · {p.area} · {formatNumber(p.dist / 1000, { maximumFractionDigits: 1 })} {tx("km", "كم")}</span></span><span className="flex shrink-0 flex-col items-end gap-1"><span className="rounded-full border border-foreground px-2.5 py-0.5 font-display text-xs font-bold" style={{ background: bandColor[scoreBand(ecoScore(p))] }}>{formatNumber(ecoScore(p))}</span>{sort === "match" && <span className="text-[10px] font-bold text-muted-foreground">{formatNumber(p.match * 100, { maximumFractionDigits: 0 })}% {tx("match", "مطابقة")}</span>}</span></Link></li>)}</ul>
          {ecoList.length === 0 && <p className="rounded-2xl bg-card p-8 text-center text-muted-foreground">{tx("No places match these filters.", "لا توجد أماكن مطابقة لهذه الخيارات.")}</p>}
        </div>
      </div>}

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] p-3 md:p-4"><div className="pointer-events-auto mx-auto flex max-w-3xl flex-col gap-2">
        <div role="tablist" aria-label={tx("Map mode", "وضع الخريطة")} className="mx-auto flex rounded-full border-2 border-foreground bg-card p-1 shadow-[4px_4px_0_0_var(--foreground)]">
          <button role="tab" aria-selected={mode === "eco"} onClick={() => setMode("eco")} className={`rounded-full px-5 py-1.5 font-display text-xs font-bold ${mode === "eco" ? "bg-leaf" : ""}`}>🌿 {tx("Eco Map", "الخريطة البيئية")}</button>
          <button role="tab" aria-selected={mode === "city"} onClick={() => setMode("city")} className={`rounded-full px-5 py-1.5 font-display text-xs font-bold ${mode === "city" ? "bg-ember" : ""}`}>🔔 {tx("CityWatch", "مراقبة المدينة")}</button>
        </div>
        <div className="flex gap-2">
          <label className="flex flex-1 items-center gap-2 rounded-full border-2 border-foreground bg-card px-4 py-2"><Search className="h-4 w-4 shrink-0" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={mode === "eco" ? tx("Search places or areas", "ابحث عن الأماكن أو المناطق") : tx("Search reports", "ابحث في البلاغات")} className="w-full min-w-0 bg-transparent text-sm outline-hidden" /></label>
          <button onClick={locate} aria-label={tx("Locate me", "حدد موقعي")} className="shrink-0 rounded-full border-2 border-foreground bg-card p-2.5"><LocateFixed className="h-4 w-4" /></button>
          <button onClick={() => setShowFilters(!showFilters)} aria-label={tx("Filters", "عوامل التصفية")} className={`shrink-0 rounded-full border-2 border-foreground p-2.5 ${showFilters ? "bg-foreground text-background" : "bg-card"}`}><SlidersHorizontal className="h-4 w-4" /></button>
          {mode === "eco" && <button onClick={() => setView(view === "map" ? "list" : "map")} aria-label={view === "map" ? tx("List view", "عرض القائمة") : tx("Map view", "عرض الخريطة")} className="shrink-0 rounded-full border-2 border-foreground bg-card p-2.5">{view === "map" ? <List className="h-4 w-4" /> : <MapIcon className="h-4 w-4" />}</button>}
        </div>
        {showFilters && <div className="max-h-60 overflow-y-auto rounded-2xl border-2 border-foreground bg-card p-3 text-xs">
          {mode === "eco" ? <div className="space-y-2"><div className="flex gap-1.5 overflow-x-auto pb-1">{types.map((t) => <button key={t} className={chip(activeTypes.includes(t))} onClick={() => toggle(activeTypes, t, setActiveTypes)}>{placeTypes[t].icon} {placeTypeText(t, language)}</button>)}</div><div className="flex flex-wrap items-center gap-1.5">{tx("eco-score", "التقييم البيئي")} {(["any", "mid", "high"] as const).map((b) => <button key={b} className={chip(minBand === b)} onClick={() => setMinBand(b)}>{b === "any" ? tx("any", "الكل") : b === "mid" ? "45+" : "70+"}</button>)}<button className={chip(missionOnly)} onClick={() => setMissionOnly(!missionOnly)}>🎯 {tx("has active mission", "تتوفر مهمة")}</button></div></div> : <div className="space-y-2"><div className="flex gap-1.5 overflow-x-auto pb-1">{cats.map((c) => <button key={c} className={chip(activeCats.includes(c))} onClick={() => toggle(activeCats, c, setActiveCats)}>{reportCategories[c].icon} {categoryText(c, language)}</button>)}</div><div className="flex gap-1.5 overflow-x-auto pb-1">{reportStatuses.map((s) => <button key={s} className={chip(activeStatus.includes(s))} onClick={() => toggle(activeStatus, s, setActiveStatus)}><span className="me-1 inline-block h-2 w-2 rounded-full" style={{ background: statusColor[s] }} />{statusText(s, language)}</button>)}</div><div className="flex items-center gap-1.5 overflow-x-auto">{tx("date", "التاريخ")} {[7, 30, 90].map((d) => <button key={d} className={chip(days === d)} onClick={() => setDays(d)}>{tx(`last ${d} days`, `آخر ${d} يوماً`)}</button>)}</div></div>}
        </div>}
        {mode === "eco" && <div className="flex gap-1.5 overflow-x-auto"><span className="shrink-0 self-center rounded-full bg-card px-2 py-1 font-display text-[11px] font-bold">{tx("plan a green day:", "خطط ليوم أخضر:")}</span>{missions.map((m) => <button key={m.id} className={chip(plan === m.id)} onClick={() => setPlan(plan === m.id ? null : m.id)}>{localizeMission(m, language).title}</button>)}</div>}
      </div></div>

      <div className="absolute bottom-4 start-4 z-[500] hidden rounded-2xl border-2 border-foreground bg-card p-3 text-[11px] md:block">
        {mode === "eco" ? <><p className="font-display font-bold">{tx("eco-score", "التقييم البيئي")}</p>{(["high", "mid", "low"] as const).map((b) => <p key={b} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-foreground" style={{ background: bandColor[b] }} />{b === "high" ? tx("70+ great", "٧٠+ ممتاز") : b === "mid" ? tx("45–69 good", "٤٥–٦٩ جيد") : tx("under 45", "أقل من ٤٥")}</p>)}</> : <><p className="font-display font-bold">{tx("status", "الحالة")}</p>{reportStatuses.map((s) => <p key={s} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full border border-foreground" style={{ background: statusColor[s] }} />{statusText(s, language)}</p>)}</>}
      </div>
      {mode === "city" && <button onClick={() => setReporting(true)} className="absolute bottom-6 end-6 z-[500] flex items-center gap-2 rounded-full border-2 border-foreground bg-ember px-5 py-3 font-display text-sm font-bold shadow-[4px_4px_0_0_var(--foreground)]"><Plus className="h-4 w-4" /> {tx("Report", "بلاغ")}</button>}

      {(place || report) && <aside className="absolute inset-x-0 bottom-0 z-[600] max-h-[65%] overflow-y-auto rounded-t-3xl border-t-2 border-foreground bg-card p-5 md:inset-x-auto md:bottom-4 md:end-4 md:top-4 md:max-h-none md:w-[360px] md:rounded-3xl md:border-2">
        <button onClick={() => select(null)} aria-label={tx("Close", "إغلاق")} className="float-end rounded-full border border-foreground p-1"><X className="h-4 w-4" /></button>
        {place && <PlacePanel placeId={place.id} nearby={!!nearby} onCheckIn={() => setCheckInOpen(true)} />}
        {report && <ReportDetail report={report} />}
      </aside>}
    </div>
    <ReportDialog open={reporting} onOpenChange={setReporting} onViewReport={(id) => select(id)} />
    <CheckInDialog place={place ?? null} open={checkInOpen} onOpenChange={setCheckInOpen} />
  </main>;
}

function PlacePanel({ placeId, nearby, onCheckIn }: { placeId: string; nearby: boolean; onCheckIn: () => void }) {
  const raw = places.find((x) => x.id === placeId);
  const { tx, language, formatNumber } = useI18n();
  if (!raw) return null;
  const p = localizePlace(raw, language);
  const score = ecoScore(p);
  const ms = missions.filter((m) => m.steps.some((s) => s.placeId === p.id));
  return <div>
    <p className="font-display text-[11px] text-muted-foreground">{placeTypes[p.type].icon} {placeTypeText(p.type, language)} · {p.area}</p>
    <h3 className="mt-1 pe-8 font-display text-xl font-bold leading-tight">{p.name}</h3>
    <div className="mt-3 flex items-center gap-3"><span className="blob flex h-14 w-14 shrink-0 items-center justify-center font-display text-lg font-extrabold" style={{ background: bandColor[scoreBand(score)] }}>{formatNumber(score)}</span><p className="text-sm text-muted-foreground">{p.blurb}</p></div>
    {p.offer && <p className="mt-3 rounded-xl bg-sun/50 p-2 text-xs">🎁 {tx("Partner:", "عرض الشريك:")} {p.offer}</p>}
    {ms.length > 0 && <div className="mt-3"><p className="font-display text-xs font-bold">{tx("missions here", "المهام في هذا المكان")}</p>{ms.map((m) => <Link key={m.id} to="/missions/$missionId" params={{ missionId: m.id }} className="mt-1 block text-sm underline">🎯 {localizeMission(m, language).title} · +{formatNumber(m.coins)}</Link>)}</div>}
    <div className="mt-4 flex gap-2"><button onClick={onCheckIn} className="flex-1 rounded-full bg-foreground py-2.5 font-display text-xs font-bold text-background">{nearby ? tx("check in", "تسجيل الوصول") : tx("check in (demo)", "تسجيل الوصول (تجريبي)")}</button><Link to="/places/$placeId" params={{ placeId: p.id }} className="rounded-full border-2 border-foreground px-4 py-2 font-display text-xs font-bold">{tx("details", "التفاصيل")}</Link></div>
  </div>;
}
