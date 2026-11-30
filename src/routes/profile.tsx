import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTitle } from "@/components/site-nav";
import { badges } from "@/lib/data";
import { useEco } from "@/lib/eco-store";
const T = "Profile — GaiaGro", D = "Your badges and activity.";
export const Route = createFileRoute("/profile")({ head: (): { meta: { title?: string; name?: string; property?: string; content?: string }[] } => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }), component: Profile });
function Profile() {
  const { user, signOut, earned, completed } = useEco();
  return (<main><PageTitle kicker="profile" title={user?.name ?? "guest"}>{completed.length} missions completed.</PageTitle>
    <div className="mx-auto max-w-7xl px-4"><h2 className="mb-4 font-display text-2xl font-bold">badges</h2>
      <div className="grid gap-4 sm:grid-cols-3">{badges.map((b) => <div key={b.id} className={`rounded-3xl border-2 border-foreground p-5 ${earned.includes(b.id) ? "bg-sun" : "bg-muted opacity-60"}`}><p className="text-4xl">{b.icon}</p><p className="mt-2 font-display font-bold">{b.name}</p><p className="text-sm">{b.desc}</p></div>)}</div>
      {user ? <button onClick={signOut} className="mt-8 rounded-full border-2 border-foreground px-5 py-2 font-display text-xs font-bold">sign out</button> : <Link to="/login" className="mt-8 inline-block rounded-full bg-foreground px-5 py-2 font-display text-xs font-bold text-background">sign in</Link>}
    </div></main>);
}
