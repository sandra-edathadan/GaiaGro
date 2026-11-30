import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle, ProgressRing } from "@/components/site-nav";
import { missions } from "@/lib/data";
import { useEco } from "@/lib/eco-store";
const T = "EcoMissions — GaiaGro", D = "Guided green challenges at real Dubai venues that pay out EcoCoins.";
export const Route = createFileRoute("/missions/")({ head: (): { meta: { title?: string; name?: string; property?: string; content?: string }[] } => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }), component: Missions });
function Missions() {
  const { missionDone, completed } = useEco();
  return (<main><PageTitle kicker="do tasks, get rewards" title="eco missions">Scan the venue QR at each step. Coins pay out when every step is done.</PageTitle>
    <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">{missions.map((m) => { const v = completed.includes(m.id) ? 1 : (missionDone[m.id]?.length ?? 0) / m.steps.length; return (
      <Link key={m.id} to="/missions/$missionId" params={{ missionId: m.id }} className="flex flex-col rounded-3xl border-2 border-foreground bg-card p-6 transition-transform hover:-translate-y-1">
        <div className="flex items-start justify-between"><div className="blob flex h-16 w-16 items-center justify-center bg-sun font-display text-lg font-extrabold">+{m.coins}</div><ProgressRing value={v} /></div>
        <h3 className="mt-4 font-display text-xl font-bold">{m.title}</h3><p className="mt-1 flex-1 text-sm text-muted-foreground">{m.desc}</p>
        <p className="mt-4 font-display text-xs">{m.difficulty} · {m.steps.length} steps</p></Link>); })}</div></main>);
}
