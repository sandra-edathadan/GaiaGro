import { createFileRoute } from "@tanstack/react-router";
import { Camera, Check } from "lucide-react";
import { toast } from "sonner";
import { PageTitle } from "@/components/site-nav";
import { missions } from "@/lib/data";
import { useEco } from "@/lib/eco-store";

export const Route = createFileRoute("/missions")({
  head: () => ({
    meta: [
      { title: "EcoMissions — GaiaGro" },
      { name: "description", content: "Complete green tasks around Dubai, upload photo proof and earn Eco Coins." },
      { property: "og:title", content: "EcoMissions — GaiaGro" },
      { property: "og:description", content: "Do tasks, get rewards." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Missions,
});

const tints = ["bg-leaf", "bg-sun", "bg-sky", "bg-plum"];

function Missions() {
  const { progress, logStep } = useEco();
  return (
    <main>
      <PageTitle kicker="do tasks, get rewards" title="eco missions">Upload a photo as proof for each step. Finish a mission to collect its Eco Coins.</PageTitle>
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {missions.map((m, i) => {
          const done = progress[m.id] ?? 0;
          const complete = done >= m.steps;
          return (
            <article key={m.id} className="flex flex-col rounded-3xl border-2 border-foreground bg-card p-6">
              <div className="flex items-start justify-between gap-3">
                <div className={`blob flex h-16 w-16 shrink-0 items-center justify-center ${tints[i % 4]} font-display text-lg font-extrabold`}>+{m.coins}</div>
                <span className="rounded-full border border-foreground px-2.5 py-0.5 font-display text-[10px] font-semibold">{m.tag}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{m.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{m.desc}</p>
              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-accent transition-all" style={{ width: `${(done / m.steps) * 100}%` }} />
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">{done}/{m.steps} proofs</p>
              {complete ? (
                <p className="mt-4 flex items-center justify-center gap-2 rounded-full bg-secondary py-2.5 font-display text-xs font-bold text-secondary-foreground"><Check className="h-4 w-4" /> completed</p>
              ) : (
                <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground py-2.5 font-display text-xs font-bold text-background hover:opacity-90">
                  <Camera className="h-4 w-4" /> upload proof
                  <input type="file" accept="image/*" className="sr-only" onChange={(e) => {
                    if (!e.target.files?.length) return;
                    logStep(m.id, m.steps, m.coins);
                    toast.success(done + 1 === m.steps ? `Mission complete! +${m.coins} Eco Coins` : "Proof uploaded");
                    e.target.value = "";
                  }} />
                </label>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
